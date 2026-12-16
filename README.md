# DeepSeek 用量 · DSH 插件

在 DeepSeek Harness 左侧栏加入 **DeepSeek 用量** 入口，用接近 DeepSeek 开放平台的界面查看：

- 充值余额、赠送余额（如有）与累计消费金额；
- 所选时段的消费金额、API 请求次数、Tokens；
- 按 **时间维度 / 项目 / API Key** 筛选；
- 消费金额图表（按「调用类型」或「API Key」分组）、各模型的 API 请求次数和 Tokens 图表；
- 每个 API Key 的时段消费明细（消费、请求、Tokens、占比），点击即可单独筛选；
- **API keys** 标签页：完整 Key 列表、项目、掩码 Key、创建/最近使用日期与时段消费。

## 界面截图

以下均为运行中的真实插件截图。为避免泄露账号信息，已裁掉 DSH 的工作区列表，并用马赛克遮挡余额、用量数值、API Key 名称、项目名称和 Tracking ID 等敏感信息。

### 左侧栏入口

![左侧栏中的 DeepSeek 用量入口](docs/screenshots/01-sidebar-entry.webp)

### 用量信息总览

![用量信息总览：余额、用量指标与消费图表（敏感数值已打码）](docs/screenshots/02-usage-overview.webp)

### 模型图表

![deepseek-flash 的 API 请求次数与 Tokens 图表（敏感数值已打码）](docs/screenshots/03-model-charts.webp)

### 按 API Key 消费明细

![按 API Key 消费明细表（数据行已打码）](docs/screenshots/04-api-key-breakdown.webp)

### API keys 页

![API keys 列表（敏感字段已打码）](docs/screenshots/05-api-keys.webp)

## 使用

1. 打开 DSH 左下角的 **设置 → 账号**，确认已登录 DeepSeek 账号。
2. 在 DSH 左侧栏点击 **DeepSeek 用量**。
3. 页面默认显示「今天」；切换时间、项目或 API Key 后数据会自动重新加载。右上角可手动刷新或打开开放平台。
4. 点击「导出」可将当前筛选结果按 API Key 与按模型汇总导出为 CSV。

## 数据与安全

- 余额、累计消费、项目与 API Key 列表来自 DSH 已登录账号对应的 DeepSeek 开放平台数据。
- 消费与 Tokens 数据复用开放平台用量页的按 API Key 小时/日聚合数据；只读查询。
- 账号 token 只在 DSH Host 内用于请求 `platform.deepseek.com`，不会下发到浏览器或写入日志。浏览器只访问本插件注册的、要求已认证 Peer 的同源接口。
- 「去充值」「创建 API Key」「在开放平台打开」会在新标签页打开开放平台页面；写操作不会在插件内执行。
- 不展示完整 API Key（平台本身只返回掩码值）。

## 说明与限制

- 这是本地 DSH 插件，不是 DeepSeek 官方发布物；读取的是开放平台网页版当前使用的用量接口，平台更新后接口行为可能变化。
- 需要 DSH `0.3.0-rc.2`（或兼容的 `0.3.x`），并已在 DSH 中登录 DeepSeek 账号。
- 时间轴使用当前浏览器的时区偏移；日期范围按自然日计算，自定义范围最多 31 天（与开放平台限制一致）。数据可能有约 5 分钟延迟（与开放平台提示一致）。
- API Key 列表中的「创建 API Key」等平台写操作需要到开放平台完成。
- 若显示未登录或登录失效，请在 DSH 的「设置 → 账号」重新登录后点击「重试」。

## 许可证

本项目采用 [MIT License](LICENSE) 许可，可自由使用、复制、修改、合并、发布、分发、再许可及销售，请保留版权与许可声明。

Copyright (c) 2026 1207627875

## English

Adds **DeepSeek usage** to the DSH left sidebar. It presents a DeepSeek Open Platform-style usage page with balance and lifetime spend, spend/request/token metrics, time/project/API-key filters, cost/request/token charts, per-API-key spend details, and an API keys tab.

Sign in to your DeepSeek account in DSH Settings → Account first. The plugin reads from the same Open Platform usage data as the account's usage page. Queries are read-only; the token stays in the Host and is never sent to the browser. Actions that would write to the account open the platform in a new tab. Custom date ranges are limited to 31 days, matching the platform.

This is a local DSH plugin, not an official DeepSeek release. It targets the platform endpoints used by the web app and may need updates if those endpoints change. Requires DSH `0.3.0-rc.2` (compatible `0.3.x`).

## License

Licensed under the [MIT License](LICENSE).
