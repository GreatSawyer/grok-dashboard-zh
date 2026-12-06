# 更新记录

## 1.3.0

- 根据真实仪表盘上仍显示英文的界面文案补充词条：页面标题（如「账单 · Grok 控制台」）、云端代理设置、图表和空状态。
- 日期、金额、百分比、次数和「发票 … 的操作」这类会变的句子用正则处理。模型 ID、账单号、用户名、技能名和品牌名保持原文。
- 「Looking for more?」和「Browse the full marketplace」分开翻译，箭头无论是文字、单独的 span 还是链接里的 SVG，整句都会变成中文。

## 1.2.2

- 空列表里的整句不再被 Name 列规则挡住。只有一行里至少有两格、且该格的列号对上 Name 表头时，才把格子当成名称；`colspan` 大于 1 的单元格和只有一格的行会照常翻译。
- 已经在词典里的界面句子总会翻译。只有品牌名名单里的词才会被留下。
- 「Looking for more? Browse the full marketplace」在箭头是文字、单独的 span，或链接里的 SVG 时都会翻译。

## 1.2.1

- 侧栏导航恢复翻译。名称保护只作用于主内容里带 `<img>` 徽标的卡片标题，以及表头为 Name 的列。导航、侧栏、菜单、按钮旁边的 SVG 图标不再挡住「Overview」「Billing」这类界面词。
- 补上单独出现的 `Set monthly limit`，以及带箭头的 “Looking for more? Browse the full marketplace ↗”。

## 1.2.0

- 补上高级账户概览、云端代理（`/dashboard/cloud-agents` 与运行记录）、Origin（`/dashboard/origin`）和未找到页面上的英文。
- 热力图月份缩写 `Jan`–`Dec` 在单独出现时译为 `1月`–`12月`。`Tab`、`Origin`、`API`、`2/4` 保持原文。
- 句子里如果只夹着 `code` 或 `kbd`，按整句翻译，命令文字保持不动。例如 Grok Build CLI 的 `agent worker start`。
- Cloud Agents 仍统一译为「云端代理」。GitHub、GitLab、Slack、SSH、CLI 保持原文。
- 产品名不再被当成普通单词翻译。单独出现的 Resend、Linear、Notion、Box 等保持原文；插件、集成、技能卡片里紧挨图标的名称，以及表头为 Name 的那一列，也不翻译。说明文字仍会翻译。

## 1.1.0

- 按真实登录后的仪表盘词表扩充词典，并覆盖带链接拆开的句子。

## 1.0.0

- 首个版本：把 `grok.com/dashboard` 及其子页面显示为简体中文。
