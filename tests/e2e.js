import assert from "node:assert/strict";
import { chromium } from "playwright";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const extension = path.join(root, "extension");
const fixture = fs.readFileSync(path.join(root, "tests/fixture/dashboard.html"), "utf8");
const shots = path.join(root, "tests/output");
fs.mkdirSync(shots, { recursive: true });

async function launch() {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), "grokzh-"));
  return chromium.launchPersistentContext(userData, {
    headless: false,
    viewport: { width: 1280, height: 800 },
    ignoreDefaultArgs: ["--disable-extensions"],
    args: [
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
      "--disable-features=DisableLoadExtensionCommandLineSwitch",
      "--no-first-run",
      "--no-default-browser-check",
    ],
  });
}

async function extensionWorker(context) {
  const existing = context.serviceWorkers()[0];
  if (existing) return existing;
  return context.waitForEvent("serviceworker", { timeout: 15000 });
}

async function main() {
  const context = await launch();
  const pageErrors = [];
  try {
    const worker = await extensionWorker(context);
    const extensionId = new URL(worker.url()).host;
    assert.ok(extensionId, "extension id missing");

    await worker.evaluate(async () => {
      await chrome.storage.local.set({
        enabled: false,
        collectUntranslated: false,
        machineTranslation: false,
        customTranslations: {},
        untranslated: {},
        mtCache: {},
      });
    });

    await context.route("https://grok.com/**", async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname === "/dashboard" || url.pathname.startsWith("/dashboard/") || url.pathname === "/chat") {
        await route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: fixture,
        });
        return;
      }
      await route.fulfill({ status: 404, contentType: "text/plain", body: "not found" });
    });

    const page = await context.newPage();
    page.on("pageerror", (err) => pageErrors.push(String(err)));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const text = message.text();
      if (/favicon|Failed to load resource|net::ERR/i.test(text)) return;
      pageErrors.push(text);
    });

    await page.goto("https://grok.com/dashboard/", { waitUntil: "load" });
    await page.waitForSelector("html[data-grok-zh-ready='1']");
    await page.waitForFunction(() => document.body.innerText.includes("Welcome, Grok."));
    assert.ok(!(await page.locator("body").innerText()).includes("概览"), "translation ran while disabled");
    await page.screenshot({ path: path.join(shots, "screenshot_overview_before.png") });

    await worker.evaluate(() => chrome.storage.local.set({ enabled: true }));
    await page.waitForFunction(() => document.body.innerText.includes("欢迎，Grok。"));
    assert.equal((await page.locator("#nav a[data-path='/dashboard/']").innerText()).trim(), "概览");
    assert.equal((await page.locator("#nav a[data-path='/dashboard/my-settings']").innerText()).trim(), "我的设置");
    assert.equal((await page.locator("#nav a[data-path='/dashboard/billing']").innerText()).trim(), "账单");
    assert.equal((await page.locator("#nav a[data-path='/dashboard/plugins']").innerText()).trim(), "插件");
    assert.equal((await page.locator("#nav a[data-path='/dashboard/origin']").innerText()).trim(), "Origin");
    assert.equal((await page.locator("#set-limit").textContent()).trim(), "设置每月上限");
    assert.match((await page.locator("#reset-date").textContent()).trim(), /将于 1月1日 重置/);
    await page.waitForFunction(() => document.body.innerText.includes("每周包含用量"));
    await page.waitForFunction(() => document.body.innerText.includes("将于 12月13日 重置"));
    await page.waitForFunction(() => document.body.innerText.includes("本月已用 $0.00"));
    await page.waitForFunction(() => document.body.innerText.includes("云端代理"));
    assert.equal(await page.locator("#open-upgrade").getAttribute("title"), "升级到高级版");
    assert.equal((await page.locator("#upgrade-modal h2").textContent()).trim(), "配置你的方案");
    assert.equal((await page.locator("#legal a").first().textContent()).trim(), "订阅条款");
    assert.match(await page.locator("#upgrade-modal").textContent(), /前 1 个月每月 \$15\.00/);
    await page.screenshot({ path: path.join(shots, "screenshot_overview_after.png") });

    await page.click("[data-path='/dashboard/my-settings']");
    await page.waitForFunction(() => document.body.innerText.includes("我的设置"));
    assert.equal((await page.locator("#privacy a").last().textContent()).trim(), "进一步了解隐私");
    assert.equal((await page.locator("#chimes").textContent()).trim(), "4 / 4 已开启");
    assert.match(await page.locator("body").innerText(), /Linux 上的 Chrome/);
    await page.screenshot({ path: path.join(shots, "screenshot_settings_after.png") });

    await worker.evaluate(() => chrome.storage.local.set({ enabled: false }));
    await page.waitForFunction(() => document.body.innerText.includes("My settings") && !document.body.innerText.includes("我的设置"));
    await page.screenshot({ path: path.join(shots, "screenshot_settings_before.png") });
    await worker.evaluate(() => chrome.storage.local.set({ enabled: true }));
    await page.waitForFunction(() => document.body.innerText.includes("我的设置"));

    assert.equal(await page.locator("#secret").inputValue(), "crsr_abcdefghijklmnopqrstuvwxyz012345");
    assert.equal((await page.locator("#key-value").textContent()).trim(), "crsr_abcdefghijklmnopqrstuvwxyz012345");
    assert.match(await page.locator("pre code").textContent(), /const label = "Save"/);
    assert.equal((await page.locator("#editable").textContent()).trim(), "Delete");
    assert.equal((await page.locator("#unknown").textContent()).trim(), "Zebrafish quota widget");

    await page.click("[data-path='/dashboard/api-keys']");
    await page.waitForFunction(() => document.body.innerText.includes("还没有个人 API 密钥"));

    await page.click("[data-path='/dashboard/billing']");
    await page.waitForFunction(() => document.body.innerText.includes("付款详情"));
    await page.click("#reveal-note");
    await page.waitForFunction(() => document.body.innerText.includes("还没有付款方式"));

    await page.click("[data-path='/dashboard/voice/library']");
    await page.waitForFunction(() => document.body.innerText.includes("第 1 页，共 3 页"));
    assert.equal((await page.locator("#voice-ara").textContent()).trim(), "Ara");

    await page.click("[data-path='/dashboard/shared-resources/apps']");
    await page.waitForFunction(() => document.body.innerText.includes("你已分享的应用。"));

    await page.evaluate(() => {
      history.pushState({}, "", "/dashboard/overview");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await page.waitForFunction(() => document.body.innerText.includes("此页面不可用"));

    await page.click("[data-path='/dashboard/cloud-agents']");
    await page.waitForFunction(() => document.body.innerText.includes("尚未连接源代码管理"));
    const workerHint = page.locator("#worker-hint");
    assert.equal((await workerHint.locator("code").textContent()).trim(), "agent worker start");
    assert.match(await workerHint.textContent(), /从 Grok Build CLI 启动工作进程，运行 agent worker start。/);
    assert.equal((await page.locator("#months span").first().textContent()).trim(), "1月");
    assert.equal((await page.locator("#months span").last().textContent()).trim(), "12月");
    assert.equal((await page.locator("#progress").textContent()).trim(), "2/4");
    assert.equal((await page.locator("#tab-label").textContent()).trim(), "Tab");
    await page.click("[data-path='/dashboard/cloud-agents/runs']");
    await page.waitForFunction(() => document.body.innerText.includes("1,284 次运行 · 96.5% 成功"));
    await page.waitForFunction(() => document.body.innerText.includes("11月30日至2026年12月6日"));
    await page.waitForFunction(() => document.body.innerText.includes("全部 1 次运行已成功"));
    await page.waitForFunction(() => document.body.innerText.includes("4 次运行中有 3 次成功"));
    await page.click("[data-path='/dashboard/origin']");
    await page.waitForFunction(() => document.body.innerText.includes("Origin 暂不对你开放"));
    assert.equal((await page.locator("#origin-title").textContent()).trim(), "Origin");
    assert.equal((await page.locator("#installed").textContent()).trim(), "已安装 4 个");

    await page.click("[data-path='/dashboard/plugins']");
    await page.waitForFunction(() => document.body.innerText.includes("用技能、子智能体、MCP 服务器、钩子、规则和命令扩展智能体。"));
    await page.waitForFunction(() => document.body.innerText.includes("在集成中查找 GitHub 和 Slack 这类应用。"));
    assert.equal((await page.locator("#plugin-resend").textContent()).trim(), "Resend");
    assert.equal((await page.locator("#plugin-linear").textContent()).trim(), "Linear");
    assert.equal((await page.locator("#plugin-share").textContent()).trim(), "分享");
    assert.equal((await page.locator("#named-key").textContent()).trim(), "分享");
    assert.equal((await page.locator("#custom-name").textContent()).trim(), "Zebra Team");
    assert.equal((await page.locator("#share-button").textContent()).trim(), "分享");
    assert.equal((await page.locator("#find-apps a").textContent()).trim(), "集成");
    assert.match(await page.locator("body").innerText(), /开发者工具/);
    assert.match((await page.locator("#marketplace-split").textContent()).replace(/\s+/g, ""), /还想要更多？浏览完整市场/);
    assert.equal((await page.locator("#marketplace-link").innerText()).replace(/[\s↗→]+/g, ""), "浏览完整市场");
    assert.match((await page.locator("#marketplace-span").textContent()).replace(/\s+/g, ""), /还想要更多？浏览完整市场/);
    assert.match((await page.locator("#empty-plugins").textContent()).trim(), /还没有添加插件或 MCP/);
    assert.match((await page.locator("#empty-plugins-follow").textContent()).trim(), /添加之后，插件和 MCP 会显示在这里。/);

    await page.click("[data-path='/chat']");
    await page.waitForFunction(() => document.getElementById("chat-shell").hidden === false);
    assert.equal((await page.locator("#chat-shell button").textContent()).trim(), "Send a message");
    assert.equal((await page.locator("#nav [data-path='/dashboard/']").textContent()).trim(), "Overview");
    assert.equal(await page.locator("#open-upgrade").getAttribute("title"), "Upgrade to Premium");

    await page.click("#back-to-dashboard");
    await page.waitForFunction(() => document.body.innerText.includes("欢迎，Grok。"));
    assert.equal(await page.locator("#open-upgrade").getAttribute("title"), "升级到高级版");

    await worker.evaluate(() => chrome.storage.local.set({ enabled: false }));
    await page.waitForFunction(
      () => document.body.innerText.includes("Welcome, Grok.") && !document.body.innerText.includes("欢迎，Grok。")
    );
    assert.equal(await page.locator("#open-upgrade").getAttribute("title"), "Upgrade to Premium");

    await worker.evaluate(() => chrome.storage.local.set({ enabled: true }));
    await page.waitForFunction(() => document.body.innerText.includes("概览"));

    const options = await context.newPage();
    await options.goto(`chrome-extension://${extensionId}/options/options.html`);
    await options.waitForSelector("#mt");
    assert.equal(await options.locator("#mt").isChecked(), false);
    assert.match(await options.locator("body").innerText(), /默认关闭/);
    assert.match(await options.locator("#dict-count").innerText(), /内置词典/);
    await options.locator("#source").fill("Overview");
    await options.locator("#target").fill("总览自定义");
    await options.locator("#add-form button[type='submit']").click();
    await options.waitForFunction(() => document.body.innerText.includes("总览自定义"));
    await options.screenshot({ path: path.join(shots, "options.png") });

    await page.waitForFunction(() => document.body.innerText.includes("总览自定义"));
    assert.equal((await page.locator("#nav [data-path='/dashboard/']").textContent()).trim(), "总览自定义");

    await worker.evaluate(() => chrome.storage.local.set({ collectUntranslated: true }));
    let collected = { untranslated: {} };
    const collectDeadline = Date.now() + 8000;
    while (Date.now() < collectDeadline) {
      collected = await worker.evaluate(() => chrome.storage.local.get("untranslated"));
      if (collected.untranslated && collected.untranslated["Zebrafish quota widget"]) break;
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    assert.ok(
      collected.untranslated && collected.untranslated["Zebrafish quota widget"],
      `missing untranslated record: ${JSON.stringify(collected.untranslated)}`
    );
    assert.ok(!collected.untranslated["crsr_abcdefghijklmnopqrstuvwxyz012345"], "api key was recorded");
    assert.ok(!collected.untranslated["ada@example.com"], "email was recorded");

    const popup = await context.newPage();
    await popup.goto(`chrome-extension://${extensionId}/popup/popup.html`);
    await popup.waitForSelector("#enabled");
    assert.equal(await popup.locator("#enabled").isChecked(), true);
    assert.match(await popup.locator("#count").textContent(), /已收集/);
    const downloadPromise = popup.waitForEvent("download");
    await popup.locator("#export").click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /grok-dashboard-untranslated\.json/);
    const exportedPath = path.join(shots, "untranslated.json");
    await download.saveAs(exportedPath);
    const exported = JSON.parse(fs.readFileSync(exportedPath, "utf8"));
    assert.equal(exported.translations["Zebrafish quota widget"], "");
    assert.ok(exported.counts["Zebrafish quota widget"] >= 1);

    const interesting = pageErrors.filter((text) => /grok-zh|Uncaught|TypeError|ReferenceError/i.test(text));
    assert.equal(interesting.length, 0, `page errors:\n${interesting.join("\n")}`);
    console.log("e2e ok");
  } finally {
    await context.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
