/**
 * DeepSeek 用量查询 — Host half.
 *
 * Reads usage data from the DeepSeek Open Platform using the account grant that
 * DSH already stores. The grant never leaves the Host: the browser only talks to
 * this package's authenticated, same-origin read-only route.
 */
import { createHash } from 'node:crypto'

export const inject = ['deepseekAccount', 'webServer']

const API_PREFIX = '/deepseek-usage-api'
const RUNNING_DSH_VERSION = '0.3.0-rc.2'
const META_TTL_MS = 45_000
const USAGE_TTL_MS = 15_000
const MAX_USAGE_CACHE_ENTRIES = 32
const MAX_RANGE_SECONDS = 31 * 86400
const REQUEST_TIMEOUT_MS = 30_000

class UsageError extends Error {
  constructor(code, message, status = 502) {
    super(message)
    this.name = 'UsageError'
    this.code = code
    this.status = status
  }
}

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

function errorResponse(error) {
  if (error instanceof UsageError) {
    return jsonResponse(error.status, { ok: false, error: { code: error.code, message: error.message } })
  }
  return jsonResponse(500, { ok: false, error: { code: 'internal', message: '用量服务暂时不可用，请稍后重试。' } })
}

function numberOrZero(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

function stringOr(value, fallback = '') {
  return typeof value === 'string' ? value : fallback
}

function arrayOf(value) {
  return Array.isArray(value) ? value : []
}

function addQuery(url, query) {
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value))
  }
}

function tokenFingerprint(token) {
  return createHash('sha256').update(token).digest('hex').slice(0, 24)
}

function clientHeaders(session, timezoneOffsetSeconds) {
  const headers = new Headers()
  for (const [name, value] of Object.entries(session.requestHeaders || {})) {
    try { headers.set(name, String(value)) } catch { /* deployment header that Headers rejects is not forwarded */ }
  }
  // The five Platform client-identity headers mirror the embedded Platform page.
  // The token is already bound to the configured origin by deepseekAccount.
  headers.set('accept', 'application/json')
  headers.set('x-dsh-auth-token', session.token)
  headers.set('x-client-bundle-id', '')
  headers.set('x-client-platform', 'web')
  headers.set('x-client-version', RUNNING_DSH_VERSION)
  headers.set('x-client-locale', 'zh_CN')
  headers.set('x-client-timezone-offset', String(timezoneOffsetSeconds))
  return headers
}

function normalizeWallet(raw) {
  return {
    currency: stringOr(raw?.currency, 'CNY'),
    balance: String(raw?.balance ?? '0'),
    tokenEstimation: raw?.token_estimation == null ? null : String(raw.token_estimation),
  }
}

function normalizeSummary(raw) {
  return {
    normalWallets: arrayOf(raw?.normal_wallets).map(normalizeWallet),
    bonusWallets: arrayOf(raw?.bonus_wallets).map(normalizeWallet),
    totalCosts: arrayOf(raw?.total_costs).map(item => ({
      currency: stringOr(item?.currency, 'CNY'),
      amount: String(item?.amount ?? '0'),
    })),
  }
}

function normalizeApiKey(raw) {
  return {
    trackingId: stringOr(raw?.tracking_id),
    name: stringOr(raw?.name),
    maskedKey: stringOr(raw?.sensitive_id),
    keyType: stringOr(raw?.key_type, 'NORMAL'),
    projectId: stringOr(raw?.project_id),
    projectName: stringOr(raw?.project_name),
    createdAt: raw?.created_at == null ? 0 : numberOrZero(raw.created_at) * 1000,
    lastUsed: raw?.last_use ? numberOrZero(raw.last_use) * 1000 : null,
    valid: raw?.valid !== false,
    isExp: raw?.is_exp === true,
  }
}

function normalizeApiKeys(raw) {
  return {
    apiKeys: arrayOf(raw?.api_keys).map(normalizeApiKey),
    keyQuota: raw?.key_quota?.total == null ? null : {
      used: numberOrZero(raw.key_quota.total.used),
      limit: numberOrZero(raw.key_quota.total.limit),
    },
  }
}

function normalizeProjects(raw) {
  return arrayOf(raw?.projects).map(project => ({
    id: stringOr(project?.project_id),
    type: stringOr(project?.project_type),
    name: stringOr(project?.name),
    description: stringOr(project?.description),
    status: stringOr(project?.status),
    createdAt: project?.created_at == null ? 0 : numberOrZero(project.created_at) * 1000,
    apiKeyCount: numberOrZero(project?.api_key_count),
    hasMonthlyLimit: project?.quota_status === 'ENABLE',
  }))
}

function normalizeUsageKey(raw) {
  const trackingId = raw?.tracking_id == null || raw.tracking_id === 'null' ? '' : stringOr(raw.tracking_id)
  return {
    trackingId,
    name: trackingId ? stringOr(raw?.name) : '',
    maskedKey: trackingId ? stringOr(raw?.sensitive_id) : '',
    keyType: trackingId ? stringOr(raw?.key_type, 'NORMAL') : '',
    projectId: stringOr(raw?.project_id),
    projectName: stringOr(raw?.project_name),
    projectStatus: stringOr(raw?.project_status),
    valid: trackingId ? raw?.valid !== false : false,
  }
}

function normalizeAmountBucket(bucket) {
  const usage = bucket?.usage || {}
  return {
    time: numberOrZero(bucket?.time),
    request: numberOrZero(usage.REQUEST),
    cacheHit: numberOrZero(usage.PROMPT_CACHE_HIT_TOKEN),
    cacheMiss: numberOrZero(usage.PROMPT_CACHE_MISS_TOKEN),
    output: numberOrZero(usage.RESPONSE_TOKEN),
    functionCall: numberOrZero(usage.FUNCTION_CALL),
  }
}

function amountBuckets(rawSeries, unit) {
  const result = []
  for (const bucket of arrayOf(rawSeries.buckets)) {
    const normalized = normalizeAmountBucket(bucket)
    if (unit === 'function') {
      const usage = bucket?.usage || {}
      normalized.request = usage.REQUEST == null
        ? (stringOr(rawSeries.unit) === 'call' ? normalized.functionCall : 0)
        : numberOrZero(usage.REQUEST)
    }
    const hasData = normalized.request !== 0 || normalized.cacheHit !== 0 || normalized.cacheMiss !== 0
      || normalized.output !== 0 || normalized.functionCall !== 0
    if (hasData) result.push(normalized)
  }
  return result
}

function normalizeAmount(raw) {
  return {
    start: numberOrZero(raw?.start),
    end: numberOrZero(raw?.end),
    bucket: numberOrZero(raw?.bucket),
    models: arrayOf(raw?.models).map(value => String(value)),
    functions: arrayOf(raw?.functions).map(value => String(value)),
    series: arrayOf(raw?.series).map(series => ({
      apiKey: normalizeUsageKey(series?.api_key),
      model: stringOr(series?.model),
      buckets: amountBuckets(series || {}, 'model'),
    })).filter(series => series.buckets.length > 0),
    functionSeries: arrayOf(raw?.function_series).map(series => ({
      apiKey: normalizeUsageKey(series?.api_key),
      model: stringOr(series?.model),
      unit: stringOr(series?.unit, 'call'),
      buckets: amountBuckets(series || {}, 'function'),
    })).filter(series => series.buckets.length > 0),
  }
}

function normalizeCost(raw) {
  return {
    start: numberOrZero(raw?.start),
    end: numberOrZero(raw?.end),
    bucket: numberOrZero(raw?.bucket),
    data: arrayOf(raw?.data).map(currency => ({
      currency: stringOr(currency?.currency, 'CNY'),
      series: arrayOf(currency?.series).map(series => ({
        apiKey: normalizeUsageKey(series?.api_key),
        model: stringOr(series?.model),
        buckets: arrayOf(series?.buckets).map(bucket => ({
          time: numberOrZero(bucket?.time),
          cost: numberOrZero(bucket?.cost),
        })).filter(bucket => bucket.cost !== 0),
      })).filter(series => series.buckets.length > 0),
      functionSeries: arrayOf(currency?.function_series).map(series => ({
        apiKey: normalizeUsageKey(series?.api_key),
        model: stringOr(series?.model),
        buckets: arrayOf(series?.buckets).map(bucket => ({
          time: numberOrZero(bucket?.time),
          cost: numberOrZero(bucket?.cost),
        })).filter(bucket => bucket.cost !== 0),
      })).filter(series => series.buckets.length > 0),
    })),
  }
}

function parseAndValidateQuery(url) {
  const params = url.searchParams
  const parseInteger = (name, min, max) => {
    const raw = params.get(name)
    if (raw === null || raw === '' || !/^-?\d+$/.test(raw)) {
      throw new UsageError('invalid-query', `无效的查询参数：${name}`, 400)
    }
    const value = Number(raw)
    if (!Number.isSafeInteger(value) || value < min || value > max) {
      throw new UsageError('invalid-query', `无效的查询参数：${name}`, 400)
    }
    return value
  }
  const start = parseInteger('start', 0, 9_999_999_999)
  const end = parseInteger('end', 0, 9_999_999_999)
  const tz = parseInteger('tz', -50_400, 50_400)
  if (end <= start) throw new UsageError('invalid-query', '结束时间必须晚于开始时间。', 400)
  if (end - start > MAX_RANGE_SECONDS) throw new UsageError('invalid-query', '开放平台只支持查询最多 31 天的数据。', 400)
  if (tz % 900 !== 0) throw new UsageError('invalid-query', '无效的时区偏移。', 400)

  const optionalId = (name) => {
    const raw = params.get(name)
    if (raw === null || raw === '') return ''
    if (raw.length > 240 || !/^[A-Za-z0-9._:-]+$/.test(raw)) {
      throw new UsageError('invalid-query', `无效的查询参数：${name}`, 400)
    }
    return raw
  }
  return {
    start,
    end,
    tz,
    projectId: optionalId('projectId'),
    apiKeyTrackingId: optionalId('apiKeyTrackingId'),
    fresh: params.get('fresh') === '1',
  }
}

async function readJsonPayload(response) {
  const text = await response.text()
  if (text.length > 8 * 1024 * 1024) throw new UsageError('upstream', '开放平台返回的数据过大，请缩短查询范围后重试。')
  try {
    return JSON.parse(text)
  } catch {
    throw new UsageError('upstream', '开放平台返回了无法解析的响应。')
  }
}

async function platformRequest(url, headers, signal) {
  let response
  try {
    response = await fetch(url, { method: 'GET', headers, redirect: 'error', signal })
  } catch (error) {
    if (signal.aborted) throw error
    throw new UsageError('network', '无法连接 DeepSeek 开放平台，请检查网络后重试。')
  }
  if (response.status === 401) {
    await response.body?.cancel().catch(() => undefined)
    throw new UsageError('unauthorized', 'DeepSeek 账号登录状态已失效，请在 DSH 设置中重新登录。', 401)
  }
  const payload = await readJsonPayload(response)
  if (numberOrZero(payload?.code) === 40003) {
    throw new UsageError('unauthorized', 'DeepSeek 账号登录状态已失效，请在 DSH 设置中重新登录。', 401)
  }
  if (!response.ok) {
    throw new UsageError('upstream', `DeepSeek 开放平台暂时不可用（HTTP ${response.status}）。`)
  }
  const envelope = payload?.data
  if (numberOrZero(payload?.code) !== 0 || !envelope || typeof envelope !== 'object') {
    const message = typeof payload?.msg === 'string' && payload.msg.trim() ? payload.msg.trim() : 'DeepSeek 开放平台返回了业务错误。'
    throw new UsageError('upstream', message)
  }
  if (numberOrZero(envelope.biz_code) !== 0) {
    const message = typeof envelope.biz_msg === 'string' && envelope.biz_msg.trim()
      ? envelope.biz_msg.trim()
      : `DeepSeek 开放平台返回了业务错误（${String(envelope.biz_code)}）。`
    if (/INVALID_PARAM/i.test(message)) {
      throw new UsageError('invalid-query', '开放平台不接受这个查询范围，请缩短日期范围或减少筛选条件后重试。', 400)
    }
    throw new UsageError('upstream', message)
  }
  return envelope.biz_data
}

function setCacheBounded(cache, key, value, ttlMs) {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs })
  if (cache.size > MAX_USAGE_CACHE_ENTRIES) {
    const now = Date.now()
    for (const [entryKey, entry] of cache) {
      if (entry.expiresAt <= now || cache.size > MAX_USAGE_CACHE_ENTRIES) cache.delete(entryKey)
    }
  }
}

function getCached(cache, key) {
  const entry = cache.get(key)
  if (!entry) return undefined
  if (entry.expiresAt <= Date.now()) {
    cache.delete(key)
    return undefined
  }
  return entry.value
}

export function apply(ctx) {
  const metaCache = new Map()
  const usageCache = new Map()

  const loadAccount = async () => {
    const session = await ctx.deepseekAccount.getPlatformSession()
    if (!session) return null
    const state = await ctx.deepseekAccount.getState()
    return {
      session,
      links: {
        usageUrl: state.links.usageUrl,
        topUpUrl: state.links.topUpUrl,
      },
    }
  }

  const fetchMeta = async (account, headers, signal, fresh) => {
    const fingerprint = tokenFingerprint(account.session.token)
    if (!fresh) {
      const cached = getCached(metaCache, fingerprint)
      if (cached) return cached
    }

    const origin = account.session.origin
    const [summaryRaw, keysRaw, projectsRaw] = await Promise.all([
      platformRequest(new URL('/api/v0/users/get_user_summary', origin), headers, signal),
      platformRequest(new URL('/api/v0/users/get_api_keys', origin), headers, signal),
      platformRequest(new URL('/api/v0/project/list', origin), headers, signal),
    ])
    const keys = normalizeApiKeys(keysRaw)
    const meta = {
      summary: normalizeSummary(summaryRaw),
      apiKeys: keys.apiKeys,
      keyQuota: keys.keyQuota,
      projects: normalizeProjects(projectsRaw),
    }
    setCacheBounded(metaCache, fingerprint, meta, META_TTL_MS)
    return meta
  }

  const fetchUsage = async (account, headers, query, signal) => {
    const cacheKey = JSON.stringify([
      tokenFingerprint(account.session.token), query.start, query.end, query.tz, query.projectId, query.apiKeyTrackingId,
    ])
    if (!query.fresh) {
      const cached = getCached(usageCache, cacheKey)
      if (cached) return cached
    }
    const upstreamQuery = {
      start: query.start,
      end: query.end,
      tz: query.tz,
      project_id: query.projectId,
      api_key_tracking_id: query.apiKeyTrackingId,
    }
    const origin = account.session.origin
    const amountUrl = new URL('/api/v0/usage/by_api_key/amount', origin)
    const costUrl = new URL('/api/v0/usage/by_api_key/cost', origin)
    addQuery(amountUrl, upstreamQuery)
    addQuery(costUrl, upstreamQuery)
    const [amountRaw, costRaw] = await Promise.all([
      platformRequest(amountUrl, headers, signal),
      platformRequest(costUrl, headers, signal),
    ])
    const usage = {
      amount: normalizeAmount(amountRaw),
      cost: normalizeCost(costRaw),
    }
    setCacheBounded(usageCache, cacheKey, usage, USAGE_TTL_MS)
    return usage
  }

  const handleSnapshot = async (ctx, request) => {
    const url = new URL(request.url, 'http://deepseek-usage.local')
    const query = parseAndValidateQuery(url)
    const account = await loadAccount()
    if (!account) {
      return jsonResponse(401, {
        ok: false,
        error: { code: 'signed-out', message: '尚未登录 DeepSeek 账号，请先在 DSH 设置中登录。' },
      })
    }

    const headers = clientHeaders(account.session, query.tz)
    const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    const signal = AbortSignal.any ? AbortSignal.any([request.signal, timeoutSignal]) : request.signal
    try {
      const [meta, usage] = await Promise.all([
        fetchMeta(account, headers, signal, query.fresh),
        fetchUsage(account, headers, query, signal),
      ])
      return jsonResponse(200, {
        ok: true,
        fetchedAt: Date.now(),
        account: account.links,
        summary: meta.summary,
        apiKeys: meta.apiKeys,
        keyQuota: meta.keyQuota,
        projects: meta.projects,
        usage,
        query: {
          start: query.start,
          end: query.end,
          tz: query.tz,
          projectId: query.projectId,
          apiKeyTrackingId: query.apiKeyTrackingId,
        },
      })
    } catch (error) {
      if (request.signal.aborted) return new Response(null, { status: 499, headers: { 'cache-control': 'no-store' } })
      if (error?.name === 'TimeoutError') {
        return errorResponse(new UsageError('timeout', 'DeepSeek 开放平台响应超时，请稍后重试。', 504))
      }
      if (error?.name === 'AbortError') return new Response(null, { status: 499, headers: { 'cache-control': 'no-store' } })
      return errorResponse(error)
    }
  }

  ctx.effect(() => {
    const dispose = ctx.webServer.register({
      kind: 'prefix',
      path: API_PREFIX,
      // Default `required` admission is intentional: the route serves account data
      // and must only be reachable by a live, admitted DSH Web peer.
      resource: async (request) => {
        try {
          const pathname = new URL(request.url, 'http://deepseek-usage.local').pathname
          if (pathname !== `${API_PREFIX}/snapshot`) {
            return jsonResponse(404, { ok: false, error: { code: 'not-found', message: '接口不存在。' } })
          }
          return await handleSnapshot(ctx, request)
        } catch (error) {
          return errorResponse(error)
        }
      },
    })
    return () => {
      dispose()
      metaCache.clear()
      usageCache.clear()
    }
  }, 'deepseek-usage: authenticated snapshot route')
}
