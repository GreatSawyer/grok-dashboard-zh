import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { uncoveredStrings } from "./coverage.js";
import { loadDictionary } from "./load-dictionary.js";

const dict = loadDictionary();
const lookup = dict.createLookup({});

assert.ok(dict.entryCount >= 400, `expected at least 400 entries, got ${dict.entryCount}`);
assert.ok(dict.patternCount >= 20, `expected regex patterns, got ${dict.patternCount}`);

const cases = [
  ["Save", "保存"],
  ["SAVE", "保存"],
  ["  Billing & invoices \n", "账单与发票"],
  ["Billing & Invoices", "账单与发票"],
  ["3 days ago", "3 天前"],
  ["1 hour ago", "1 小时前"],
  ["3 Days Ago", "3 天前"],
  ["Renews on March 12, 2026", "将于 March 12, 2026 续订"],
  ["$30 / month", "$30 / 月"],
  ["$30/month", "$30 / 月"],
  ["$100 / user / mo", "$100 / 用户 / 月"],
  ["12 members", "12 名成员"],
  ["4 seats", "4 个席位"],
  ["Last 7 days", "过去 7 天"],
  ["Page 2 of 9", "第 2 页，共 9 页"],
  ["Showing 1-10 of 56", "显示第 1–10 条，共 56 条"],
  ["80% used", "已使用 80%"],
  ["Welcome back, Ada", "欢迎回来，Ada"],
  ["30 days", "30 天"],
  ["Ending in 4242", "尾号 4242"],
  ["3 of 10 seats", "3 / 10 席位"],
  ["Are you sure you want to delete this key?", "确定要删除此密钥吗？"],
  ["Updated 3 hours ago", "更新于 3 小时前"],
  ["Sign out", "退出登录"],
  ["API Keys", "API 密钥"],
  ["Jan", "1月"],
  ["Dec", "12月"],
  ["4 installed", "已安装 4 个"],
  ["All 1 run succeeded", "全部 1 次运行已成功"],
  ["All 12 runs succeeded", "全部 12 次运行已成功"],
  ["3 of 4 runs succeeded", "4 次运行中有 3 次成功"],
  ["1,284 runs · 96.5% success", "1,284 次运行 · 96.5% 成功"],
  ["2/4", "2/4"],
  ["Set monthly limit", "设置每月上限"],
  ["Resets Jan 1 ·", "将于 1月1日 重置"],
  ["Looking for more? Browse the full marketplace ↗", "还想要更多？浏览完整市场"],
  ["No plugins or MCPs added yet", "还没有添加插件或 MCP"],
  ["Nov 30 – Dec 6, 2026", "11月30日至2026年12月6日"],
  ["Start a worker from the Grok Build CLI with agent worker start.", "从 Grok Build CLI 启动工作进程，运行 agent worker start。"],
];

for (const [source, expected] of cases) {
  assert.equal(lookup(source), expected, source);
}

assert.equal(lookup("Zebrafish quota widget"), null);
assert.equal(dict.isCandidate("crsr_abcdefghijklmnopqrstuvwxyz012345"), false);
assert.equal(dict.isSensitive("crsr_abcdefghijklmnopqrstuvwxyz012345"), true);
assert.equal(dict.shouldLeave("Grok"), true);
assert.equal(dict.shouldLeave("Origin"), true);
assert.equal(dict.shouldLeave("Tab"), true);
assert.equal(dict.shouldLeave("API"), true);
assert.equal(dict.isBrand("Resend"), true);
assert.equal(lookup("Resend"), null);
assert.equal(lookup("Linear"), null);
assert.equal(lookup("Box"), null);
assert.equal(lookup("Notion"), null);
assert.equal(lookup("Resend invite"), "重新发送邀请");
assert.equal(
  lookup("Find apps like GitHub and Slack in Integrations."),
  "在集成中查找 GitHub 和 Slack 这类应用。"
);
assert.equal(
  lookup("Extend the agent with skills, subagents, MCP servers, hooks, rules and commands."),
  "用技能、子智能体、MCP 服务器、钩子、规则和命令扩展智能体。"
);
assert.equal(lookup("Origin isn't available for you yet"), "Origin 暂不对你开放");
assert.equal(dict.isCandidate("ada@example.com"), false);

const custom = dict.createLookup({ Overview: "总览自定义", Save: "存档" });
assert.equal(custom("Overview"), "总览自定义");
assert.equal(custom("overview"), "总览自定义");
assert.equal(custom("Save"), "存档");
assert.equal(custom("Billing"), "账单");

const here = path.dirname(fileURLToPath(import.meta.url));
for (const file of ["dashboard-strings-pass1.md", "dashboard-strings-pass2.md"]) {
  const missing = uncoveredStrings(fs.readFileSync(path.join(here, file), "utf8"), dict);
  assert.deepEqual(missing, [], `${file} still has ${missing.length} untranslated strings`);
}

for (const url of [
  "https://grok.com/dashboard",
  "https://grok.com/dashboard/",
  "https://grok.com/dashboard?mwbv=true",
  "https://www.grok.com/dashboard/my-settings",
  "https://grok.com/dashboard/voice/library",
  "https://grok.com/dashboard/shared-resources/apps",
  "https://grok.com/dashboard/billing/invoices",
  "https://grok.com/dashboard/plugins/skills",
  "https://grok.com/dashboard/storage?view=collections",
  "https://grok.com/dashboard/overview",
]) {
  assert.equal(dict.isDashboardUrl(url), true, url);
}
assert.equal(dict.isDashboardUrl("https://grok.com/chat"), false);

console.log(`dictionary ok: ${dict.entryCount} entries, ${dict.patternCount} patterns`);
