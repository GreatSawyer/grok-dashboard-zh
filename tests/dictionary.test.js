import assert from "node:assert/strict";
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
];

for (const [source, expected] of cases) {
  assert.equal(lookup(source), expected, source);
}

assert.equal(lookup("Zebrafish quota widget"), null);
assert.equal(dict.isCandidate("crsr_abcdefghijklmnopqrstuvwxyz012345"), false);
assert.equal(dict.isSensitive("crsr_abcdefghijklmnopqrstuvwxyz012345"), true);
assert.equal(dict.shouldLeave("Grok"), true);
assert.equal(dict.isCandidate("ada@example.com"), false);

const custom = dict.createLookup({ Overview: "总览自定义", Save: "存档" });
assert.equal(custom("Overview"), "总览自定义");
assert.equal(custom("overview"), "总览自定义");
assert.equal(custom("Save"), "存档");
assert.equal(custom("Billing"), "账单");

console.log(`dictionary ok: ${dict.entryCount} entries, ${dict.patternCount} patterns`);
