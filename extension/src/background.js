/**
 * Service worker: persist untranslated strings and optional machine translation.
 * Machine translation is off unless the user opts in on the options page.
 */

const MT_ORIGIN = "https://translate.googleapis.com/*";
const MAX_UNTRANSLATED = 2000;
const MAX_CACHE = 400;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== "object") return;
  if (sender.id !== chrome.runtime.id) return;

  if (message.type === "record-untranslated") {
    recordUntranslated(message.items)
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (message.type === "machine-translate") {
    machineTranslate(message.texts)
      .then((translations) => sendResponse({ translations }))
      .catch(() => sendResponse({ translations: {} }));
    return true;
  }
});

async function recordUntranslated(items) {
  if (!Array.isArray(items) || items.length === 0) return;
  const stored = await chrome.storage.local.get({
    collectUntranslated: false,
    untranslated: {},
  });
  if (!stored.collectUntranslated) return;

  const bucket = stored.untranslated && typeof stored.untranslated === "object" ? stored.untranslated : {};
  let changed = false;

  for (const item of items) {
    const text = item && typeof item.text === "string" ? item.text.trim() : "";
    if (!text || text.length > 180) continue;
    const add = Math.min(20, Math.max(1, Number(item.count) || 1));
    if (Object.prototype.hasOwnProperty.call(bucket, text)) {
      bucket[text] = Math.min(100000, Number(bucket[text] || 0) + add);
      changed = true;
    } else if (Object.keys(bucket).length < MAX_UNTRANSLATED) {
      bucket[text] = add;
      changed = true;
    }
  }

  if (changed) await chrome.storage.local.set({ untranslated: bucket });
}

async function machineTranslate(texts) {
  const stored = await chrome.storage.local.get({
    machineTranslation: false,
    mtCache: {},
  });
  if (!stored.machineTranslation) return {};
  if (!(await chrome.permissions.contains({ origins: [MT_ORIGIN] }))) return {};

  const cache = stored.mtCache && typeof stored.mtCache === "object" ? stored.mtCache : {};
  const translations = {};
  const pending = [];

  for (const raw of Array.isArray(texts) ? texts : []) {
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text || text.length > 80) continue;
    if (Object.prototype.hasOwnProperty.call(cache, text)) {
      translations[text] = cache[text];
    } else if (!pending.includes(text)) {
      pending.push(text);
    }
  }

  for (const text of pending.slice(0, 20)) {
    const translated = await translateOne(text);
    if (translated && translated !== text) {
      translations[text] = translated;
      cache[text] = translated;
    }
  }

  const keys = Object.keys(cache);
  if (keys.length > MAX_CACHE) {
    for (const key of keys.slice(0, keys.length - MAX_CACHE)) delete cache[key];
  }
  if (pending.length) await chrome.storage.local.set({ mtCache: cache });
  return translations;
}

async function translateOne(text) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=" +
    encodeURIComponent(text);
  const response = await fetch(url);
  if (!response.ok) return null;
  const data = await response.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
  const parts = data[0].map((chunk) => (Array.isArray(chunk) ? chunk[0] : "")).filter(Boolean);
  const joined = parts.join("").trim();
  return joined || null;
}
