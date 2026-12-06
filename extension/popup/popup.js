const enabledInput = document.querySelector("#enabled");
const collectInput = document.querySelector("#collect");
const statusEl = document.querySelector("#status");
const countEl = document.querySelector("#count");
const samplesEl = document.querySelector("#samples");
const exportButton = document.querySelector("#export");
const clearButton = document.querySelector("#clear");
const dictEl = document.querySelector("#dict");

dictEl.textContent = `内置 ${globalThis.GrokZh.entryCount} 条`;

function isDashboard(href) {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "");
    return host === "grok.com" && (url.pathname === "/dashboard" || url.pathname.startsWith("/dashboard/"));
  } catch (err) {
    return false;
  }
}

async function readState() {
  const [stored, tabs] = await Promise.all([
    chrome.storage.local.get({
      enabled: true,
      collectUntranslated: false,
      untranslated: {},
    }),
    chrome.tabs.query({ active: true, currentWindow: true }),
  ]);
  const enabled = stored.enabled !== false;
  const collect = stored.collectUntranslated === true;
  const untranslated = stored.untranslated && typeof stored.untranslated === "object" ? stored.untranslated : {};
  enabledInput.checked = enabled;
  collectInput.checked = collect;

  const tab = tabs && tabs[0];
  if (tab && tab.url && isDashboard(tab.url)) {
    statusEl.textContent = enabled ? "正在翻译此仪表盘" : "翻译已关闭，页面保持英文";
  } else if (tab && tab.url && tab.url.includes("grok.com")) {
    statusEl.textContent = "当前不是仪表盘。进入 /dashboard 后会自动翻译";
  } else {
    statusEl.textContent = "打开 grok.com/dashboard 后会自动翻译";
  }

  const entries = Object.entries(untranslated).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  countEl.textContent = `已收集 ${entries.length} 条`;
  exportButton.disabled = entries.length === 0;
  clearButton.disabled = entries.length === 0;
  samplesEl.replaceChildren();
  for (const [text, count] of entries.slice(0, 6)) {
    const li = document.createElement("li");
    li.textContent = `${text}（${count}）`;
    samplesEl.appendChild(li);
  }
}

enabledInput.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: enabledInput.checked });
});

collectInput.addEventListener("change", () => {
  chrome.storage.local.set({ collectUntranslated: collectInput.checked });
});

exportButton.addEventListener("click", async () => {
  const stored = await chrome.storage.local.get({ untranslated: {} });
  const entries = Object.entries(stored.untranslated || {}).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const translations = {};
  const counts = {};
  for (const [text, count] of entries) {
    translations[text] = "";
    counts[text] = count;
  }
  const payload = {
    exportedAt: new Date().toISOString(),
    note: "把译文填进 translations 的值，然后在选项页导入，或把文件发回来以扩充内置词典。",
    translations,
    counts,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "grok-dashboard-untranslated.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
});

clearButton.addEventListener("click", async () => {
  await chrome.storage.local.set({ untranslated: {} });
  await readState();
});

document.querySelector("#options").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.enabled || changes.collectUntranslated || changes.untranslated) readState();
});

readState().catch((err) => {
  statusEl.textContent = "无法读取设置";
  console.error(err);
});
