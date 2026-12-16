window.__ModuleLoader__.load({
  id: '@local/deepseek-usage',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useMemo, useRef, useReducer } = React

    const NS = 'deepseekUsage'
    const DICT = {
      zh: {
        sidebarLabel: 'DeepSeek 用量',
        tabUsage: '用量信息',
        tabKeys: 'API keys',
        titleUsage: '用量信息',
        titleKeys: 'API keys',
        subtitle: '所有日期均按 {tz} 时间显示，数据可能有 5 分钟延迟。',
        keysSubtitle: '列表内是你的全部 API key，API key 仅在创建时可见可复制，请妥善保存。不要与他人共享你的 API key，或将其暴露在浏览器或其他客户端代码中。为了保护你的账户安全，我们可能会自动禁用我们发现已公开泄露的 API key。我们未对 2024 年 4 月 25 日前创建的 API key 的使用情况进行追踪。单个账号最多可以保留 300 个 API key。',
        refresh: '刷新数据',
        refreshShort: '刷新',
        updating: '正在更新…',
        updatedAt: '更新于 {time}',
        openPlatform: '在开放平台打开',
        loading: '正在加载…',
        retry: '重试',
        errorTitle: '无法加载用量信息',
        signedOutTitle: '尚未登录 DeepSeek 账号',
        signedOutBody: '请先在 DSH 左下角的「设置 → 账号」中登录 DeepSeek 账号，然后点击「重新检查」。',
        sessionExpiredTitle: 'DeepSeek 账号登录已失效',
        sessionExpiredBody: '请在 DSH 的「设置 → 账号」中重新登录 DeepSeek 账号，然后重试。',
        authErrorTitle: '无法访问本地用量接口',
        authErrorBody: '请确认当前 DSH 页面仍处于登录状态，然后重试。',
        networkTitle: '无法连接 DeepSeek 开放平台',
        networkBody: '请检查网络连接后重试。',
        timeoutMessage: 'DeepSeek 开放平台响应超时，请稍后重试。',
        genericError: '请求失败，请稍后重试。',
        footnote: '数据来自 DeepSeek 开放平台，与平台用量页面保持一致。此处为只读查询，不会修改账号余额或 API Key。',
        walletSection: '账户余额概览',
        balanceTitle: '充值余额',
        balanceHint: '充值余额为当前可用余额，以 DeepSeek 开放平台为准。',
        bonusBalance: '赠送余额：{amount}',
        totalCostTitle: '累计消费金额',
        totalCostHint: '账号自注册以来的累计消费金额。',
        topUp: '去充值',
        filterTime: '时间维度',
        filterProject: '项目',
        filterApiKey: 'API Key',
        all: '全部',
        clearFilters: '清除筛选条件',
        export: '导出',
        exportTitle: '导出当前筛选的用量汇总（CSV）',
        searchApiKey: '搜索 API Key…',
        noOptions: '没有匹配项',
        presetToday: '今天',
        presetYesterday: '昨天',
        presetLast7Days: '近 7 天',
        presetLast30Days: '近 30 天',
        presetThisMonth: '本月',
        presetLastMonth: '上月',
        presetCustom: '自定义',
        timeMenuAria: '选择时间范围',
        customRangeLabel: '自定义日期范围',
        startDate: '开始日期',
        endDate: '结束日期',
        invalidCustom: '请选择有效的开始和结束日期。',
        rangeTooLong: '只支持查询最多 31 天的数据，请缩短范围。',
        invalidQueryBody: '查询条件无效或超出开放平台允许的范围，请缩短日期范围或清除筛选条件后重试。',
        invalidCustomKeys: '请先在「用量信息」中修正日期范围。',
        goToUsage: '前往用量信息',
        resetFilters: '重置筛选条件',
        summaryCost: '消费金额',
        summaryRequests: 'API 请求次数',
        summaryTokens: 'Tokens',
        requestsUnit: '次',
        requestsHint: 'API 请求总次数包含模型请求与工具调用次数。',
        costGroupByLabel: '消费图表分组方式',
        costGroupType: '调用类型',
        costGroupApiKey: 'API Key',
        costChartTitle: '消费金额 ({currency})',
        requestsChartTitle: 'API 请求次数',
        tokensChartTitle: 'Tokens',
        tooltipCacheHit: '输入（命中缓存）',
        tooltipCacheMiss: '输入（未命中缓存）',
        tooltipOutput: '输出',
        tooltipRequests: '请求次数',
        tooltipTotal: '合计',
        tooltipNoData: '该时段暂无数据',
        emptyCost: '所选时段暂无消费记录',
        emptyUsage: '所选时段暂无用量记录',
        chartAria: '图表：{title}。使用左右方向键查看各时段明细。',
        modelRequestHint: '仅统计模型 API 请求；顶部 API 请求总次数还包含工具调用次数。',
        breakdownTitle: '按 API Key 消费明细',
        breakdownHint: '点击 API Key 可单独筛选用量',
        colApiKey: 'API Key',
        colProject: '项目',
        colSpend: '消费金额',
        colRequests: 'API 请求次数',
        colTokens: 'Tokens',
        colShare: '占比',
        colName: '名称',
        colTrackingId: 'Tracking ID',
        colMaskedKey: 'Key',
        colCreated: '创建日期',
        colLastUsed: '最新使用日期',
        colPeriodSpend: '时段消费',
        colActions: '操作',
        viewUsage: '查看用量',
        noKeyRows: '所选时段暂无 API Key 消费',
        appManaged: 'App-managed',
        managedByHarness: '由 Harness 管理',
        untitledKey: '未命名 API Key',
        untitledModel: '未命名模型',
        deletedSuffix: '（已删除）',
        untrackedKey: '未关联 API Key',
        periodLabel: '统计时段：{range}',
        byApiKeyUsage: '按 API Key 查看用量',
        createApiKey: '创建 API Key',
        neverUsed: '从未使用',
        emptyKeys: '当前项目下暂无 API Key',
        keyQuota: 'API Key 配额 {used} / {limit}',
        keyListCaption: 'API Key 列表',
        keyUsageCaption: 'API Key 用量明细',
        csvSummary: 'DeepSeek 用量导出',
        csvRange: '时间范围',
        csvByKey: '按 API Key 汇总',
        csvByModel: '按模型汇总',
        csvCost: '消费金额',
        csvGenerated: '导出时间',
        modelRequestsShort: '模型请求次数',
        tokenTotalShort: 'Tokens 合计',
      },
      en: {
        sidebarLabel: 'DeepSeek usage',
        tabUsage: 'Usage',
        tabKeys: 'API keys',
        titleUsage: 'Usage',
        titleKeys: 'API keys',
        subtitle: 'All dates are shown in {tz}. Data may be delayed by 5 minutes.',
        keysSubtitle: 'This list contains all of your API keys. An API key can only be viewed and copied when it is created, so keep it safe. Do not share your API key with others or expose it in a browser or other client-side code. To protect your account, we may automatically disable API keys that we find publicly exposed. Usage before April 25, 2024 is not tracked. An account can keep up to 300 API keys.',
        refresh: 'Refresh data',
        refreshShort: 'Refresh',
        updating: 'Updating…',
        updatedAt: 'Updated at {time}',
        openPlatform: 'Open in platform',
        loading: 'Loading…',
        retry: 'Retry',
        errorTitle: 'Could not load usage',
        signedOutTitle: 'Not signed in to DeepSeek',
        signedOutBody: 'Sign in to your DeepSeek account in DSH Settings → Account (bottom-left), then choose Check again.',
        sessionExpiredTitle: 'DeepSeek sign-in expired',
        sessionExpiredBody: 'Sign in to your DeepSeek account again in DSH Settings → Account, then retry.',
        authErrorTitle: 'Could not reach the local usage endpoint',
        authErrorBody: 'Make sure this DSH page is still signed in, then retry.',
        networkTitle: 'Could not reach the DeepSeek platform',
        networkBody: 'Check your network connection and try again.',
        timeoutMessage: 'The DeepSeek platform took too long to respond. Please try again.',
        genericError: 'The request failed. Please try again.',
        footnote: 'Data comes from the DeepSeek Open Platform and matches its usage page. This is a read-only view and never changes your balance or API keys.',
        walletSection: 'Account balance overview',
        balanceTitle: 'Top-up balance',
        balanceHint: 'Your current top-up balance, as reported by the DeepSeek Open Platform.',
        bonusBalance: 'Bonus balance: {amount}',
        totalCostTitle: 'Lifetime spend',
        totalCostHint: 'Total spend on this account since registration.',
        topUp: 'Top up',
        filterTime: 'Time range',
        filterProject: 'Project',
        filterApiKey: 'API key',
        all: 'All',
        clearFilters: 'Clear filters',
        export: 'Export',
        exportTitle: 'Export the current usage summary as CSV',
        searchApiKey: 'Search API keys…',
        noOptions: 'No matching options',
        presetToday: 'Today',
        presetYesterday: 'Yesterday',
        presetLast7Days: 'Last 7 days',
        presetLast30Days: 'Last 30 days',
        presetThisMonth: 'This month',
        presetLastMonth: 'Last month',
        presetCustom: 'Custom',
        timeMenuAria: 'Choose a time range',
        customRangeLabel: 'Custom date range',
        startDate: 'Start date',
        endDate: 'End date',
        invalidCustom: 'Choose a valid start and end date.',
        rangeTooLong: 'The maximum query range is 31 days. Choose a shorter range.',
        invalidQueryBody: 'The query is invalid or outside the platform\'s supported range. Shorten the date range or clear filters and try again.',
        invalidCustomKeys: 'Fix the date range in Usage first.',
        goToUsage: 'Go to Usage',
        resetFilters: 'Reset filters',
        summaryCost: 'Spend',
        summaryRequests: 'API requests',
        summaryTokens: 'Tokens',
        requestsUnit: 'requests',
        requestsHint: 'Total API requests include model requests and tool calls.',
        costGroupByLabel: 'Cost chart grouping',
        costGroupType: 'Call type',
        costGroupApiKey: 'API key',
        costChartTitle: 'Spend ({currency})',
        requestsChartTitle: 'API requests',
        tokensChartTitle: 'Tokens',
        tooltipCacheHit: 'Input (cache hit)',
        tooltipCacheMiss: 'Input (cache miss)',
        tooltipOutput: 'Output',
        tooltipRequests: 'Requests',
        tooltipTotal: 'Total',
        tooltipNoData: 'No data for this period',
        emptyCost: 'No spend recorded for this period',
        emptyUsage: 'No usage recorded for this period',
        chartAria: 'Chart: {title}. Use the left and right arrow keys to inspect each time bucket.',
        modelRequestHint: 'Counts model API requests only; the total at the top also includes tool calls.',
        breakdownTitle: 'Spend by API key',
        breakdownHint: 'Select an API key to filter the usage view',
        colApiKey: 'API key',
        colProject: 'Project',
        colSpend: 'Spend',
        colRequests: 'API requests',
        colTokens: 'Tokens',
        colShare: 'Share',
        colName: 'Name',
        colTrackingId: 'Tracking ID',
        colMaskedKey: 'Key',
        colCreated: 'Created',
        colLastUsed: 'Last used',
        colPeriodSpend: 'Period spend',
        colActions: 'Actions',
        viewUsage: 'View usage',
        noKeyRows: 'No API key spend recorded for this period',
        appManaged: 'App-managed',
        managedByHarness: 'Managed by Harness',
        untitledKey: 'Untitled API key',
        untitledModel: 'Untitled model',
        deletedSuffix: ' (deleted)',
        untrackedKey: 'Untracked API key',
        periodLabel: 'Period: {range}',
        byApiKeyUsage: 'View usage by API key',
        createApiKey: 'Create API key',
        neverUsed: 'Never',
        emptyKeys: 'No API keys in this project',
        keyQuota: '{used} / {limit} API keys used',
        keyListCaption: 'API key list',
        keyUsageCaption: 'API key usage details',
        csvSummary: 'DeepSeek usage export',
        csvRange: 'Time range',
        csvByKey: 'By API key',
        csvByModel: 'By model',
        csvCost: 'Spend',
        csvGenerated: 'Exported at',
        modelRequestsShort: 'Model requests',
        tokenTotalShort: 'Total tokens',
      },
    }

    const TIME_PRESETS = ['today', 'yesterday', 'last7Days', 'last30Days', 'thisMonth', 'lastMonth', 'custom']
    const MAX_RANGE_DAYS = 31
    const SERIES_OPACITIES = [1, 0.70, 0.48, 0.34, 0.24, 0.17, 0.12, 0.09]
    const WIDE = { width: 920, height: 264, left: 48, right: 16, top: 16, bottom: 30 }
    const HALF = { width: 520, height: 252, left: 44, right: 12, top: 16, bottom: 30 }

    function pad2(n) { return String(n).padStart(2, '0') }
    function startOfDay(value) { return new Date(value.getFullYear(), value.getMonth(), value.getDate()) }
    function dateToString(value) { return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}` }
    function addDays(value, days) { return new Date(value.getFullYear(), value.getMonth(), value.getDate() + days) }
    function parseDate(value) {
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
      const [y, m, d] = value.split('-').map(Number)
      const date = new Date(y, m - 1, d)
      if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null
      return date
    }
    function inclusiveDays(start, end) {
      const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())
      const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate())
      return Math.round((utcEnd - utcStart) / 86400000) + 1
    }
    function customRangeError(startText, endText) {
      const start = parseDate(startText)
      const end = parseDate(endText)
      if (!start || !end || start > end) return 'invalidCustom'
      if (inclusiveDays(start, end) > MAX_RANGE_DAYS) return 'rangeTooLong'
      return null
    }
    function numberOrZero(value) { const n = Number(value); return Number.isFinite(n) ? n : 0 }
    function formatNumber(value) {
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(numberOrZero(value))
    }
    function formatMoney(value, currency) {
      const symbol = currency === 'CNY' ? '¥' : currency === 'USD' ? '$' : ''
      const body = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numberOrZero(value))
      return symbol ? symbol + body : body + ' ' + currency
    }
    function formatCompact(value) {
      const n = Math.abs(numberOrZero(value))
      if (n >= 1e9) return (numberOrZero(value) / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, '') + 'B'
      if (n >= 1e6) return (numberOrZero(value) / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M'
      if (n >= 1e3) return (numberOrZero(value) / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K'
      return String(numberOrZero(value))
    }
    function formatAxisCost(value) {
      const n = numberOrZero(value)
      if (n === 0) return '0'
      if (Math.abs(n) >= 1000) return formatCompact(n)
      if (Math.abs(n) >= 10) return String(Math.round(n * 10) / 10).replace(/\.0$/, '')
      return String(Math.round(n * 1000) / 1000)
    }
    function formatClock(ms) {
      const date = new Date(ms)
      return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`
    }
    function formatDate(ms) {
      if (!ms) return '—'
      const date = new Date(ms)
      return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
    }
    function formatTimezone(tzSec) {
      const totalMinutes = Math.round(tzSec / 60)
      const sign = totalMinutes >= 0 ? '+' : '-'
      const abs = Math.abs(totalMinutes)
      const hours = Math.floor(abs / 60)
      const minutes = abs % 60
      return `GMT${sign}${hours}${minutes ? ':' + pad2(minutes) : ''}`
    }
    function localDateAtTz(ts, tzSec) { return new Date((ts + tzSec) * 1000) }
    function axisBucketLabel(ts, bucket, tzSec) {
      const date = localDateAtTz(ts, tzSec)
      if (bucket >= 86400) return `${date.getUTCMonth() + 1}/${date.getUTCDate()}`
      if (bucket >= 3600) return `${pad2(date.getUTCHours())}:00`
      return `${pad2(date.getUTCHours())}:${pad2(date.getUTCMinutes())}`
    }
    function periodLabel(ts, bucket, tzSec) {
      const date = localDateAtTz(ts, tzSec)
      if (bucket >= 86400) return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`
      if (bucket >= 3600) {
        const next = localDateAtTz(ts + 3600, tzSec)
        return `${pad2(date.getUTCHours())}:00 ~ ${pad2(next.getUTCHours())}:00`
      }
      return `${pad2(date.getUTCHours())}:${pad2(date.getUTCMinutes())}`
    }
    function niceMax(value) {
      const numeric = numberOrZero(value)
      if (numeric <= 0) return 1
      const exponent = Math.floor(Math.log10(numeric))
      const fraction = numeric / Math.pow(10, exponent)
      const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
      for (const step of steps) if (fraction <= step + 1e-9) return step * Math.pow(10, exponent)
      return 10 * Math.pow(10, exponent)
    }
    function xTickIndices(n) {
      if (n <= 1) return n === 1 ? [0] : []
      return Array.from(new Set([0, Math.round((n - 1) / 3), Math.round(2 * (n - 1) / 3), n - 1]))
    }
    function smoothPath(points) {
      if (points.length === 0) return ''
      if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
      let path = `M ${points[0].x} ${points[0].y}`
      for (let index = 1; index < points.length; index++) {
        const previous = points[index - 1]
        const current = points[index]
        const middle = (previous.x + current.x) / 2
        path += ` C ${middle} ${previous.y}, ${middle} ${current.y}, ${current.x} ${current.y}`
      }
      return path
    }
    function getApiKeyId(apiKey) {
      if (apiKey && apiKey.trackingId) return 't:' + apiKey.trackingId
      return 'u:' + String(apiKey && apiKey.projectId || '') + ':' + String(apiKey && apiKey.name || '')
    }
    function sumWalletEntries(wallets) {
      const totals = new Map()
      for (const wallet of wallets || []) {
        const currency = wallet.currency || 'CNY'
        const amount = numberOrZero(wallet.balance)
        totals.set(currency, (totals.get(currency) || 0) + amount)
      }
      return Array.from(totals, ([currency, amount]) => ({ currency, amount }))
    }
    function chooseDateRange(preset, customStart, customEnd, today) {
      let start = null
      let end = null
      if (preset === 'custom') {
        start = parseDate(customStart)
        end = parseDate(customEnd)
        if (!start || !end || start > end || inclusiveDays(start, end) > MAX_RANGE_DAYS) return null
      } else if (preset === 'today') {
        start = today; end = today
      } else if (preset === 'yesterday') {
        start = addDays(today, -1); end = addDays(today, -1)
      } else if (preset === 'last7Days') {
        start = addDays(today, -6); end = today
      } else if (preset === 'last30Days') {
        start = addDays(today, -29); end = today
      } else if (preset === 'thisMonth') {
        start = new Date(today.getFullYear(), today.getMonth(), 1); end = today
      } else if (preset === 'lastMonth') {
        start = new Date(today.getFullYear(), today.getMonth() - 1, 1)
        end = new Date(today.getFullYear(), today.getMonth(), 0)
      } else {
        return null
      }
      const startStr = dateToString(start)
      const endStr = dateToString(end)
      const tzSec = -new Date().getTimezoneOffset() * 60
      const startBase = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate()) / 1000
      const endBase = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) / 1000 + 86400
      const tzHour = 3600 * Math.floor(tzSec / 3600)
      const remainder = tzSec - tzHour
      return {
        startDate: start, endDate: end, startStr, endStr,
        start: startBase - tzSec + remainder,
        end: endBase - tzSec + remainder,
        tz: tzHour,
      }
    }
    function describeError(error, tr) {
      const code = error && error.code
      if (code === 'signed-out') return { title: tr('signedOutTitle'), body: tr('signedOutBody') }
      if (code === 'unauthorized') return { title: tr('sessionExpiredTitle'), body: tr('sessionExpiredBody') }
      if (code === 'dsh-auth') return { title: tr('authErrorTitle'), body: tr('authErrorBody') }
      if (code === 'network') return { title: tr('networkTitle'), body: tr('networkBody') }
      if (code === 'timeout') return { title: tr('networkTitle'), body: tr('timeoutMessage') }
      if (code === 'invalid-query') return { title: tr('errorTitle'), body: tr('invalidQueryBody') }
      return { title: tr('errorTitle'), body: (error && error.message) || tr('genericError') }
    }
    function describeErrorShort(error, tr) {
      const code = error && error.code
      if (code === 'signed-out') return tr('signedOutTitle')
      if (code === 'unauthorized') return tr('sessionExpiredBody')
      if (code === 'dsh-auth') return tr('authErrorBody')
      if (code === 'network' || code === 'timeout') return tr('networkBody')
      return (error && error.message) || tr('genericError')
    }
    async function requestSnapshot(params, fresh, signal) {
      const query = new URLSearchParams({
        start: String(params.start), end: String(params.end), tz: String(params.tz),
      })
      if (params.projectId) query.set('projectId', params.projectId)
      if (params.apiKeyTrackingId) query.set('apiKeyTrackingId', params.apiKeyTrackingId)
      if (fresh) query.set('fresh', '1')
      let response
      try {
        response = await fetch(`/deepseek-usage-api/snapshot?${query.toString()}`, {
          method: 'GET', credentials: 'same-origin', headers: { accept: 'application/json' }, signal,
        })
      } catch (error) {
        if (signal && signal.aborted) throw error
        return { ok: false, error: { code: 'network' } }
      }
      let text = ''
      try { text = await response.text() } catch (error) { if (signal && signal.aborted) throw error }
      let body = null
      try { body = JSON.parse(text) } catch { /* handled below */ }
      if (!body || typeof body.ok !== 'boolean') {
        if (response.status === 401) return { ok: false, error: { code: 'dsh-auth' } }
        return { ok: false, error: { code: 'http', message: `HTTP ${response.status}` } }
      }
      return body
    }

    function buildUsageModel(snapshot, groupBy, tr) {
      const amount = (snapshot.usage && snapshot.usage.amount) || { series: [], functionSeries: [], models: [], functions: [] }
      const cost = (snapshot.usage && snapshot.usage.cost) || { data: [] }
      const start = numberOrZero(amount.start || cost.start)
      const end = numberOrZero(amount.end || cost.end)
      const bucket = numberOrZero(amount.bucket || cost.bucket)
      const times = []
      if (bucket > 0 && end > start) {
        for (let time = start; time < end; time += bucket) {
          times.push(time)
          if (times.length >= 1500) break
        }
      }
      const n = times.length
      const indexFor = (time) => {
        if (!bucket || n === 0) return -1
        const index = Math.round((time - start) / bucket)
        return index >= 0 && index < n ? index : -1
      }

      const keysById = new Map()
      for (const key of snapshot.apiKeys || []) {
        if (!key || !key.trackingId) continue
        keysById.set('t:' + key.trackingId, {
          id: 't:' + key.trackingId,
          trackingId: key.trackingId,
          name: key.name || '',
          maskedKey: key.maskedKey || '',
          keyType: key.keyType || 'NORMAL',
          projectId: key.projectId || '',
          projectName: key.projectName || '',
          createdAt: key.createdAt || 0,
          lastUsed: key.lastUsed || null,
          valid: true,
          isActive: true,
        })
      }
      function ensureKey(apiKey) {
        const id = getApiKeyId(apiKey)
        let record = keysById.get(id)
        if (!record) {
          record = {
            id,
            trackingId: (apiKey && apiKey.trackingId) || '',
            name: (apiKey && apiKey.name) || '',
            maskedKey: (apiKey && apiKey.maskedKey) || '',
            keyType: (apiKey && apiKey.keyType) || 'NORMAL',
            projectId: (apiKey && apiKey.projectId) || '',
            projectName: (apiKey && apiKey.projectName) || '',
            createdAt: 0, lastUsed: null,
            valid: Boolean(apiKey && apiKey.valid !== false),
            isActive: false,
          }
          keysById.set(id, record)
        } else {
          if (!record.name && apiKey && apiKey.name) record = { ...record, name: apiKey.name }
          if (!record.projectId && apiKey && apiKey.projectId) record = { ...record, projectId: apiKey.projectId, projectName: apiKey.projectName || record.projectName }
          keysById.set(id, record)
        }
        return record
      }
      function keyLabel(record) {
        if (!record) return tr('untrackedKey')
        if (!record.trackingId) return record.name ? record.name + tr('deletedSuffix') : tr('untrackedKey')
        let name = record.name || (record.keyType === 'DSH' ? 'Harness' : tr('untitledKey'))
        if (record.isActive === false || record.valid === false) name += tr('deletedSuffix')
        return name
      }

      const modelMap = new Map()
      function ensureModel(name) {
        let model = modelMap.get(name)
        if (!model) {
          model = {
            model: name,
            request: new Array(n).fill(0),
            cacheHit: new Array(n).fill(0),
            cacheMiss: new Array(n).fill(0),
            output: new Array(n).fill(0),
          }
          modelMap.set(name, model)
        }
        return model
      }
      const keyStats = new Map()
      function ensureStat(apiKey) {
        const record = ensureKey(apiKey)
        let stat = keyStats.get(record.id)
        if (!stat) {
          stat = {
            id: record.id,
            trackingId: record.trackingId,
            name: record.name,
            maskedKey: record.maskedKey,
            keyType: record.keyType,
            projectId: record.projectId,
            projectName: record.projectName,
            request: 0, cacheHit: 0, cacheMiss: 0, output: 0, cost: 0, costs: {},
          }
          keyStats.set(record.id, stat)
        }
        return stat
      }
      let toolRequest = 0
      for (const series of amount.series || []) {
        const model = ensureModel(series.model || '')
        const stat = ensureStat(series.apiKey)
        for (const bucketValue of series.buckets || []) {
          const index = indexFor(bucketValue.time)
          if (index < 0) continue
          model.request[index] += numberOrZero(bucketValue.request)
          model.cacheHit[index] += numberOrZero(bucketValue.cacheHit)
          model.cacheMiss[index] += numberOrZero(bucketValue.cacheMiss)
          model.output[index] += numberOrZero(bucketValue.output)
          stat.request += numberOrZero(bucketValue.request)
          stat.cacheHit += numberOrZero(bucketValue.cacheHit)
          stat.cacheMiss += numberOrZero(bucketValue.cacheMiss)
          stat.output += numberOrZero(bucketValue.output)
        }
      }
      for (const series of amount.functionSeries || []) {
        const stat = ensureStat(series.apiKey)
        for (const bucketValue of series.buckets || []) {
          const index = indexFor(bucketValue.time)
          if (index < 0) continue
          const calls = numberOrZero(bucketValue.request)
          toolRequest += calls
          stat.request += calls
        }
      }
      const totals = new Map()
      function totalOf(values) { return values.reduce((sum, value) => sum + numberOrZero(value), 0) }
      for (const model of modelMap.values()) {
        totals.set(model.model, {
          requests: totalOf(model.request),
          cacheHit: totalOf(model.cacheHit),
          cacheMiss: totalOf(model.cacheMiss),
          output: totalOf(model.output),
        })
      }
      const modelNames = []
      for (const name of amount.models || []) if (modelMap.has(name) && !modelNames.includes(name)) modelNames.push(name)
      for (const name of modelMap.keys()) if (!modelNames.includes(name)) modelNames.push(name)
      const models = []
      for (const name of modelNames) {
        const model = modelMap.get(name)
        const modelTotals = totals.get(name)
        const tokens = modelTotals.cacheHit + modelTotals.cacheMiss + modelTotals.output
        if (modelTotals.requests === 0 && tokens === 0) continue
        models.push({ ...model, modelName: name, totals: { ...modelTotals, tokens } })
      }
      const modelRequest = models.reduce((sum, model) => sum + model.totals.requests, 0)
      const totalToken = models.reduce((sum, model) => sum + model.totals.tokens, 0)

      const costByCurrency = new Map()
      for (const entry of cost.data || []) costByCurrency.set(entry.currency, entry)
      const currencyOrder = []
      for (const entry of cost.data || []) if (!currencyOrder.includes(entry.currency)) currencyOrder.push(entry.currency)
      for (const entry of (snapshot.summary && snapshot.summary.totalCosts) || []) if (!currencyOrder.includes(entry.currency)) currencyOrder.push(entry.currency)
      if (currencyOrder.length === 0) currencyOrder.push('CNY')

      const costCharts = currencyOrder.map((currency) => {
        const entry = costByCurrency.get(currency) || { series: [], functionSeries: [] }
        const groupMap = new Map()
        function addCostSeries(series, isFunction) {
          const stat = ensureStat(series.apiKey)
          const record = ensureKey(series.apiKey)
          let groupId
          let groupLabel
          if (groupBy === 'api') {
            groupId = record.id
            groupLabel = keyLabel(record)
          } else {
            groupId = 'm:' + (series.model || '')
            groupLabel = series.model || tr('untitledModel')
          }
          let group = groupMap.get(groupId)
          if (!group) {
            group = { id: groupId, label: groupLabel, values: new Array(n).fill(0), total: 0, isFunction: Boolean(isFunction) }
            groupMap.set(groupId, group)
          }
          for (const bucketValue of series.buckets || []) {
            const index = indexFor(bucketValue.time)
            if (index < 0) continue
            const value = numberOrZero(bucketValue.cost)
            group.values[index] += value
            group.total += value
            stat.costs[currency] = (stat.costs[currency] || 0) + value
            stat.cost += value
          }
        }
        for (const series of entry.series || []) addCostSeries(series, false)
        for (const series of entry.functionSeries || []) addCostSeries(series, true)
        const groups = Array.from(groupMap.values())
          .filter(group => Math.abs(group.total) > 1e-12)
          .sort((a, b) => b.total - a.total || String(a.label).localeCompare(String(b.label)))
        groups.forEach((group, index) => {
          group.opacity = SERIES_OPACITIES[index % SERIES_OPACITIES.length]
          group.color = groupBy === 'type' ? 'var(--du-orange)' : 'var(--du-blue)'
        })
        const bucketTotals = new Array(n).fill(0)
        for (const group of groups) for (let index = 0; index < n; index++) bucketTotals[index] += group.values[index]
        return { currency, total: groups.reduce((sum, group) => sum + group.total, 0), groups, totals: bucketTotals }
      })

      const keyRows = Array.from(keyStats.values()).map((stat) => {
        const record = keysById.get(stat.id)
        const row = { ...stat, label: keyLabel(record), tokenTotal: stat.cacheHit + stat.cacheMiss + stat.output }
        row.cost = 0
        row.costTotal = 0
        for (const value of Object.values(row.costs)) row.costTotal += numberOrZero(value)
        row.totalCost = row.costTotal
        return row
      }).filter(row => row.request > 0 || row.tokenTotal > 0 || row.totalCost > 0)
        .sort((a, b) => b.totalCost - a.totalCost || b.request - a.request || String(a.label).localeCompare(String(b.label)))

      const knownKeys = Array.from(keysById.values()).map((record) => ({ ...record, label: keyLabel(record) }))
      return {
        start, end, bucket, times,
        models,
        costCharts,
        keyRows,
        knownKeys,
        totals: {
          requests: modelRequest + toolRequest,
          modelRequests: modelRequest,
          toolRequests: toolRequest,
          tokens: totalToken,
          totalCost: costCharts.reduce((sum, chart) => sum + numberOrZero(chart.total), 0),
        },
      }
    }

    function csvCell(value) {
      const text = value == null ? '' : String(value)
      return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text
    }

    function exportUsageCsv(snapshot, model, range, tr) {
      const rows = []
      rows.push([tr('csvSummary')])
      rows.push([tr('csvRange'), `${range.startStr} ~ ${range.endStr}`])
      rows.push([tr('csvGenerated'), new Date().toLocaleString()])
      rows.push([])
      rows.push([tr('csvByKey')])
      rows.push([tr('colApiKey'), tr('colProject'), tr('csvCost'), tr('summaryRequests'), tr('colTokens'), tr('tooltipCacheHit'), tr('tooltipCacheMiss'), tr('tooltipOutput')])
      for (const row of model.keyRows) {
        const costs = Object.entries(row.costs).filter(([, value]) => numberOrZero(value) !== 0)
          .map(([currency, value]) => formatMoney(value, currency) + ' ' + currency).join(' | ')
        rows.push([row.label, row.projectName || '', costs, row.request, row.tokenTotal, row.cacheHit, row.cacheMiss, row.output])
      }
      rows.push([])
      rows.push([tr('csvByModel')])
      rows.push([tr('colName'), tr('modelRequestsShort'), tr('tokenTotalShort'), tr('tooltipCacheHit'), tr('tooltipCacheMiss'), tr('tooltipOutput')])
      for (const item of model.models) {
        rows.push([item.modelName, item.totals.requests, item.totals.tokens, item.totals.cacheHit, item.totals.cacheMiss, item.totals.output])
      }
      const csv = '\ufeff' + rows.map(row => row.map(csvCell).join(',')).join('\r\n')
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `deepseek-usage_${range.startStr}_${range.endStr}.csv`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      // Leave the blob alive long enough for the native Save As dialog to finish.
      setTimeout(() => URL.revokeObjectURL(url), 60_000)
    }

    // DSH's shell.overlay is z-index 20. Keep the panel's internal layers below it
    // and isolate them, so a sticky topbar cannot paint over another plugin's dialog.
    const CSS = `
      .du-root { --du-surface:color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, var(--dsw-alias-bg-base)); --du-surface-strong:color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-base)); --du-blue:var(--dsw-alias-brand-primary-new-colorprimary-new-color, var(--dsw-static-deepseek-500, #4176e6)); --du-orange:var(--dsw-alias-state-warn-primary); --du-blue-tint:color-mix(in srgb, var(--du-blue) 12%, transparent); box-sizing:border-box; isolation:isolate; width:100%; height:100%; overflow:auto; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-family:inherit; font-size:14px; line-height:1.5; }
      .du-root *, .du-root *::before, .du-root *::after { box-sizing:border-box; }
      .du-container { width:100%; max-width:1010px; margin:0 auto; padding:18px 32px 56px; }
      .du-topbar { position:sticky; top:0; z-index:10; display:flex; align-items:center; justify-content:space-between; gap:12px 20px; flex-wrap:wrap; margin-bottom:10px; padding:8px 0 7px; background:var(--dsw-alias-bg-base); }
      .du-tabs { display:flex; align-items:center; gap:24px; }
      .du-tab { appearance:none; background:transparent; border:0; border-bottom:2px solid transparent; padding:7px 0 9px; margin:0; color:var(--dsw-alias-label-secondary); font:inherit; font-size:13px; line-height:1.5; cursor:pointer; white-space:nowrap; }
      .du-tab:hover { color:var(--dsw-alias-label-primary); }
      .du-tab[aria-selected="true"] { color:var(--dsw-alias-label-primary); border-bottom-color:var(--du-blue); font-weight:600; }
      .du-top-actions { display:flex; align-items:center; justify-content:flex-end; gap:10px; flex-wrap:wrap; min-height:30px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      .du-updated { white-space:nowrap; }
      .du-updating { white-space:nowrap; color:var(--du-blue); }
      .du-icon-btn { appearance:none; width:28px; height:28px; padding:0; display:inline-flex; align-items:center; justify-content:center; border-radius:50%; border:1px solid var(--dsw-alias-border-l1); background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-secondary); cursor:pointer; }
      .du-icon-btn:hover { background:var(--du-surface); color:var(--dsw-alias-label-primary); }
      .du-icon-btn:disabled { opacity:.45; cursor:default; }
      .du-icon-btn.du-spin svg { animation:du-spin 1s linear infinite; }
      .du-link { color:var(--dsw-alias-label-secondary); font-size:12px; text-decoration:none; display:inline-flex; align-items:center; gap:4px; white-space:nowrap; }
      .du-link:hover { color:var(--du-blue); text-decoration:underline; }
      .du-page-head { margin:8px 0 24px; }
      .du-h1 { margin:0 0 8px; font-size:28px; line-height:1.35; font-weight:650; letter-spacing:-.02em; color:var(--dsw-alias-label-primary); }
      .du-muted { margin:0; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:1.65; }
      .du-subtitle { display:flex; align-items:flex-start; gap:5px; flex-wrap:wrap; }
      .du-info { display:inline-flex; align-items:center; justify-content:center; flex:0 0 auto; color:var(--dsw-alias-label-secondary); cursor:help; }
      .du-keys-intro { max-width:900px; }
      .du-wallet-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
      .du-wallet-card { min-height:114px; padding:17px 22px 16px; border-radius:14px; background:var(--du-surface); display:flex; flex-direction:column; justify-content:space-between; gap:14px; min-width:0; }
      .du-card-label-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:13px; color:var(--dsw-alias-label-primary); }
      .du-wallet-row { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
      .du-wallet-amount { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 10px; min-width:0; font-size:30px; line-height:1.12; font-weight:600; letter-spacing:-.015em; }
      .du-wallet-amount .du-amount-item { white-space:nowrap; }
      .du-amount-sep { color:var(--dsw-alias-label-secondary); font-weight:400; }
      .du-currency { font-size:12px; line-height:1.4; font-weight:400; letter-spacing:0; color:var(--dsw-alias-label-secondary); }
      .du-wallet-sub { color:var(--dsw-alias-label-secondary); font-size:12px; line-height:1.5; margin-top:-4px; }
      .du-btn-primary { appearance:none; display:inline-flex; align-items:center; justify-content:center; border:0; border-radius:999px; padding:8px 18px; min-height:36px; background:var(--dsw-alias-label-primary); color:var(--dsw-alias-bg-base); font:inherit; font-size:13px; font-weight:500; line-height:1.5; text-decoration:none; white-space:nowrap; cursor:pointer; }
      .du-btn-primary:hover { opacity:.86; }
      .du-btn-primary:disabled { opacity:.4; cursor:default; }
      .du-btn-soft { appearance:none; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--dsw-alias-border-l1); border-radius:999px; padding:8px 16px; min-height:36px; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font:inherit; font-size:13px; font-weight:500; line-height:1.5; text-decoration:none; white-space:nowrap; cursor:pointer; }
      .du-btn-soft:hover { background:var(--du-surface); }
      .du-divider { height:1px; margin:24px 0 18px; border:0; background:var(--dsw-alias-border-l1); }
      .du-filters { display:flex; align-items:center; justify-content:space-between; gap:10px 14px; flex-wrap:wrap; margin-bottom:18px; }
      .du-filter-group, .du-filter-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
      .du-filter-chip { appearance:none; display:inline-flex; align-items:center; gap:7px; min-height:36px; padding:7px 13px; border-radius:999px; border:1px solid transparent; background:var(--du-surface); color:var(--dsw-alias-label-primary); font:inherit; font-size:13px; line-height:1.5; white-space:nowrap; cursor:pointer; }
      .du-filter-chip:hover { border-color:var(--dsw-alias-border-l1); background:var(--du-surface-strong); }
      .du-filter-label { color:var(--dsw-alias-label-secondary); font-weight:400; }
      .du-filter-value { color:var(--dsw-alias-label-primary); font-weight:500; max-width:180px; overflow:hidden; text-overflow:ellipsis; }
      .du-chevron { flex:0 0 auto; transition:transform .12s ease; color:var(--dsw-alias-label-secondary); }
      .du-chevron.du-open { transform:rotate(180deg); }
      .du-dropdown { position:relative; display:inline-block; }
      .du-clear-btn { appearance:none; border:0; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:13px; line-height:1.5; padding:8px 6px; cursor:pointer; white-space:nowrap; }
      .du-clear-btn:hover { color:var(--du-blue); }
      .du-export-btn { appearance:none; display:inline-flex; align-items:center; justify-content:center; min-height:36px; padding:8px 20px; border-radius:999px; border:0; background:var(--dsw-alias-label-primary); color:var(--dsw-alias-bg-base); font:inherit; font-size:13px; font-weight:500; cursor:pointer; white-space:nowrap; }
      .du-export-btn:hover { opacity:.86; }
      .du-export-btn:disabled { opacity:.4; cursor:default; }
      .du-popover { position:absolute; z-index:14; top:calc(100% + 8px); left:0; min-width:220px; max-width:min(370px,calc(100vw - 64px)); padding:8px; border-radius:12px; border:1px solid var(--dsw-alias-border-l1); background:var(--dsw-alias-bg-base); box-shadow:0 12px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent); }
      .du-popover.du-popover-wide { min-width:280px; }
      .du-popover-search { display:block; width:100%; border:0; border-bottom:1px solid var(--dsw-alias-border-l1); border-radius:0; padding:8px 8px 9px; margin:0 0 5px; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; font-size:13px; }
      .du-popover-search::placeholder { color:var(--dsw-alias-label-secondary); opacity:.85; }
      .du-popover-search:focus-visible { outline:2px solid var(--du-blue); outline-offset:-2px; border-radius:8px; }
      .du-options { max-height:310px; overflow-y:auto; display:flex; flex-direction:column; gap:2px; }
      .du-option { appearance:none; display:flex; flex-direction:column; align-items:stretch; gap:2px; width:100%; border:0; border-radius:8px; padding:8px 10px; text-align:left; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; font-size:13px; line-height:1.45; cursor:pointer; }
      .du-option:hover, .du-option.du-option-active { background:var(--du-surface); }
      .du-option[aria-checked="true"] { background:var(--du-blue-tint); font-weight:600; }
      .du-option-main { display:flex; align-items:center; justify-content:space-between; gap:12px; width:100%; }
      .du-option-label { overflow-wrap:anywhere; }
      .du-option-sub { font-size:11px; font-weight:400; color:var(--dsw-alias-label-secondary); overflow-wrap:anywhere; }
      .du-option-check { flex:0 0 auto; color:var(--du-blue); }
      .du-options-empty { padding:10px 8px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      .du-custom-range { display:flex; align-items:center; gap:8px 12px; flex-wrap:wrap; margin:-6px 0 18px; padding:11px 14px; border-radius:12px; background:var(--du-surface); }
      .du-date-field { display:inline-flex; align-items:center; gap:7px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      .du-date-input { border:1px solid var(--dsw-alias-border-l1); border-radius:8px; padding:6px 8px; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font:inherit; font-size:12px; }
      .du-custom-error { color:var(--dsw-alias-state-error-primary); font-size:12px; }
      .du-metrics { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; margin-bottom:18px; }
      .du-metric-card { display:flex; flex-direction:column; justify-content:space-between; gap:10px; min-height:106px; padding:17px 20px 16px; border-radius:14px; background:var(--du-surface); min-width:0; }
      .du-metric-title { color:var(--dsw-alias-label-primary); font-size:13px; line-height:1.5; }
      .du-metric-value { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 8px; font-size:26px; line-height:1.15; font-weight:600; letter-spacing:-.015em; font-variant-numeric:tabular-nums; }
      .du-metric-unit { font-size:12px; color:var(--dsw-alias-label-secondary); font-weight:400; letter-spacing:0; }
      .du-metric-currency { font-size:12px; color:var(--dsw-alias-label-secondary); font-weight:400; letter-spacing:0; }
      .du-chart-card { margin-bottom:18px; padding:17px 20px 15px; border-radius:14px; background:var(--du-surface); min-width:0; }
      .du-chart-head { display:flex; align-items:center; justify-content:space-between; gap:10px 14px; flex-wrap:wrap; min-height:28px; margin-bottom:5px; }
      .du-chart-title { display:flex; align-items:baseline; flex-wrap:wrap; gap:7px; font-size:13px; line-height:1.5; color:var(--dsw-alias-label-primary); }
      .du-chart-total { font-weight:500; font-variant-numeric:tabular-nums; }
      .du-segmented { display:inline-flex; align-items:center; gap:2px; padding:3px; border-radius:999px; border:1px solid var(--dsw-alias-border-l1); background:var(--du-surface-strong); }
      .du-segment-btn { appearance:none; border:0; border-radius:999px; padding:4px 11px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:1.5; cursor:pointer; white-space:nowrap; }
      .du-segment-btn:hover { color:var(--dsw-alias-label-primary); }
      .du-segment-btn[aria-pressed="true"] { background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-weight:500; box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent); }
      .du-chart-wrap { position:relative; width:100%; }
      .du-chart-svg { display:block; width:100%; height:auto; overflow:visible; touch-action:pan-y; }
      .du-chart-svg:focus-visible { outline:2px solid var(--du-blue); outline-offset:2px; border-radius:8px; }
      .du-root button:focus-visible, .du-root a:focus-visible { outline:2px solid var(--du-blue); outline-offset:2px; }
      .du-chart-grid { stroke:var(--dsw-alias-border-l1); stroke-width:1; }
      .du-chart-axis { fill:var(--dsw-alias-label-secondary); font-size:12px; font-variant-numeric:tabular-nums; }
      .du-chart-empty { display:flex; align-items:center; justify-content:center; min-height:180px; padding:18px; color:var(--dsw-alias-label-secondary); font-size:13px; text-align:center; }
      .du-chart-note { color:var(--dsw-alias-label-secondary); font-size:11px; line-height:1.5; margin:2px 0 0; }
      .du-tooltip { position:absolute; z-index:8; top:12px; min-width:170px; max-width:270px; padding:11px 13px; border-radius:12px; border:1px solid var(--dsw-alias-border-l1); background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); box-shadow:0 12px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent); pointer-events:none; font-size:12px; line-height:1.45; }
      .du-tooltip-head { display:flex; align-items:baseline; justify-content:space-between; gap:20px; margin-bottom:4px; }
      .du-tooltip-title { font-size:13px; font-weight:600; white-space:nowrap; }
      .du-tooltip-total { font-size:12px; font-weight:600; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .du-tooltip-row { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-top:4px; color:var(--dsw-alias-label-secondary); font-size:12px; }
      .du-tooltip-row strong { color:var(--dsw-alias-label-primary); font-weight:500; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .du-tooltip-row.du-total-row { margin-top:7px; padding-top:6px; border-top:1px solid var(--dsw-alias-border-l1); color:var(--dsw-alias-label-primary); font-weight:600; }
      .du-tooltip-row.du-total-row strong { font-weight:600; }
      .du-tooltip-key { display:inline-flex; align-items:center; gap:7px; min-width:0; overflow-wrap:anywhere; }
      .du-swatch { display:inline-block; flex:0 0 auto; width:9px; height:9px; border-radius:2px; }
      .du-tooltip-empty { margin-top:4px; color:var(--dsw-alias-label-secondary); }
      .du-model-section { margin-top:24px; }
      .du-section-title { margin:0 0 12px; font-size:18px; line-height:1.4; font-weight:650; letter-spacing:-.01em; overflow-wrap:anywhere; }
      .du-model-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
      .du-model-grid .du-chart-card { margin-bottom:0; }
      .du-table-card { margin-top:24px; padding:18px 20px 8px; border-radius:14px; background:var(--du-surface); scroll-margin-top:64px; }
      .du-table-head { display:flex; align-items:baseline; justify-content:space-between; gap:8px 16px; flex-wrap:wrap; margin-bottom:5px; }
      .du-table-title { margin:0; font-size:16px; line-height:1.4; font-weight:650; letter-spacing:-.01em; }
      .du-table-hint { color:var(--dsw-alias-label-secondary); font-size:12px; }
      .du-table-wrap { overflow-x:auto; margin:0 -8px; padding:0 8px; }
      .du-table { width:100%; border-collapse:collapse; font-size:12.5px; line-height:1.55; }
      .du-table th { padding:10px 9px; border-bottom:1px solid var(--dsw-alias-border-l1); color:var(--dsw-alias-label-secondary); font-weight:500; text-align:left; white-space:nowrap; }
      .du-table td { padding:11px 9px; border-bottom:1px solid var(--dsw-alias-border-l1); vertical-align:middle; white-space:nowrap; }
      .du-table tbody tr:last-child td { border-bottom:0; }
      .du-table tbody tr:hover { background:color-mix(in srgb, var(--dsw-alias-bg-base) 45%, transparent); }
      .du-table .du-num { text-align:right; font-variant-numeric:tabular-nums; }
      .du-table .du-wrap { white-space:normal; min-width:120px; }
      .du-table .du-small { font-size:11px; color:var(--dsw-alias-label-secondary); }
      .du-key-link { appearance:none; border:0; padding:0; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; font-size:12.5px; font-weight:500; line-height:1.5; text-align:left; cursor:pointer; }
      .du-key-link:hover { color:var(--du-blue); text-decoration:underline; }
      .du-key-link:disabled { color:var(--dsw-alias-label-primary); cursor:default; text-decoration:none; }
      .du-key-sub { margin-top:2px; font-size:11px; color:var(--dsw-alias-label-secondary); overflow-wrap:anywhere; white-space:normal; max-width:220px; }
      .du-badge { display:inline-flex; align-items:center; padding:1px 6px; margin-left:6px; border-radius:5px; background:var(--du-blue-tint); color:var(--du-blue); font-size:10.5px; line-height:1.55; font-weight:500; white-space:nowrap; vertical-align:1px; }
      .du-share { display:flex; align-items:center; justify-content:flex-end; gap:8px; min-width:92px; }
      .du-share-track { flex:0 0 auto; width:50px; height:4px; border-radius:2px; overflow:hidden; background:var(--dsw-alias-border-l1); }
      .du-share-fill { height:100%; min-width:2px; border-radius:2px; background:var(--du-blue); }
      .du-share-text { min-width:38px; text-align:right; color:var(--dsw-alias-label-secondary); font-size:11.5px; font-variant-numeric:tabular-nums; }
      .du-keys-toolbar { display:flex; align-items:center; justify-content:space-between; gap:10px 14px; flex-wrap:wrap; margin:0 0 14px; }
      .du-keys-left, .du-keys-actions { display:flex; align-items:center; gap:8px 10px; flex-wrap:wrap; }
      .du-period-note { color:var(--dsw-alias-label-secondary); font-size:12px; line-height:1.6; }
      .du-keys-table-card { margin-top:0; padding-top:10px; }
      .du-keys-table-card .du-table { min-width:0; font-size:12px; }
      .du-keys-table-card .du-table th, .du-keys-table-card .du-table td { padding-left:7px; padding-right:7px; }
      .du-usage-table { min-width:780px; }
      .du-state { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; min-height:260px; padding:38px 24px; border-radius:14px; background:var(--du-surface); text-align:center; }
      .du-state-mark { display:flex; align-items:center; justify-content:center; width:36px; height:36px; border-radius:50%; background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent); color:var(--dsw-alias-state-error-primary); font-size:19px; font-weight:600; line-height:1; }
      .du-state-title { margin:4px 0 0; font-size:17px; line-height:1.4; font-weight:600; }
      .du-state-text { margin:0; max-width:520px; color:var(--dsw-alias-label-secondary); font-size:13px; line-height:1.7; overflow-wrap:anywhere; }
      .du-state-actions { display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:9px; }
      .du-state .du-btn-primary { margin-top:0; }
      .du-inline-error { display:flex; align-items:center; justify-content:space-between; gap:8px 14px; flex-wrap:wrap; margin:0 0 16px; padding:10px 13px; border-radius:10px; background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); color:var(--dsw-alias-state-error-primary); font-size:12.5px; line-height:1.55; }
      .du-inline-error button { appearance:none; border:0; padding:0; background:transparent; color:inherit; font:inherit; font-weight:600; text-decoration:underline; cursor:pointer; }
      .du-footnote { display:flex; justify-content:space-between; gap:8px 18px; flex-wrap:wrap; margin-top:22px; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:1.65; }
      .du-skeleton { display:flex; flex-direction:column; gap:16px; }
      .du-sk-row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
      .du-sk-row.du-three { grid-template-columns:repeat(3,minmax(0,1fr)); }
      .du-sk-block { border-radius:14px; background:var(--du-surface); animation:du-pulse 1.5s ease-in-out infinite; }
      .du-sk-card { height:110px; }
      .du-sk-chart { height:260px; }
      .du-sk-mid { height:220px; }
      .du-sk-gap { height:4px; }
      .du-sr-only { position:absolute !important; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
      @keyframes du-pulse { 0%,100% { opacity:1; } 50% { opacity:.55; } }
      @keyframes du-spin { to { transform:rotate(360deg); } }
      @media (max-width:860px) {
        .du-container { padding:14px 20px 40px; }
        .du-wallet-grid { grid-template-columns:1fr; }
        .du-model-grid { grid-template-columns:1fr; }
      }
      @media (max-width:660px) {
        .du-container { padding:10px 14px 32px; }
        .du-metrics { grid-template-columns:1fr; }
        .du-sk-row, .du-sk-row.du-three { grid-template-columns:1fr; }
        .du-h1 { font-size:24px; }
        .du-wallet-amount { font-size:26px; }
        .du-metric-value { font-size:24px; }
        .du-topbar { align-items:flex-start; }
      }
      @media (prefers-reduced-motion:reduce) {
        .du-sk-block { animation:none; }
        .du-icon-btn.du-spin svg { animation:none; }
        .du-chevron { transition:none; }
      }
    `

    function IconChevron({ open }) {
      return h('svg', { className: 'du-chevron' + (open ? ' du-open' : ''), width: 11, height: 11, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M2.5 4.5 6 8l3.5-3.5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }
    function IconCheck() {
      return h('svg', { className: 'du-option-check', width: 13, height: 13, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm2.6 7.1 2.8 2.8 6-6', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }
    function IconRefresh() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M16.2 8.1A6.6 6.6 0 1 0 16 12.6M16.2 3.8v4.5h-4.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }
    function IconExternal() {
      return h('svg', { width: 11, height: 11, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M5 2.5h4.5V7M9.3 2.7 3 9', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }
    function IconInfo() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8, cy: 8, r: 6.2, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M8 7.1v4M8 4.7v.2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' }))
    }

    function Dropdown({ label, value, valueLabel, options, onSelect, searchable, wide, tr }) {
      const [open, setOpen] = useState(false)
      const [query, setQuery] = useState('')
      const [activeIndex, setActiveIndex] = useState(-1)
      const rootRef = useRef(null)
      const triggerRef = useRef(null)
      const inputRef = useRef(null)
      const optionRefs = useRef([])
      const normalizedQuery = query.trim().toLowerCase()
      const filtered = normalizedQuery
        ? options.filter(option => (String(option.label || '') + ' ' + String(option.secondary || '')).toLowerCase().includes(normalizedQuery))
        : options
      const closeAndFocus = () => { setOpen(false); if (triggerRef.current) triggerRef.current.focus() }
      const choose = (option) => {
        if (!option) return
        onSelect(option.value)
        setOpen(false)
        setTimeout(() => { if (triggerRef.current) triggerRef.current.focus() }, 0)
      }
      const focusOption = (index) => {
        if (filtered.length === 0) return
        const next = (index + filtered.length) % filtered.length
        setActiveIndex(next)
        const node = optionRefs.current[next]
        if (node) node.focus()
      }
      useEffect(() => {
        if (!open) return undefined
        const onPointerDown = (event) => {
          if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
        }
        document.addEventListener('pointerdown', onPointerDown, true)
        return () => document.removeEventListener('pointerdown', onPointerDown, true)
      }, [open])
      useEffect(() => {
        if (!open) {
          setQuery('')
          setActiveIndex(-1)
          return
        }
        // Remember the selected item before moving focus into the menu.
        const selectedIndex = options.findIndex(option => option.value === value)
        setQuery('')
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
        if (searchable) {
          if (inputRef.current) inputRef.current.focus()
        } else {
          const target = optionRefs.current[selectedIndex >= 0 ? selectedIndex : 0]
          if (target) target.focus()
        }
      }, [open])
      const onKeyDown = (event) => {
        if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); closeAndFocus() }
      }
      const onBlur = (event) => {
        if (!open) return
        const next = event.relatedTarget
        if (!next || !rootRef.current || !rootRef.current.contains(next)) setOpen(false)
      }
      const onTriggerKeyDown = (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        if (!open) {
          setOpen(true)
          return
        }
        if (searchable) {
          if (inputRef.current) inputRef.current.focus()
          return
        }
        focusOption(activeIndex + (event.key === 'ArrowDown' ? 1 : -1))
      }
      const onOptionKeyDown = (event, index) => {
        if (event.key === 'ArrowDown') { event.preventDefault(); focusOption(index + 1) }
        else if (event.key === 'ArrowUp') { event.preventDefault(); focusOption(index - 1) }
        else if (event.key === 'Home') { event.preventDefault(); focusOption(0) }
        else if (event.key === 'End') { event.preventDefault(); focusOption(filtered.length - 1) }
      }
      const onSearchKeyDown = (event) => {
        if (event.key === 'ArrowDown') { event.preventDefault(); focusOption(0) }
        else if (event.key === 'ArrowUp') { event.preventDefault(); focusOption(filtered.length - 1) }
        else if (event.key === 'Enter') {
          event.preventDefault()
          choose(filtered[activeIndex >= 0 ? activeIndex : 0] || filtered[0])
        }
      }
      return h('div', { className: 'du-dropdown', ref: rootRef, onKeyDown, onBlur },
        h('button', {
          ref: triggerRef, type: 'button', className: 'du-filter-chip',
          'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-label': `${label}: ${valueLabel}`,
          onClick: () => setOpen(previous => !previous),
          onKeyDown: onTriggerKeyDown,
        },
          h('span', { className: 'du-filter-label' }, label),
          h('span', { className: 'du-filter-value' }, valueLabel),
          h(IconChevron, { open })),
        open ? h('div', { className: 'du-popover' + (wide ? ' du-popover-wide' : ''), role: 'menu', 'aria-label': label },
          searchable ? h('input', {
            ref: inputRef, className: 'du-popover-search', type: 'search', autoComplete: 'off', spellCheck: false,
            placeholder: tr('searchApiKey'), 'aria-label': tr('searchApiKey'), value: query,
            onChange: event => { setQuery(event.target.value); setActiveIndex(0) },
            onKeyDown: onSearchKeyDown,
          }) : null,
          h('div', { className: 'du-options' },
            filtered.length === 0 ? h('div', { className: 'du-options-empty' }, tr('noOptions')) : null,
            filtered.map((option, index) => h('button', {
              key: String(option.value), type: 'button', role: 'menuitemradio', 'aria-checked': option.value === value,
              tabIndex: -1, ref: node => { optionRefs.current[index] = node },
              className: 'du-option' + (index === activeIndex ? ' du-option-active' : ''),
              onClick: () => choose(option),
              onMouseEnter: () => setActiveIndex(index),
              onKeyDown: event => onOptionKeyDown(event, index),
            },
              h('span', { className: 'du-option-main' },
                h('span', { className: 'du-option-label' }, option.label),
                option.value === value ? h(IconCheck) : null),
              option.secondary ? h('span', { className: 'du-option-sub' }, option.secondary) : null)))) : null)
    }

    function AmountList({ items, className, unitClassName }) {
      if (!items || items.length === 0) return h('span', { className }, '—')
      const children = []
      items.forEach((item, index) => {
        if (index > 0) children.push(h('span', { key: 'sep-' + index, className: 'du-amount-sep' }, ' | '))
        children.push(h('span', { key: 'item-' + index, className: 'du-amount-item' },
          formatMoney(item.amount, item.currency), ' ',
          h('span', { className: unitClassName || 'du-currency' }, item.currency)))
      })
      return h('span', { className }, children)
    }

    function useHoverIndex(length) {
      const [active, setActive] = useState(null)
      useEffect(() => { setActive(null) }, [length])
      const overlayProps = {
        onPointerMove: (event) => {
          if (!length) return
          const rect = event.currentTarget.getBoundingClientRect()
          if (!rect.width) return
          const ratio = (event.clientX - rect.left) / rect.width
          setActive(Math.min(length - 1, Math.max(0, Math.floor(ratio * length))))
        },
        onPointerLeave: () => setActive(null),
      }
      const focusProps = {
        onFocus: () => { if (length && active === null) setActive(length - 1) },
        onBlur: () => setActive(null),
        onKeyDown: (event) => {
          if (!length) return
          let next = active === null ? 0 : active
          if (event.key === 'ArrowRight') next = (next + 1) % length
          else if (event.key === 'ArrowLeft') next = (next - 1 + length) % length
          else if (event.key === 'Home') next = 0
          else if (event.key === 'End') next = length - 1
          else if (event.key === 'Escape') { setActive(null); return }
          else return
          event.preventDefault()
          setActive(next)
        },
      }
      return { active, setActive, overlayProps, focusProps }
    }

    function tooltipStyle(dims, index, length) {
      const xPct = ((dims.left + (dims.width - dims.left - dims.right) * (index + 0.5) / Math.max(1, length)) / dims.width) * 100
      const clamped = Math.max(3, Math.min(97, xPct))
      return {
        left: clamped + '%',
        transform: xPct < 24 ? 'translateX(0)' : xPct > 76 ? 'translateX(-100%)' : 'translateX(-50%)',
      }
    }

    function ChartGrid({ dims, maxValue, tickFormatter }) {
      const plotHeight = dims.height - dims.top - dims.bottom
      const plotWidth = dims.width - dims.left - dims.right
      const ticks = [0, maxValue / 2, maxValue]
      const nodes = []
      ticks.forEach((tick, index) => {
        const y = dims.top + plotHeight - (tick / maxValue) * plotHeight
        nodes.push(h('line', { key: 'grid-' + index, x1: dims.left, x2: dims.left + plotWidth, y1: y, y2: y, className: 'du-chart-grid' }))
        nodes.push(h('text', { key: 'label-' + index, x: dims.left - 8, y: y + 4, textAnchor: 'end', className: 'du-chart-axis' }, tickFormatter(tick)))
      })
      return nodes
    }

    function ChartXLabels({ dims, times, bucket, tzSec }) {
      const n = times.length
      const plotWidth = dims.width - dims.left - dims.right
      const bottom = dims.height - dims.bottom
      return xTickIndices(n).map(index => {
        const x = index === 0 ? dims.left : index === n - 1 ? dims.left + plotWidth : dims.left + plotWidth * (index + 0.5) / n
        return h('text', {
          key: 'x-' + index, x, y: bottom + 18,
          textAnchor: index === 0 ? 'start' : index === n - 1 ? 'end' : 'middle', className: 'du-chart-axis',
        }, axisBucketLabel(times[index], bucket, tzSec))
      })
    }

    function CostGroupToggle({ groupBy, onChange, tr }) {
      return h('div', { className: 'du-segmented', role: 'group', 'aria-label': tr('costGroupByLabel') },
        h('button', { type: 'button', className: 'du-segment-btn', 'aria-pressed': groupBy === 'type', onClick: () => onChange('type') }, tr('costGroupType')),
        h('button', { type: 'button', className: 'du-segment-btn', 'aria-pressed': groupBy === 'api', onClick: () => onChange('api') }, tr('costGroupApiKey')))
    }

    function CostChartCard({ chart, times, bucket, tzSec, groupBy, onChangeGroupBy, tr }) {
      const n = times.length
      const hover = useHoverIndex(n)
      const isEmpty = !chart || !chart.groups || chart.groups.length === 0 || n === 0 || chart.total === 0
      const titleText = tr('costChartTitle', { currency: chart.currency })
      const totalText = formatMoney(chart.total, chart.currency)
      const head = h('div', { className: 'du-chart-head' },
        h('div', { className: 'du-chart-title' }, h('span', null, titleText), h('span', { className: 'du-chart-total' }, totalText)),
        h(CostGroupToggle, { groupBy, onChange: onChangeGroupBy, tr }))
      if (isEmpty) return h('div', { className: 'du-chart-card' }, head, h('div', { className: 'du-chart-empty' }, tr('emptyCost')))
      const dims = WIDE
      const plotWidth = dims.width - dims.left - dims.right
      const plotHeight = dims.height - dims.top - dims.bottom
      const baseY = dims.top + plotHeight
      const maxValue = niceMax(Math.max.apply(null, chart.totals.concat([0])))
      const xCenter = index => dims.left + plotWidth * (index + 0.5) / n
      const yOf = value => dims.top + plotHeight - (value / maxValue) * plotHeight
      const bandWidth = plotWidth / n
      const barWidth = Math.max(3, Math.min(24, bandWidth * 0.44))
      const children = []
      children.push(...ChartGrid({ dims, maxValue, tickFormatter: formatAxisCost }))
      children.push(...ChartXLabels({ dims, times, bucket, tzSec }))
      if (hover.active !== null) {
        children.push(h('rect', {
          key: 'active-column', x: dims.left + plotWidth * hover.active / n, y: dims.top,
          width: bandWidth, height: plotHeight, fill: 'var(--dsw-alias-label-primary)', opacity: 0.05, pointerEvents: 'none',
        }))
        children.push(h('line', {
          key: 'active-guide', x1: xCenter(hover.active), x2: xCenter(hover.active), y1: dims.top, y2: baseY,
          stroke: 'var(--dsw-alias-border-l2)', strokeWidth: 1, strokeDasharray: '3 4', pointerEvents: 'none',
        }))
      }
      for (let index = 0; index < n; index++) {
        let stack = 0
        for (const group of chart.groups) {
          const value = group.values[index] || 0
          if (value <= 0) continue
          const bottomValue = stack
          stack += value
          const y = yOf(stack)
          const height = Math.max(0, yOf(bottomValue) - y)
          if (height <= 0) continue
          children.push(h('rect', {
            key: `bar-${index}-${group.id}`, x: xCenter(index) - barWidth / 2, y, width: barWidth, height,
            rx: Math.min(2, barWidth / 4), fill: group.color, fillOpacity: group.opacity, pointerEvents: 'none',
          }))
        }
      }
      children.push(h('rect', {
        key: 'overlay', x: dims.left, y: dims.top, width: plotWidth, height: plotHeight,
        fill: 'transparent', style: { pointerEvents: 'all' }, ...hover.overlayProps,
      }))
      const active = hover.active
      const activeGroups = active === null ? [] : chart.groups.map(group => ({ group, value: group.values[active] || 0 })).filter(item => item.value > 0).sort((a, b) => b.value - a.value)
      return h('div', { className: 'du-chart-card' },
        head,
        h('div', { className: 'du-chart-wrap' },
          h('svg', {
            className: 'du-chart-svg', viewBox: `0 0 ${dims.width} ${dims.height}`, role: 'img', tabIndex: 0,
            'aria-label': tr('chartAria', { title: `${titleText} ${totalText}` }),
            ...hover.focusProps,
          }, children),
          active !== null ? h('div', { className: 'du-tooltip', role: 'tooltip', style: tooltipStyle(dims, active, n) },
            h('div', { className: 'du-tooltip-head' },
              h('span', { className: 'du-tooltip-title' }, periodLabel(times[active], bucket, tzSec)),
              h('strong', { className: 'du-tooltip-total' }, formatMoney(chart.totals[active] || 0, chart.currency))),
            activeGroups.length === 0 ? h('div', { className: 'du-tooltip-empty' }, tr('tooltipNoData')) :
              activeGroups.map(item => h('div', { className: 'du-tooltip-row', key: item.group.id },
                h('span', { className: 'du-tooltip-key' },
                  h('span', { className: 'du-swatch', style: { background: item.group.color, opacity: item.group.opacity } }),
                  item.group.label),
                h('strong', null, formatMoney(item.value, chart.currency))))) : null))
    }

    function RequestChartCard({ modelName, model, times, bucket, tzSec, tr }) {
      const n = times.length
      const hover = useHoverIndex(n)
      const total = model.totals.requests
      const isEmpty = total === 0 || n === 0
      const head = h('div', { className: 'du-chart-head' },
        h('div', { className: 'du-chart-title' }, h('span', null, tr('requestsChartTitle')), h('span', { className: 'du-chart-total' }, formatNumber(total))))
      if (isEmpty) return h('div', { className: 'du-chart-card' }, head, h('div', { className: 'du-chart-empty' }, tr('emptyUsage')))
      const dims = HALF
      const plotWidth = dims.width - dims.left - dims.right
      const plotHeight = dims.height - dims.top - dims.bottom
      const baseY = dims.top + plotHeight
      const maxValue = niceMax(Math.max.apply(null, model.request.concat([0])))
      const xCenter = index => dims.left + plotWidth * (index + 0.5) / n
      const yOf = value => dims.top + plotHeight - (value / maxValue) * plotHeight
      const points = model.request.map((value, index) => ({ x: xCenter(index), y: yOf(value) }))
      const line = smoothPath(points)
      const area = points.length
        ? `${line} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`
        : ''
      const children = []
      children.push(...ChartGrid({ dims, maxValue, tickFormatter: formatNumber }))
      children.push(...ChartXLabels({ dims, times, bucket, tzSec }))
      if (area) children.push(h('path', { key: 'area', d: area, fill: 'var(--du-blue)', fillOpacity: 0.14, stroke: 'none', pointerEvents: 'none' }))
      if (line) children.push(h('path', { key: 'line', d: line, fill: 'none', stroke: 'var(--du-blue)', strokeWidth: 1.7, strokeLinejoin: 'round', strokeLinecap: 'round', pointerEvents: 'none' }))
      if (hover.active !== null) {
        children.push(h('line', {
          key: 'active-guide', x1: xCenter(hover.active), x2: xCenter(hover.active), y1: dims.top, y2: baseY,
          stroke: 'var(--dsw-alias-border-l2)', strokeWidth: 1, strokeDasharray: '3 4', pointerEvents: 'none',
        }))
        children.push(h('circle', { key: 'active-dot', cx: xCenter(hover.active), cy: yOf(model.request[hover.active] || 0), r: 3.2, fill: 'var(--du-blue)', stroke: 'var(--du-surface)', strokeWidth: 1.5, pointerEvents: 'none' }))
      }
      children.push(h('rect', {
        key: 'overlay', x: dims.left, y: dims.top, width: plotWidth, height: plotHeight,
        fill: 'transparent', style: { pointerEvents: 'all' }, ...hover.overlayProps,
      }))
      return h('div', { className: 'du-chart-card' },
        head,
        h('div', { className: 'du-chart-wrap' },
          h('svg', {
            className: 'du-chart-svg', viewBox: `0 0 ${dims.width} ${dims.height}`, role: 'img', tabIndex: 0,
            'aria-label': tr('chartAria', { title: `${modelName} ${tr('requestsChartTitle')} ${formatNumber(total)}` }),
            ...hover.focusProps,
          }, children),
          hover.active !== null ? h('div', { className: 'du-tooltip', role: 'tooltip', style: tooltipStyle(dims, hover.active, n) },
            h('div', { className: 'du-tooltip-head' },
              h('span', { className: 'du-tooltip-title' }, periodLabel(times[hover.active], bucket, tzSec)),
              h('strong', { className: 'du-tooltip-total' }, formatNumber(model.request[hover.active] || 0))),
            h('div', { className: 'du-tooltip-row' },
              h('span', null, tr('tooltipRequests')),
              h('strong', null, formatNumber(model.request[hover.active] || 0)))) : null))
    }

    function TokensChartCard({ modelName, model, times, bucket, tzSec, tr }) {
      const n = times.length
      const hover = useHoverIndex(n)
      const total = model.totals.tokens
      const isEmpty = total === 0 || n === 0
      const head = h('div', { className: 'du-chart-head' },
        h('div', { className: 'du-chart-title' }, h('span', null, tr('tokensChartTitle')), h('span', { className: 'du-chart-total' }, formatNumber(total))))
      if (isEmpty) return h('div', { className: 'du-chart-card' }, head, h('div', { className: 'du-chart-empty' }, tr('emptyUsage')))
      const dims = HALF
      const plotWidth = dims.width - dims.left - dims.right
      const plotHeight = dims.height - dims.top - dims.bottom
      const baseY = dims.top + plotHeight
      const bucketTotals = times.map((_, index) => (model.cacheHit[index] || 0) + (model.cacheMiss[index] || 0) + (model.output[index] || 0))
      const maxValue = niceMax(Math.max.apply(null, bucketTotals.concat([0])))
      const xCenter = index => dims.left + plotWidth * (index + 0.5) / n
      const yOf = value => dims.top + plotHeight - (value / maxValue) * plotHeight
      const bandWidth = plotWidth / n
      const barWidth = Math.max(3, Math.min(22, bandWidth * 0.44))
      const children = []
      children.push(...ChartGrid({ dims, maxValue, tickFormatter: formatCompact }))
      children.push(...ChartXLabels({ dims, times, bucket, tzSec }))
      const layers = [
        { key: 'hit', values: model.cacheHit, opacity: 0.35 },
        { key: 'miss', values: model.cacheMiss, opacity: 0.62 },
        { key: 'out', values: model.output, opacity: 1 },
      ]
      if (hover.active !== null) {
        children.push(h('rect', {
          key: 'active-column', x: dims.left + plotWidth * hover.active / n, y: dims.top,
          width: bandWidth, height: plotHeight, fill: 'var(--dsw-alias-label-primary)', opacity: 0.05, pointerEvents: 'none',
        }))
        children.push(h('line', {
          key: 'active-guide', x1: xCenter(hover.active), x2: xCenter(hover.active), y1: dims.top, y2: baseY,
          stroke: 'var(--dsw-alias-border-l2)', strokeWidth: 1, strokeDasharray: '3 4', pointerEvents: 'none',
        }))
      }
      for (let index = 0; index < n; index++) {
        let stack = 0
        for (const layer of layers) {
          const value = layer.values[index] || 0
          if (value <= 0) continue
          const bottomValue = stack
          stack += value
          const y = yOf(stack)
          const height = Math.max(0, yOf(bottomValue) - y)
          if (height <= 0) continue
          children.push(h('rect', {
            key: `token-bar-${index}-${layer.key}`, x: xCenter(index) - barWidth / 2, y, width: barWidth, height,
            rx: Math.min(2, barWidth / 4), fill: 'var(--du-blue)', fillOpacity: layer.opacity, pointerEvents: 'none',
          }))
        }
      }
      children.push(h('rect', {
        key: 'overlay', x: dims.left, y: dims.top, width: plotWidth, height: plotHeight,
        fill: 'transparent', style: { pointerEvents: 'all' }, ...hover.overlayProps,
      }))
      const active = hover.active
      const tipRows = active === null ? [] : [
        { label: tr('tooltipCacheHit'), value: model.cacheHit[active] || 0, opacity: 0.35 },
        { label: tr('tooltipCacheMiss'), value: model.cacheMiss[active] || 0, opacity: 0.62 },
        { label: tr('tooltipOutput'), value: model.output[active] || 0, opacity: 1 },
      ]
      return h('div', { className: 'du-chart-card' },
        head,
        h('div', { className: 'du-chart-wrap' },
          h('svg', {
            className: 'du-chart-svg', viewBox: `0 0 ${dims.width} ${dims.height}`, role: 'img', tabIndex: 0,
            'aria-label': tr('chartAria', { title: `${modelName} ${tr('tokensChartTitle')} ${formatNumber(total)}` }),
            ...hover.focusProps,
          }, children),
          active !== null ? h('div', { className: 'du-tooltip', role: 'tooltip', style: tooltipStyle(dims, active, n) },
            h('div', { className: 'du-tooltip-head' },
              h('span', { className: 'du-tooltip-title' }, periodLabel(times[active], bucket, tzSec)),
              h('strong', { className: 'du-tooltip-total' }, formatNumber(bucketTotals[active] || 0))),
            tipRows.map(row => h('div', { className: 'du-tooltip-row', key: row.label },
              h('span', { className: 'du-tooltip-key' },
                h('span', { className: 'du-swatch', style: { background: 'var(--du-blue)', opacity: row.opacity } }),
                row.label),
              h('strong', null, formatNumber(row.value))))) : null))
    }

    function ErrorState({ error, tr, onRetry, onReset }) {
      const details = describeError(error, tr)
      return h('div', { className: 'du-state', role: 'alert' },
        h('div', { className: 'du-state-mark', 'aria-hidden': true }, '!'),
        h('h2', { className: 'du-state-title' }, details.title),
        h('p', { className: 'du-state-text' }, details.body),
        h('div', { className: 'du-state-actions' },
          h('button', { type: 'button', className: 'du-btn-primary', onClick: onRetry }, tr('retry')),
          error && error.code === 'invalid-query' && onReset
            ? h('button', { type: 'button', className: 'du-btn-soft', onClick: onReset }, tr('resetFilters'))
            : null))
    }

    function UsageSkeleton({ tr }) {
      return h('div', { className: 'du-skeleton', role: 'status', 'aria-label': tr('loading') },
        h('div', { className: 'du-sk-row' }, h('div', { className: 'du-sk-block du-sk-card' }), h('div', { className: 'du-sk-block du-sk-card' })),
        h('div', { className: 'du-sk-gap' }),
        h('div', { className: 'du-sk-row du-three' }, h('div', { className: 'du-sk-block du-sk-card' }), h('div', { className: 'du-sk-block du-sk-card' }), h('div', { className: 'du-sk-block du-sk-card' })),
        h('div', { className: 'du-sk-block du-sk-chart' }),
        h('div', { className: 'du-sk-row' }, h('div', { className: 'du-sk-block du-sk-mid' }), h('div', { className: 'du-sk-block du-sk-mid' })))
    }

    function UsageContent({
      tr, data, model, preset, customStart, customEnd, today, range, tzSec, tzLabel,
      onCustomStart, onCustomEnd, onPresetChange, projectId, apiKey, onApiKeyChange,
      onProjectChange, onClear, onExport, isFetching, error, onRetry, groupBy, onGroupByChange, onViewKeyUsage,
    }) {
      const projects = data.projects || []
      const knownKeys = model.knownKeys || []
      const activeProject = projects.find(project => project.id === projectId) || null
      const keysInProject = projectId ? knownKeys.filter(key => key.projectId === projectId) : knownKeys
      const activeKey = knownKeys.find(key => key.trackingId === apiKey) || null
      const timeLabel = tr('preset' + preset.charAt(0).toUpperCase() + preset.slice(1))
      const projectOptions = [{ value: '', label: tr('all') }].concat(projects.map(project => ({ value: project.id, label: project.name || tr('untitledKey') })))
      const keyOptions = [{ value: '', label: tr('all') }].concat(keysInProject.filter(key => key.trackingId).map(key => ({
        value: key.trackingId,
        label: key.label + (key.keyType === 'DSH' ? ' · ' + tr('appManaged') : ''),
        secondary: [key.maskedKey, key.projectName].filter(Boolean).join(' · '),
      })))
      const walletItems = sumWalletEntries(data.summary.normalWallets)
      const bonusItems = sumWalletEntries(data.summary.bonusWallets).filter(item => Math.abs(item.amount) > 1e-12)
      const totalCostItems = (data.summary.totalCosts || []).map(item => ({ currency: item.currency, amount: numberOrZero(item.amount) }))
      const spendItems = model.costCharts.map(chart => ({ currency: chart.currency, amount: chart.total }))
      const costCurrency = model.costCharts[0] ? model.costCharts[0].currency : 'CNY'
      const wallet = h('section', { className: 'du-wallet-grid', 'aria-label': tr('walletSection') },
        h('div', { className: 'du-wallet-card' },
          h('div', { className: 'du-card-label-row' },
            h('span', null, tr('balanceTitle')),
            h('span', { className: 'du-info', role: 'img', 'aria-label': tr('balanceHint'), title: tr('balanceHint') }, h(IconInfo))),
          h('div', { className: 'du-wallet-row' },
            h(AmountList, { items: walletItems, className: 'du-wallet-amount' }),
            data.account && data.account.topUpUrl ? h('a', { className: 'du-btn-primary', href: data.account.topUpUrl, target: '_blank', rel: 'noreferrer noopener' }, tr('topUp')) : null),
          bonusItems.length > 0 ? h('div', { className: 'du-wallet-sub' }, tr('bonusBalance', { amount: bonusItems.map(item => `${formatMoney(item.amount, item.currency)} ${item.currency}`).join(' | ') })) : null),
        h('div', { className: 'du-wallet-card' },
          h('div', { className: 'du-card-label-row' },
            h('span', null, tr('totalCostTitle')),
            h('span', { className: 'du-info', role: 'img', 'aria-label': tr('totalCostHint'), title: tr('totalCostHint') }, h(IconInfo))),
          h('div', { className: 'du-wallet-row' },
            h(AmountList, { items: totalCostItems, className: 'du-wallet-amount' }))))

      const timeOptions = TIME_PRESETS.map(value => ({ value, label: tr('preset' + value.charAt(0).toUpperCase() + value.slice(1)) }))
      const customInvalid = preset === 'custom' && !range
      const filterBar = h('div', { className: 'du-filters' },
        h('div', { className: 'du-filter-group' },
          h(Dropdown, { tr, label: tr('filterTime'), value: preset, valueLabel: timeLabel, options: timeOptions, onSelect: onPresetChange }),
          h(Dropdown, { tr, label: tr('filterProject'), value: projectId, valueLabel: activeProject ? activeProject.name : tr('all'), options: projectOptions, onSelect: onProjectChange }),
          h(Dropdown, { tr, label: tr('filterApiKey'), value: apiKey, valueLabel: activeKey ? activeKey.label : tr('all'), options: keyOptions, onSelect: onApiKeyChange, searchable: true, wide: true }),
          h('button', { type: 'button', className: 'du-clear-btn', onClick: onClear }, tr('clearFilters'))),
        h('div', { className: 'du-filter-actions' },
          h('button', { type: 'button', className: 'du-export-btn', disabled: !data || isFetching, title: tr('exportTitle'), onClick: onExport }, tr('export'))))

      const customRow = preset === 'custom' ? h('div', { className: 'du-custom-range', role: 'group', 'aria-label': tr('customRangeLabel') },
        h('label', { className: 'du-date-field' }, tr('startDate'),
          h('input', { className: 'du-date-input', type: 'date', value: customStart, max: dateToString(today), 'aria-label': tr('startDate'), onChange: event => onCustomStart(event.target.value) })),
        h('label', { className: 'du-date-field' }, tr('endDate'),
          h('input', { className: 'du-date-input', type: 'date', value: customEnd, max: dateToString(today), 'aria-label': tr('endDate'), onChange: event => onCustomEnd(event.target.value) })),
        customInvalid ? h('span', { className: 'du-custom-error', role: 'alert' }, tr('invalidCustom')) : null) : null

      const metrics = h('div', { className: 'du-metrics' },
        h('div', { className: 'du-metric-card' },
          h('div', { className: 'du-metric-title' }, tr('summaryCost')),
          h(AmountList, { items: spendItems.length ? spendItems : [{ currency: costCurrency, amount: 0 }], className: 'du-metric-value', unitClassName: 'du-metric-currency' })),
        h('div', { className: 'du-metric-card', title: tr('requestsHint') },
          h('div', { className: 'du-metric-title' }, tr('summaryRequests')),
          h('div', { className: 'du-metric-value' }, formatNumber(model.totals.requests), h('span', { className: 'du-metric-unit' }, tr('requestsUnit')))),
        h('div', { className: 'du-metric-card' },
          h('div', { className: 'du-metric-title' }, tr('summaryTokens')),
          h('div', { className: 'du-metric-value' }, formatNumber(model.totals.tokens))))

      const costCards = model.costCharts.map(chart => h(CostChartCard, {
        key: 'cost-' + chart.currency, chart, times: model.times, bucket: model.bucket, tzSec,
        groupBy, onChangeGroupBy: onGroupByChange, tr,
      }))

      const hasUsage = model.totals.requests > 0 || model.totals.tokens > 0 || model.totals.totalCost > 0
      const modelSections = hasUsage && model.models.length > 0 ? h('div', null,
        model.models.map(item => h('section', { className: 'du-model-section', key: item.modelName, 'aria-label': item.modelName },
          h('h2', { className: 'du-section-title' }, item.modelName),
          h('div', { className: 'du-model-grid' },
            h(RequestChartCard, { modelName: item.modelName, model: item, times: model.times, bucket: model.bucket, tzSec, tr }),
            h(TokensChartCard, { modelName: item.modelName, model: item, times: model.times, bucket: model.bucket, tzSec, tr }))))) : null

      const totalAllCost = model.totals.totalCost
      const showShare = model.costCharts.length === 1
      const keyTable = hasUsage ? (() => {
        if (model.keyRows.length === 0) {
          return h('section', { className: 'du-table-card', id: 'du-key-breakdown', 'aria-label': tr('keyUsageCaption') },
            h('div', { className: 'du-table-head' },
              h('h2', { className: 'du-table-title' }, tr('breakdownTitle')),
              h('span', { className: 'du-table-hint' }, tr('breakdownHint'))),
            h('div', { className: 'du-chart-empty' }, tr('noKeyRows')))
        }
        const headerCells = [
          h('th', { key: 'key' }, tr('colApiKey')), h('th', { key: 'project' }, tr('colProject')),
          h('th', { key: 'spend', className: 'du-num' }, tr('colSpend')), h('th', { key: 'requests', className: 'du-num' }, tr('colRequests')),
          h('th', { key: 'tokens', className: 'du-num' }, tr('colTokens')),
        ]
        if (showShare) headerCells.push(h('th', { key: 'share', className: 'du-num' }, tr('colShare')))
        const bodyRows = model.keyRows.map(row => {
          const share = totalAllCost > 0 ? row.totalCost / totalAllCost : 0
          const costEntries = Object.entries(row.costs).filter(([, value]) => numberOrZero(value) !== 0)
            .map(([currency, value]) => ({ currency, amount: value }))
          const canFilter = Boolean(row.trackingId)
          const cells = [
            h('td', { key: 'key', className: 'du-wrap' },
              canFilter ? h('button', { type: 'button', className: 'du-key-link', onClick: () => onViewKeyUsage(row), 'aria-label': `${tr('viewUsage')} · ${row.label}` }, row.label) : h('span', { className: 'du-key-link' }, row.label),
              row.keyType === 'DSH' ? h('span', { className: 'du-badge' }, tr('appManaged')) : null),
            h('td', { key: 'project' }, row.projectName || '—'),
            h('td', { key: 'spend', className: 'du-num' }, costEntries.length ? h(AmountList, { items: costEntries, className: 'du-inline-amounts', unitClassName: 'du-currency' }) : '—'),
            h('td', { key: 'requests', className: 'du-num' }, formatNumber(row.request)),
            h('td', { key: 'tokens', className: 'du-num' }, formatNumber(row.tokenTotal)),
          ]
          if (showShare) {
            cells.push(h('td', { key: 'share', className: 'du-num' },
              h('div', { className: 'du-share' },
                h('div', { className: 'du-share-track', 'aria-hidden': true }, h('div', { className: 'du-share-fill', style: { width: Math.max(2, Math.round(share * 100)) + '%' } })),
                h('span', { className: 'du-share-text' }, (share * 100).toFixed(share >= 0.1 ? 1 : 2) + '%'))))
          }
          return h('tr', { key: row.id }, cells)
        })
        return h('section', { className: 'du-table-card', id: 'du-key-breakdown', 'aria-label': tr('keyUsageCaption') },
          h('div', { className: 'du-table-head' },
            h('h2', { className: 'du-table-title' }, tr('breakdownTitle')),
            h('span', { className: 'du-table-hint' }, tr('breakdownHint'))),
          h('div', { className: 'du-table-wrap' },
            h('table', { className: 'du-table du-usage-table' },
              h('thead', null, h('tr', null, headerCells)),
              h('tbody', null, bodyRows))))
      })() : null

      return h(React.Fragment, null,
        wallet,
        h('hr', { className: 'du-divider' }),
        filterBar,
        customRow,
        error ? h('div', { className: 'du-inline-error', role: 'alert' },
          h('span', null, describeErrorShort(error, tr)),
          h('button', { type: 'button', onClick: onRetry }, tr('retry'))) : null,
        metrics,
        costCards.length ? costCards : h('div', { className: 'du-chart-card' }, h('div', { className: 'du-chart-empty' }, tr('emptyCost'))),
        !hasUsage ? h('div', { className: 'du-chart-card' }, h('div', { className: 'du-chart-empty' }, tr('emptyUsage'))) : modelSections,
        hasUsage && model.models.length > 0 ? h('p', { className: 'du-chart-note' }, tr('modelRequestHint')) : null,
        keyTable)
    }

    function KeysContent({ tr, data, model, range, projectId, onProjectChange, onViewKeyUsage, onBackToUsage, onCreateApiKey, periodText }) {
      const projects = data.projects || []
      const activeProject = projects.find(project => project.id === projectId) || null
      const projectOptions = [{ value: '', label: tr('all') }].concat(projects.map(project => ({ value: project.id, label: project.name || tr('untitledKey') })))
      const keys = (data.apiKeys || []).filter(key => !projectId || key.projectId === projectId)
      const modelRowsByTracking = new Map((model.keyRows || []).map(row => [row.trackingId, row]))
      const hasPeriodSpend = model.totals.totalCost > 0
      const quota = data.keyQuota ? tr('keyQuota', { used: data.keyQuota.used, limit: data.keyQuota.limit }) : null
      const apiKeysUrl = (() => {
        try { return new URL('/api_keys', data.account.usageUrl).href } catch { return 'https://platform.deepseek.com/api_keys' }
      })()
      return h(React.Fragment, null,
        h('div', { className: 'du-keys-toolbar' },
          h('div', { className: 'du-keys-left' },
            h(Dropdown, { tr, label: tr('filterProject'), value: projectId, valueLabel: activeProject ? activeProject.name : tr('all'), options: projectOptions, onSelect: onProjectChange }),
            h('span', { className: 'du-period-note' }, tr('periodLabel', { range: periodText })),
            quota ? h('span', { className: 'du-period-note' }, '· ' + quota) : null),
          h('div', { className: 'du-keys-actions' },
            h('button', { type: 'button', className: 'du-btn-soft', onClick: onBackToUsage }, tr('byApiKeyUsage')),
            h('a', { className: 'du-btn-primary', href: apiKeysUrl, target: '_blank', rel: 'noreferrer noopener' }, tr('createApiKey')))),
        h('div', { className: 'du-table-card du-keys-table-card', 'aria-label': tr('keyListCaption') },
          h('div', { className: 'du-table-wrap' },
            h('table', { className: 'du-table' },
              h('thead', null, h('tr', null,
                h('th', null, tr('colName')), h('th', null, tr('colTrackingId')), h('th', null, tr('colMaskedKey')),
                h('th', null, tr('colProject')), h('th', null, tr('colCreated')), h('th', null, tr('colLastUsed')),
                h('th', { className: 'du-num' }, tr('colPeriodSpend')))),
              keys.length === 0 ? h('tbody', null, h('tr', null, h('td', { colSpan: 7 }, h('div', { className: 'du-chart-empty' }, tr('emptyKeys'))))) :
                h('tbody', null, keys.map(key => {
                  const usageRow = modelRowsByTracking.get(key.trackingId)
                  const costEntries = usageRow ? Object.entries(usageRow.costs).filter(([, value]) => numberOrZero(value) !== 0).map(([currency, value]) => ({ currency, amount: value })) : []
                  const tracking = key.trackingId || ''
                  const shownTracking = tracking.length > 18 ? tracking.slice(0, 8) + '...' + tracking.slice(-8) : tracking
                  const keyName = key.name || tr('untitledKey')
                  return h('tr', { key: key.trackingId || (key.name + key.createdAt) },
                    h('td', { className: 'du-wrap' },
                      key.trackingId
                        ? h('button', { type: 'button', className: 'du-key-link', title: tr('viewUsage'), 'aria-label': `${tr('viewUsage')} · ${keyName}`, onClick: () => onViewKeyUsage(key) }, keyName)
                        : h('span', { className: 'du-key-link' }, keyName),
                      key.keyType === 'DSH' ? h('span', { className: 'du-badge' }, tr('appManaged')) : null),
                    h('td', { title: tracking }, h('span', { className: 'du-small' }, shownTracking || '—')),
                    h('td', null, key.keyType === 'DSH' ? tr('managedByHarness') : (key.maskedKey || '—')),
                    h('td', null, key.projectName || '—'),
                    h('td', null, formatDate(key.createdAt)),
                    h('td', null, key.lastUsed ? formatDate(key.lastUsed) : tr('neverUsed')),
                    h('td', { className: 'du-num' }, costEntries.length ? h(AmountList, { items: costEntries, className: 'du-inline-amounts', unitClassName: 'du-currency' }) : (hasPeriodSpend ? '—' : '0')))
                }))))))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh: DICT.zh, en: DICT.en }), 'deepseek-usage: dictionaries')
        const tr = ctx.locale.bind(NS)

        function SidebarGlyph({ size, active }) {
          const edge = typeof size === 'number' ? size : 16
          return h('svg', {
            width: edge, height: edge, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true,
            style: { display: 'block', opacity: active ? 1 : 0.88 },
          },
            h('path', { d: 'M3.2 16.4h13.6', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
            h('path', { d: 'M6 16.4v-4.1M10 16.4V7.4M14 16.4V8.7', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
            h('circle', { cx: 14, cy: 4.8, r: 1.55, fill: 'currentColor' }))
        }

        function Panel() {
          const [localeVersion, bumpLocale] = useReducer(value => value + 1, 0)
          useEffect(() => ctx.locale.subscribe(bumpLocale), [])
          const [view, setView] = useState('usage')
          const [preset, setPreset] = useState('today')
          const [customStart, setCustomStart] = useState('')
          const [customEnd, setCustomEnd] = useState('')
          const [projectId, setProjectId] = useState('')
          const [apiKey, setApiKey] = useState('')
          const [groupBy, setGroupBy] = useState('api')
          const [data, setData] = useState(null)
          const [error, setError] = useState(null)
          const [isFetching, setIsFetching] = useState(true)
          const [reloadTick, setReloadTick] = useState(0)
          const manualRefreshRef = useRef(false)
          const sequenceRef = useRef(0)

          const today = startOfDay(new Date())
          const tzSec = -new Date().getTimezoneOffset() * 60
          const tzLabel = formatTimezone(tzSec)
          const range = chooseDateRange(preset, customStart, customEnd, today)
          const rangeError = preset === 'custom' && !range ? customRangeError(customStart, customEnd) : null
          const queryParams = range ? {
            start: range.start, end: range.end, tz: range.tz,
            projectId: projectId || '',
            apiKeyTrackingId: apiKey || '',
          } : null
          const queryKey = queryParams ? JSON.stringify(queryParams) : 'invalid'
          const activeData = data && data.queryKey === queryKey ? data : null
          const model = useMemo(
            () => activeData ? buildUsageModel(activeData, groupBy, tr) : null,
            [activeData, groupBy, localeVersion, tr],
          )

          useEffect(() => {
            if (!queryParams) {
              sequenceRef.current++
              setIsFetching(false)
              setError(null)
              return undefined
            }
            const controller = new AbortController()
            const sequence = ++sequenceRef.current
            const fresh = manualRefreshRef.current
            manualRefreshRef.current = false
            setIsFetching(true)
            setError(null)
            requestSnapshot(queryParams, fresh, controller.signal).then(result => {
              if (sequence !== sequenceRef.current) return
              if (result && result.ok) {
                setData({ ...result, queryKey })
                setError(null)
              } else {
                setError((result && result.error) || { code: 'generic' })
              }
            }).catch(caught => {
              if (controller.signal.aborted || sequence !== sequenceRef.current) return
              setError({ code: 'network' })
            }).finally(() => {
              if (sequence === sequenceRef.current) setIsFetching(false)
            })
            return () => controller.abort()
          }, [queryKey, reloadTick])

          const refresh = () => {
            if (!queryParams) return
            manualRefreshRef.current = true
            setReloadTick(value => value + 1)
          }
          const switchView = (nextView) => {
            if (nextView === view) return
            if (nextView === 'keys' && apiKey) setApiKey('')
            setView(nextView)
          }
          const handlePresetChange = (nextPreset) => {
            if (nextPreset === 'custom') {
              if (!customStart) setCustomStart(range ? range.startStr : dateToString(addDays(today, -6)))
              if (!customEnd) setCustomEnd(range ? range.endStr : dateToString(today))
            }
            setPreset(nextPreset)
          }
          const handleProjectChange = (nextProjectId) => {
            if (nextProjectId && apiKey) {
              const selected = model && model.knownKeys ? model.knownKeys.find(key => key.trackingId === apiKey) : null
              if (!selected || (selected.projectId && selected.projectId !== nextProjectId)) setApiKey('')
            }
            setProjectId(nextProjectId)
          }
          const handleClear = () => {
            setPreset('today')
            setProjectId('')
            setApiKey('')
            setCustomStart('')
            setCustomEnd('')
          }
          const handleViewKeyUsage = (row) => {
            const nextProject = row.projectId || ''
            if (nextProject) setProjectId(nextProject)
            if (row.trackingId) setApiKey(row.trackingId)
            else setApiKey('')
            setView('usage')
          }
          const backToUsageFromKeys = () => {
            setView('usage')
            setTimeout(() => {
              const target = document.getElementById('du-key-breakdown')
              if (target && target.scrollIntoView) target.scrollIntoView({ block: 'start' })
            }, 80)
          }
          const handleExport = () => {
            if (!activeData || !model || !range) return
            exportUsageCsv(activeData, model, range, tr)
          }
          const updateCustomStart = (value) => setCustomStart(value)
          const updateCustomEnd = (value) => setCustomEnd(value)

          const account = activeData ? activeData.account : null
          const hasData = Boolean(activeData)
          const periodText = range
            ? `${tr('preset' + preset.charAt(0).toUpperCase() + preset.slice(1))} · ${range.startStr}${range.startStr === range.endStr ? '' : ' ~ ' + range.endStr}`
            : ''
          const viewLabel = view === 'usage' ? tr('titleUsage') : tr('titleKeys')
          const onTabKeyDown = (event) => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
            event.preventDefault()
            const tabs = ['usage', 'keys']
            let index = tabs.indexOf(view)
            if (event.key === 'ArrowRight') index = (index + 1) % tabs.length
            else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length
            else if (event.key === 'Home') index = 0
            else index = tabs.length - 1
            const next = tabs[index]
            switchView(next)
            setTimeout(() => {
              const tab = document.getElementById('du-tab-' + next)
              if (tab) tab.focus()
            }, 0)
          }

          const topbar = h('div', { className: 'du-topbar' },
            h('div', { className: 'du-tabs', role: 'tablist', 'aria-label': tr('sidebarLabel'), onKeyDown: onTabKeyDown },
              h('button', { id: 'du-tab-usage', type: 'button', role: 'tab', tabIndex: view === 'usage' ? 0 : -1, className: 'du-tab', 'aria-selected': view === 'usage', 'aria-controls': 'du-panel-usage', onClick: () => switchView('usage') }, tr('tabUsage')),
              h('button', { id: 'du-tab-keys', type: 'button', role: 'tab', tabIndex: view === 'keys' ? 0 : -1, className: 'du-tab', 'aria-selected': view === 'keys', 'aria-controls': 'du-panel-keys', onClick: () => switchView('keys') }, tr('tabKeys'))),
            h('div', { className: 'du-top-actions' },
              isFetching && hasData ? h('span', { className: 'du-updating', role: 'status' }, tr('updating')) : (hasData && activeData.fetchedAt ? h('span', { className: 'du-updated' }, tr('updatedAt', { time: formatClock(activeData.fetchedAt) })) : null),
              h('button', {
                type: 'button', className: 'du-icon-btn' + (isFetching ? ' du-spin' : ''), onClick: refresh,
                disabled: !queryParams || isFetching, 'aria-label': tr('refresh'), title: tr('refresh'),
              }, h(IconRefresh)),
              account && account.usageUrl ? h('a', { className: 'du-link', href: account.usageUrl, target: '_blank', rel: 'noreferrer noopener' }, tr('openPlatform'), h(IconExternal)) : null))

          const heading = h('div', { className: 'du-page-head' },
            h('h1', { className: 'du-h1' }, viewLabel),
            view === 'usage'
              ? h('p', { className: 'du-muted du-subtitle' },
                h('span', { className: 'du-info', role: 'img', 'aria-label': tr('subtitle', { tz: tzLabel }), title: tr('subtitle', { tz: tzLabel }) }, h(IconInfo)),
                h('span', null, tr('subtitle', { tz: tzLabel })))
              : h('p', { className: 'du-muted du-keys-intro' }, tr('keysSubtitle')))

          let content = null
          if (view === 'usage') {
            if (!range) {
              content = h('div', { className: 'du-state', role: 'alert' },
                h('h2', { className: 'du-state-title' }, tr(rangeError || 'invalidCustom')),
                h('div', { className: 'du-custom-range', style: { margin: '4px 0 0' } },
                  h('label', { className: 'du-date-field' }, tr('startDate'),
                    h('input', { className: 'du-date-input', type: 'date', value: customStart, max: dateToString(today), 'aria-label': tr('startDate'), onChange: event => updateCustomStart(event.target.value) })),
                  h('label', { className: 'du-date-field' }, tr('endDate'),
                    h('input', { className: 'du-date-input', type: 'date', value: customEnd, max: dateToString(today), 'aria-label': tr('endDate'), onChange: event => updateCustomEnd(event.target.value) }))),
                h('button', { type: 'button', className: 'du-btn-primary', onClick: () => setPreset('today') }, tr('presetToday')))
            } else if (activeData && model) {
              content = h(UsageContent, {
                tr, data: activeData, model, preset, customStart, customEnd, today, range, tzSec, tzLabel,
                onCustomStart: updateCustomStart, onCustomEnd: updateCustomEnd, onPresetChange: handlePresetChange,
                projectId, apiKey, onApiKeyChange: setApiKey, onProjectChange: handleProjectChange, onClear: handleClear,
                onExport: handleExport, isFetching, error, onRetry: refresh, groupBy, onGroupByChange: setGroupBy,
                onViewKeyUsage: handleViewKeyUsage,
              })
            } else if (error) {
              content = h(ErrorState, { error, tr, onRetry: refresh, onReset: handleClear })
            } else {
              content = h(UsageSkeleton, { tr })
            }
          } else {
            if (!range) {
              content = h('div', { className: 'du-state', role: 'alert' },
                h('h2', { className: 'du-state-title' }, tr('invalidCustomKeys')),
                h('button', { type: 'button', className: 'du-btn-primary', onClick: () => { setPreset('today'); setView('usage') } }, tr('goToUsage')))
            } else if (activeData && model) {
              content = h(React.Fragment, null,
                error ? h('div', { className: 'du-inline-error', role: 'alert' },
                  h('span', null, describeErrorShort(error, tr)),
                  h('button', { type: 'button', onClick: refresh }, tr('retry'))) : null,
                h(KeysContent, {
                  tr, data: activeData, model, range, projectId, onProjectChange: handleProjectChange,
                  onViewKeyUsage: handleViewKeyUsage, onBackToUsage: backToUsageFromKeys,
                  periodText,
                }))
            } else if (error) {
              content = h(ErrorState, { error, tr, onRetry: refresh, onReset: handleClear })
            } else {
              content = h('div', { className: 'du-skeleton', role: 'status', 'aria-label': tr('loading') },
                h('div', { className: 'du-sk-row' }, h('div', { className: 'du-sk-block du-sk-card' }), h('div', { className: 'du-sk-block du-sk-card' })),
                h('div', { className: 'du-sk-block du-sk-chart' }))
            }
          }

          return h('div', { className: 'du-root' },
            h('style', null, CSS),
            h('div', { className: 'du-container' },
              topbar,
              heading,
              h('div', { id: 'du-panel-' + view, role: 'tabpanel', 'aria-labelledby': 'du-tab-' + view }, content),
              h('div', { className: 'du-footnote' }, h('span', null, tr('footnote')))))
        }

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'deepseek-usage', order: 20,
          label: () => tr('sidebarLabel'),
        }, SidebarGlyph))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'deepseek-usage',
        }, Panel))
      },
    }
  },
})
