const sourceInput = document.querySelector("#source");
const targetInput = document.querySelector("#target");
const form = document.querySelector("#add-form");
const filterInput = document.querySelector("#filter");
const rowsEl = document.querySelector("#rows");
const emptyEl = document.querySelector("#empty");
const messageEl = document.querySelector("#message");
const mtInput = document.querySelector("#mt");
const mtNote = document.querySelector("#mt-note");
const dictCount = document.querySelector("#dict-count");

const MT_ORIGIN = "https://translate.googleapis.com/*";

dictCount.textContent = `内置词典 ${globalThis.GrokZh.entryCount} 条，另外有 ${globalThis.GrokZh.patternCount} 条带数字或日期的句式。下面添加的译文会覆盖内置词典。原文按去掉首尾空格后的完整文本匹配，大小写不同也能对上。`;

let custom = {};

function setMessage(text) {
  messageEl.textContent = text || "";
}

async function load() {
  const stored = await chrome.storage.local.get({
    customTranslations: {},
    machineTranslation: false,
  });
  custom = stored.customTranslations && typeof stored.customTranslations === "object" ? { ...stored.customTranslations } : {};
  mtInput.checked = stored.machineTranslation === true;
  await refreshMtNote();
  render();
}

function filteredEntries() {
  const query = filterInput.value.trim().toLowerCase();
  return Object.entries(custom)
    .filter(([en, zh]) => typeof zh === "string" && zh.trim())
    .filter(([en, zh]) => !query || en.toLowerCase().includes(query) || zh.toLowerCase().includes(query))
    .sort((a, b) => a[0].localeCompare(b[0]));
}

function render() {
  const entries = filteredEntries();
  rowsEl.replaceChildren();
  emptyEl.classList.toggle("show", entries.length === 0);
  for (const [en, zh] of entries) {
    const tr = document.createElement("tr");
    const sourceCell = document.createElement("td");
    const targetCell = document.createElement("td");
    const opsCell = document.createElement("td");
    sourceCell.textContent = en;
    targetCell.textContent = zh;
    opsCell.className = "ops";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "编辑";
    edit.addEventListener("click", () => beginEdit(tr, en, zh));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "删除";
    remove.addEventListener("click", async () => {
      delete custom[en];
      await persist();
      setMessage(`已删除「${en}」`);
    });

    opsCell.append(edit, remove);
    tr.append(sourceCell, targetCell, opsCell);
    rowsEl.appendChild(tr);
  }
}

function beginEdit(tr, en, zh) {
  const sourceCell = tr.children[0];
  const targetCell = tr.children[1];
  const opsCell = tr.children[2];
  sourceCell.replaceChildren();
  targetCell.replaceChildren();
  opsCell.replaceChildren();

  const source = document.createElement("input");
  source.type = "text";
  source.value = en;
  const target = document.createElement("input");
  target.type = "text";
  target.value = zh;
  sourceCell.appendChild(source);
  targetCell.appendChild(target);

  const save = document.createElement("button");
  save.type = "button";
  save.textContent = "保存";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = "取消";
  save.addEventListener("click", async () => {
    const nextEn = source.value.trim();
    const nextZh = target.value.trim();
    if (!nextEn || !nextZh) {
      setMessage("原文和译文都需要填写");
      return;
    }
    if (nextEn !== en) delete custom[en];
    custom[nextEn] = nextZh;
    await persist();
    setMessage(`已更新「${nextEn}」`);
  });
  cancel.addEventListener("click", render);
  opsCell.append(save, cancel);
  target.focus();
}

async function persist() {
  const clean = {};
  for (const [en, zh] of Object.entries(custom)) {
    if (typeof en !== "string" || typeof zh !== "string") continue;
    const source = en.trim();
    const target = zh.trim();
    if (!source || !target) continue;
    clean[source] = target;
  }
  custom = clean;
  await chrome.storage.local.set({ customTranslations: clean });
  render();
}

function readTranslationMap(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("JSON 需要是对象");
  }
  const source = payload.translations && typeof payload.translations === "object" ? payload.translations : payload;
  const map = {};
  if (Array.isArray(source)) {
    for (const item of source) {
      if (!item || typeof item !== "object") continue;
      const en = item.en || item.source || item.english;
      const zh = item.zh || item.target || item.chinese;
      if (typeof en === "string" && typeof zh === "string" && en.trim() && zh.trim()) map[en.trim()] = zh.trim();
    }
    return map;
  }
  for (const [en, zh] of Object.entries(source)) {
    if (typeof zh === "string" && en.trim() && zh.trim()) map[en.trim()] = zh.trim();
  }
  return map;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const en = sourceInput.value.trim();
  const zh = targetInput.value.trim();
  if (!en || !zh) return;
  custom[en] = zh;
  await persist();
  sourceInput.value = "";
  targetInput.value = "";
  setMessage(`已添加「${en}」`);
  sourceInput.focus();
});

filterInput.addEventListener("input", render);

document.querySelector("#export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ translations: custom }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "grok-dashboard-custom-translations.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
});

document.querySelector("#import").addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const incoming = readTranslationMap(parsed);
    const count = Object.keys(incoming).length;
    if (!count) {
      setMessage("文件里没有可用的译文。空字符串会被跳过。");
      return;
    }
    custom = { ...custom, ...incoming };
    await persist();
    setMessage(`已导入 ${count} 条，相同原文已覆盖。`);
  } catch (err) {
    setMessage("无法导入这个 JSON 文件");
    console.error(err);
  }
});

document.querySelector("#clear").addEventListener("click", async () => {
  custom = {};
  await persist();
  setMessage("已清空自定义译文，页面改回内置词典。");
});

async function refreshMtNote() {
  const granted = await chrome.permissions.contains({ origins: [MT_ORIGIN] });
  if (mtInput.checked && granted) {
    mtNote.textContent = "机器翻译已开启。未匹配的短文本会发往 Google 翻译。";
  } else if (mtInput.checked && !granted) {
    mtNote.textContent = "开关已打开，但还没有翻译接口权限。请再点一次开关以授权。";
  } else {
    mtNote.textContent = "当前关闭。未匹配的文本保持英文。";
  }
}

mtInput.addEventListener("change", async () => {
  if (mtInput.checked) {
    const granted = await chrome.permissions.request({ origins: [MT_ORIGIN] });
    if (!granted) {
      mtInput.checked = false;
      await chrome.storage.local.set({ machineTranslation: false });
      setMessage("没有获得翻译接口权限，机器翻译保持关闭。");
      await refreshMtNote();
      return;
    }
    await chrome.storage.local.set({ machineTranslation: true });
    setMessage("已开启机器翻译后备。");
  } else {
    await chrome.storage.local.set({ machineTranslation: false });
    await chrome.permissions.remove({ origins: [MT_ORIGIN] });
    setMessage("已关闭机器翻译，并移除翻译接口权限。");
  }
  await refreshMtNote();
});

load().catch((err) => {
  setMessage("无法读取已保存的译文");
  console.error(err);
});
