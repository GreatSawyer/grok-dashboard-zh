# Chrome 网上应用店上架材料

把下面各栏复制到 [Chrome 网上应用店开发者后台](https://chrome.google.com/webstore/devconsole) 对应字段即可。安装包仍用仓库 Releases 里的 `grok-dashboard-zh-v1.3.0.zip`（根目录必须是 `manifest.json`）。

隐私政策发布后的地址：

https://greatsawyer.github.io/grok-dashboard-zh/privacy.html

（仓库需开启 GitHub Pages：Source 选 `main` 分支、目录选 `/docs`。）

商店图标用扩展包里的 `icons/icon128.png`（「文」字图标，128×128 PNG）。

截图按下面顺序上传，均为 1280×800：

1. `screenshots/01-overview-zh.png` — 汉化后的概览页
2. `screenshots/02-plugins-zh.png` — 插件页
3. `screenshots/03-cloud-agents-zh.png` — 云端代理页
4. `screenshots/04-cloud-agents-settings-zh.png` — 云端代理偏好与安全设置
5. `screenshots/05-overview-en.png` — 对照：安装前的英文概览页

分类建议选「生产力工具」（Productivity），语言选中文（简体）。可见性可先选「不公开」自行检查，再改为「公开」。定价选免费。

---

## 名称（最多 45 个字符）

```
Grok 仪表盘中文
```

## 简短介绍（最多 132 个字符）

```
把 grok.com/dashboard 及其子页面显示为简体中文。这是独立的非官方扩展，与 xAI / Grok 无关。
```

## 详细说明

```
这是一个独立的开源浏览器扩展，用来把 grok.com/dashboard 及其子页面（API 密钥、日志、模型、云端代理、账单、用量、插件、集成等）显示为简体中文。

本扩展不是 xAI 或 Grok 的官方产品，也未经其授权或认可。Grok 是 xAI 的商标。

主要特点：
• 2800+ 条真实界面文案，按实际控制台页面整理
• 品牌名、模型 ID、API Key 保持原文，不做翻译
• 可随时在弹出窗口中关闭翻译，页面会恢复英文
• 支持自定义译文，也可导出未翻译文本以便补充词典
• 可选的机器翻译后备默认关闭；打开后才会把词典未覆盖的短界面文本发给 Google 翻译接口
• 翻译在本地完成（机器翻译后备关闭时，不会把页面内容发送到外部）
• 免费开源，支持 Chrome 与 Edge（可加载未打包扩展，或从 Chrome 网上应用店安装）

使用方法：安装后登录 grok.com，打开 https://grok.com/dashboard。侧栏和页面文案会变成简体中文。

源代码与更新：https://github.com/GreatSawyer/grok-dashboard-zh
隐私政策：https://greatsawyer.github.io/grok-dashboard-zh/privacy.html

Grok is a trademark of xAI. This unofficial extension is not affiliated with, authorized by, or endorsed by xAI.
```

---

## 隐私做法

### 单一用途说明

```
Localize the grok.com/dashboard user interface and its subpages into Simplified Chinese. This unofficial extension only translates on-page interface text; it does not change Grok’s features or collect accounts or payment information.
```

### 权限说明

storage:

```
Stores the translation toggle, user-defined custom translations, and (only if the user turns on “collect untranslated text”) unmatched interface strings and their counts. All of this stays in chrome.storage on the local device.
```

https://grok.com/* 和 https://www.grok.com/*:

```
Required to run content scripts that read and replace visible interface text on grok.com (and www.grok.com), limited in behavior to /dashboard and its subpages. A small page script also observes client-side navigation so translation can be applied or removed when the single-page app changes routes. The extension does not read other sites.
```

https://translate.googleapis.com/*（可选权限）:

```
Used only if the user explicitly enables “machine translation fallback” and grants this permission. In that case, short interface strings not found in the built-in dictionary or custom translations are sent to Google’s public translation endpoint. It is off by default. Input fields, code, editable areas, and strings that look like emails or API keys are not sent. Turning the option off removes the permission.
```

### 远程代码

选「否，我未使用远程代码。」

扩展不会执行远程托管的脚本。内置词典随安装包分发。可选的翻译接口只返回译文文本，不会被当作代码执行。

### 数据用途勾选

请勾选「网站内容」（Website content）：扩展会读取 grok.com 页面上的界面文案以便翻译。

不要勾选个人身份信息、财务信息、身份验证信息、个人通信、位置、浏览历史等其他类型。默认情况下这些内容不会被收集，也不会发送到外部。只有在用户打开机器翻译后备时，未匹配的短界面文本才会发送给 Google。

下面的合规声明（有限用途等）请如实勾选确认。

### 隐私政策网址

```
https://greatsawyer.github.io/grok-dashboard-zh/privacy.html
```

---

## 测试说明（给审核人员，建议用英文）

```
This is an unofficial Simplified Chinese localization for https://grok.com/dashboard and its subpages. It is not affiliated with xAI.

How to test:
1. Install the extension.
2. Sign in to grok.com. A free account is enough for Overview and most pages. Some subpages (for example Cloud Agents) may only appear on a paid plan; that is expected.
3. Open https://grok.com/dashboard. The sidebar and page interface should appear in Simplified Chinese. Product and brand names such as Grok, Grok Build, Slack, and Resend should stay in English.
4. Click the extension icon and turn translation off. The original English interface should return.
5. On the options page, “machine translation fallback” is OFF by default and should stay off for a basic review.

No test account is provided. Please use your own grok.com login. The extension does not need access to billing methods or API keys to demonstrate its purpose.
```
