# Grok 仪表盘中文

把 [grok.com/dashboard](https://grok.com/dashboard) 以及所有子页面（`https://grok.com/dashboard/*`）显示为简体中文的 Chrome / Edge 扩展（Manifest V3）。

仪表盘是登录后的单页应用。扩展只在 `/dashboard` 路径下翻译；从仪表盘切到聊天等其它页面时会把原文恢复成英文，再回到仪表盘时重新翻译。

仓库：https://github.com/GreatSawyer/grok-dashboard-zh

## 安装（加载未打包的扩展）

1. 安装 [Chrome](https://www.google.com/chrome/) 或 [Edge](https://www.microsoft.com/edge)。
2. 下载压缩包。可以从 [Releases](https://github.com/GreatSawyer/grok-dashboard-zh/releases) 页面下载，也可以直接下载仓库里的 [release/grok-dashboard-zh.zip](https://github.com/GreatSawyer/grok-dashboard-zh/raw/main/release/grok-dashboard-zh.zip)。把 zip 解压到一个文件夹。压缩包根目录里就是 `manifest.json`。
3. 打开 `chrome://extensions`（Edge 为 `edge://extensions`）。
4. 打开右上角的「开发者模式」。
5. 点击「加载已解压的扩展程序」，选择解压后的文件夹。如果是克隆源码后安装，选择仓库里的 `extension` 目录。
6. 打开已登录的 [grok.com/dashboard](https://grok.com/dashboard)。侧栏、账单、成员、用量、API 密钥和设置等界面文本会变成简体中文。

弹出窗口可以随时关闭翻译，页面会恢复英文。

## 弹出窗口

- **启用翻译**：开关。关闭后恢复这次浏览里替换过的英文。
- **收集未翻译文本**：记下页面上没有译文的英文，并统计出现次数。不会记录输入框里的内容、代码块、可编辑区域，也不会记录邮箱和看起来像 API 密钥的字符串。
- **导出 JSON**：下载 `grok-dashboard-untranslated.json`，把里面的 `translations` 填上中文后，可以在选项页导入，也可以把文件发回来补充内置词典。
- **自定义翻译**：打开选项页。

## 自定义译文

选项页里添加的「英文原文 → 简体中文」保存在 `chrome.storage`，并且优先于内置词典。匹配的是去掉首尾空白后的整段文本；大小写不同也会命中。

选项页支持搜索、编辑、删除、导出和导入。导入接受下面两种形式，空译文会被跳过：

```json
{ "translations": { "Billing & invoices": "账单与发票" } }
```

```json
{ "Save": "保存" }
```

## 贡献词条

1. 在仪表盘打开扩展弹出窗口，开启「收集未翻译文本」。
2. 把各个子页面点一遍（账单、成员、用量、API 密钥、设置等）。
3. 导出 JSON。
4. 填好 `translations` 里的中文，或只把文件发回来。
5. 维护者把确认过的词条加进 `extension/src/dictionary.js` 顶部的词典。每行一条：`英文<TAB>简体中文`。`#` 开头是注释。

带数字或日期的句子走文件后半部分的正则，例如 `3 days ago`、`Renews on ...`、`$30 / month`。

## 机器翻译后备

默认关闭。

选项页底部可以打开。打开后，词典和自定义译文都对不上的**短界面文本**会发给 Google 的公开翻译接口 `translate.googleapis.com`，并需要你授予该网站的访问权限。

这会把未匹配的片段交给第三方。输入框内容、代码和疑似密钥不会发送。译文仅作后备，可能不准确。关掉开关时会同时移除这项权限。

## 本地测试

```bash
npm install
npx playwright install chromium
npm test
```

`tests/fixture/dashboard.html` 模仿仪表盘的几个页面。测试使用 Playwright 自带的 Chromium 加载未打包扩展，并把 `https://grok.com/dashboard` 替换成这个夹具，检查：

- 关闭时保持英文，开启后翻译正文、`placeholder`、`title`、`aria-label`
- 数字和日期句式
- 客户端路由进入账单页、离开到 `/chat` 再回来
- 动态插入的文本
- 关闭翻译后恢复英文
- 不改输入框的值、代码块、`contenteditable` 和 API 密钥
- 选项页自定义译文会覆盖内置词条
- 未翻译文本可以导出为 JSON

`artifacts/screenshot_*.png` 和 `tests/output/` 里的图片都是测试页面截图，不是登录后的真实 grok.com 画面。

## 打包

```bash
npm run zip
```

产物是 `release/grok-dashboard-zh.zip`。Chrome 和 Edge 都不能直接安装 zip，需要先解压，再用「加载已解压的扩展程序」。

## Chrome 网上应用店

开发者后台要粘贴的名称、介绍、权限说明和审核说明在 [store/listing.md](store/listing.md)。五张 1280×800 截图在 [store/screenshots/](store/screenshots/)。

隐私政策正文是 [docs/privacy.html](docs/privacy.html)。GitHub Pages 从 `main` 分支的 `/docs` 目录发布后，商店里填写的地址是：

https://greatsawyer.github.io/grok-dashboard-zh/privacy.html

## 词典规模

当前内置整句词条 **2826** 条，另有 **110** 条带数字、日期、价格或速率的正则句式。修改词典后可用 `npm run count` 复核。真实界面字符串见 `tests/dashboard-strings-pass1.md` 和 `tests/dashboard-strings-pass2.md`，`npm test` 会检查这两份清单都已覆盖。
