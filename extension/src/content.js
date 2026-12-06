/**
 * Translates grok.com/dashboard text while the route stays under /dashboard.
 * Other grok.com routes are left in English, and turning the extension off
 * restores the original strings captured before replacement.
 */
(function () {
  "use strict";

  if (!globalThis.GrokZh) return;

  if (globalThis.__GROK_ZH_BOOTED) {
    if (typeof globalThis.__grokZhOnRoute === "function") globalThis.__grokZhOnRoute(true);
    return;
  }
  globalThis.__GROK_ZH_BOOTED = true;

  const ATTRS = ["placeholder", "title", "aria-label"];
  const TEXT_SKIP = "script,style,noscript,textarea,code,pre,kbd,samp,.monaco-editor,.cm-editor,.cm-content";
  const ATTR_SKIP = "script,style,noscript,code,pre,.monaco-editor,.cm-editor";

  const steady = new WeakSet();
  const state = {
    enabled: true,
    collect: false,
    machineTranslation: false,
  };
  let lookup = GrokZh.createLookup({});
  let generation = 1;
  let observing = false;
  let applying = false;
  let dropped = false;
  let scheduled = false;
  let mode = "off";
  let lastHref = "";
  const pending = [];
  const recordBuf = new Map();
  const mtWait = new Map();
  let recordTimer = 0;
  let mtTimer = 0;

  const observer = new MutationObserver((records) => {
    if (currentHref() !== lastHref) {
      checkRoute(false);
      return;
    }
    if (!dashboardActive()) return;
    if (applying) {
      dropped = true;
      return;
    }
    for (const record of records) pending.push(record);
    if (scheduled) return;
    scheduled = true;
    setTimeout(flushMutations, 70);
  });

  function currentHref() {
    const published = document.documentElement && document.documentElement.dataset.grokZhHref;
    return published || location.href;
  }

  function isDashboard(href) {
    return GrokZh.isDashboardUrl(href || currentHref());
  }

  function dashboardActive() {
    return state.enabled && isDashboard();
  }

  function inEditable(el) {
    let current = el;
    const seen = new Set();
    while (current && !seen.has(current)) {
      seen.add(current);
      if (current.nodeType === 1) {
        const flag = current.getAttribute && current.getAttribute("contenteditable");
        if (flag != null && String(flag).toLowerCase() !== "false") return true;
      }
      if (current.parentElement) {
        current = current.parentElement;
        continue;
      }
      const root = current.getRootNode && current.getRootNode();
      if (root && root.host && root.host !== current) {
        current = root.host;
        continue;
      }
      break;
    }
    return false;
  }

  function skipText(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    if (parent.closest(TEXT_SKIP)) return true;
    if (inEditable(parent)) return true;
    return false;
  }

  function skipAttrs(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.closest(ATTR_SKIP)) return true;
    if (inEditable(el)) return true;
    return false;
  }

  function isMtCandidate(text) {
    if (!GrokZh.isCandidate(text)) return false;
    const normalized = GrokZh.normalize(text);
    if (normalized.length > 60) return false;
    if (normalized.split(/\s+/).length > 8) return false;
    if (/\d{4,}/.test(normalized)) return false;
    if (normalized.includes("@")) return false;
    return true;
  }

  function consider(text) {
    if (!state.collect) return;
    const key = GrokZh.normalize(text);
    if (!key || !GrokZh.isCandidate(key) || lookup(key)) return;
    recordBuf.set(key, (recordBuf.get(key) || 0) + 1);
    clearTimeout(recordTimer);
    recordTimer = setTimeout(flushRecords, 700);
  }

  function flushRecords() {
    if (recordBuf.size === 0) return;
    const items = [];
    for (const [text, count] of recordBuf.entries()) items.push({ text, count });
    recordBuf.clear();
    try {
      chrome.runtime.sendMessage({ type: "record-untranslated", items }, () => {
        void chrome.runtime.lastError;
      });
    } catch (err) {
      /* extension context may be reloading */
    }
  }

  function queueMt(text, ref) {
    if (!state.machineTranslation || !isMtCandidate(text)) return;
    const key = GrokZh.normalize(text);
    let slot = mtWait.get(key);
    if (!slot) {
      slot = { text: key, refs: [] };
      mtWait.set(key, slot);
    }
    slot.refs.push(ref);
    clearTimeout(mtTimer);
    mtTimer = setTimeout(flushMt, 450);
  }

  function flushMt() {
    if (!state.machineTranslation || mtWait.size === 0) return;
    const batch = [];
    for (const [key, slot] of mtWait.entries()) {
      batch.push([key, slot]);
      if (batch.length >= 20) break;
    }
    for (const [key] of batch) mtWait.delete(key);
    const texts = batch.map(([, slot]) => slot.text);
    let responsePromise;
    try {
      responsePromise = chrome.runtime.sendMessage({ type: "machine-translate", texts });
    } catch (err) {
      markMtMiss(batch);
      return;
    }
    Promise.resolve(responsePromise)
      .then((response) => {
        const map = response && response.translations ? response.translations : {};
        withApplying(() => applyMt(batch, map));
      })
      .catch(() => {
        withApplying(() => markMtMiss(batch));
      });
  }

  function markMtMiss(batch) {
    for (const [, slot] of batch) {
      for (const ref of slot.refs) {
        if (ref.kind === "text" && ref.node && ref.node.isConnected && ref.node.data === ref.source) {
          ref.node.__grokPendingMt = null;
          ref.node.__grokMiss = ref.node.data;
          ref.node.__grokApplied = null;
          ref.node.__grokGen = generation;
          steady.add(ref.node);
        }
      }
    }
  }

  function applyMt(batch, map) {
    for (const [, slot] of batch) {
      const translated = map[slot.text];
      for (const ref of slot.refs) {
        if (ref.kind === "text") {
          const node = ref.node;
          if (!node || !node.isConnected) continue;
          if (!translated) {
            node.__grokPendingMt = null;
            node.__grokMiss = node.data;
            node.__grokApplied = null;
            node.__grokGen = generation;
            steady.add(node);
            continue;
          }
          if (node.data !== ref.source) continue;
          node.__grokOrig = ref.source;
          node.__grokApplied = translated;
          node.__grokPendingMt = null;
          node.__grokMiss = null;
          node.__grokGen = generation;
          steady.add(node);
          if (node.data !== translated) node.data = translated;
        } else if (ref.kind === "attr" && ref.el && ref.el.isConnected) {
          if (!translated) continue;
          if (ref.el.getAttribute(ref.name) !== ref.source) continue;
          if (!ref.el.__grokAttr) ref.el.__grokAttr = {};
          ref.el.__grokAttr[ref.name] = { gen: generation, orig: ref.source, applied: translated };
          ref.el.setAttribute(ref.name, translated);
        }
      }
    }
  }

  function textSynced(node) {
    if (node.__grokGen !== generation) return false;
    if (node.__grokApplied != null && node.data === node.__grokApplied) return true;
    if (node.__grokPendingMt && node.data === node.__grokPendingMt) return true;
    if (node.__grokMiss != null && node.__grokApplied == null && node.data === node.__grokMiss) return true;
    return false;
  }

  function isInlinePart(node) {
    return node.tagName === "CODE" || node.tagName === "KBD" || node.tagName === "A";
  }

  function inlineOriginalText(el) {
    const parts = [];
    for (const node of el.childNodes) {
      if (node.nodeType === 3) parts.push(node.__grokOrig != null ? node.__grokOrig : node.data);
    }
    return parts.join("") || el.textContent || "";
  }

  function inlineMarker(el) {
    const original = inlineOriginalText(el);
    if (el.tagName === "CODE" || el.tagName === "KBD") return original;
    if (GrokZh.shouldLeave(original) || GrokZh.isBrand(original)) return original;
    return lookup(original) || original;
  }

  function directCodeSlots(el) {
    if (!el || el.nodeType !== 1) return null;
    if (el.closest("code, kbd, pre")) return null;
    const codes = [];
    const slots = [[]];
    for (const node of el.childNodes) {
      if (node.nodeType === 1) {
        if (!isInlinePart(node) || node.children.length) return null;
        codes.push(node);
        slots.push([]);
      } else if (node.nodeType === 3) {
        slots[slots.length - 1].push(node);
      } else if (node.nodeType !== 8) {
        return null;
      }
    }
    if (!codes.length) return null;
    return { codes, slots };
  }

  function slotOriginal(nodes) {
    return nodes.map((node) => (node.__grokOrig != null ? node.__grokOrig : node.data)).join("");
  }

  function writeSlot(nodes, value, parent, before) {
    if (!nodes.length) {
      if (!value) return;
      const created = document.createTextNode(value);
      created.__grokOrig = "";
      created.__grokApplied = value;
      created.__grokGen = generation;
      steady.add(created);
      parent.insertBefore(created, before);
      return;
    }
    if (nodes[0].__grokOrig == null) nodes[0].__grokOrig = nodes[0].data;
    nodes[0].__grokApplied = value;
    nodes[0].__grokMiss = null;
    nodes[0].__grokPendingMt = null;
    nodes[0].__grokGen = generation;
    steady.add(nodes[0]);
    if (nodes[0].data !== value) nodes[0].data = value;
    for (let index = 1; index < nodes.length; index += 1) {
      const extra = nodes[index];
      if (extra.__grokOrig == null) extra.__grokOrig = extra.data;
      extra.__grokApplied = "";
      extra.__grokMiss = null;
      extra.__grokPendingMt = null;
      extra.__grokGen = generation;
      steady.add(extra);
      if (extra.data !== "") extra.data = "";
    }
  }

  function translateCodeWrapped(el) {
    const grouped = directCodeSlots(el);
    if (!grouped || !state.enabled) return false;
    const { codes, slots } = grouped;
    let source = "";
    const markers = codes.map(inlineMarker);
    for (let index = 0; index < codes.length; index += 1) {
      source += slotOriginal(slots[index]);
      source += inlineOriginalText(codes[index]);
    }
    source += slotOriginal(slots[codes.length] || []);
    if (!source.trim()) return false;
    const translated = lookup(source);
    if (!translated) return false;
    let rest = translated;
    const pieces = [];
    for (const snippet of markers) {
      if (!snippet) return false;
      const at = rest.indexOf(snippet);
      if (at < 0) return false;
      pieces.push(rest.slice(0, at));
      rest = rest.slice(at + snippet.length);
    }
    pieces.push(rest);
    if (pieces.length !== slots.length) return false;
    for (let index = 0; index < codes.length; index += 1) {
      if (codes[index].tagName === "A") paintInline(codes[index], markers[index]);
    }
    for (let index = 0; index < slots.length; index += 1) {
      writeSlot(slots[index], pieces[index], el, codes[index] || null);
    }
    return true;
  }

  function paintInline(el, value) {
    const textNodes = [...el.childNodes].filter((node) => node.nodeType === 3);
    if (textNodes.length !== 1) return;
    if (textNodes[0].__grokOrig == null) textNodes[0].__grokOrig = textNodes[0].data;
    textNodes[0].__grokApplied = value;
    textNodes[0].__grokMiss = null;
    textNodes[0].__grokPendingMt = null;
    textNodes[0].__grokGen = generation;
    steady.add(textNodes[0]);
    if (textNodes[0].data !== value) textNodes[0].data = value;
  }

  function cellOriginalLabel(cell) {
    const parts = [];
    const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
    let current;
    while ((current = walker.nextNode())) {
      parts.push(current.__grokOrig != null ? current.__grokOrig : current.data);
    }
    return GrokZh.normalize(parts.join(" ")).toLowerCase();
  }

  function isLogoElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.tagName === "IMG" || el.tagName === "SVG") return true;
    if (el.children.length === 1 && (el.children[0].tagName === "IMG" || el.children[0].tagName === "SVG")) {
      return !GrokZh.normalize(el.textContent);
    }
    return false;
  }

  function isNameColumn(textNode) {
    const cell = textNode.parentElement && textNode.parentElement.closest("td");
    if (!cell) return false;
    const span = Number(cell.colSpan || cell.getAttribute("colspan") || 1);
    if (span > 1) return false;
    const row = cell.parentElement;
    if (!row) return false;
    const cells = [...row.children].filter((child) => child.tagName === "TD" || child.tagName === "TH");
    if (cells.length < 2) return false;
    const table = cell.closest("table");
    if (!table) return false;
    const headerRow = table.querySelector("thead tr");
    if (!headerRow) return false;
    const headers = [...headerRow.children].filter((child) => child.tagName === "TD" || child.tagName === "TH");
    if (headers.length < 2) return false;
    const index = cells.indexOf(cell);
    const header = headers[index];
    if (!header || header === cell || index < 0) return false;
    const label = cellOriginalLabel(header);
    return label === "name" || label === "名称";
  }

  function isTitleBesideLogo(textNode) {
    const el = textNode.parentElement;
    if (!el) return false;
    if (el.closest("p, code, pre, td, th, button, a, nav, aside, header, [role='navigation'], [role='menu'], [role='menubar'], [role='tablist'], [role='tab']")) {
      return false;
    }
    if (!el.closest("main, [role='main']")) return false;
    const raw = textNode.__grokOrig != null ? textNode.__grokOrig : textNode.data;
    const text = GrokZh.normalize(raw);
    if (!text || text.length > 48 || text.split(/\s+/).length > 5) return false;
    if (GrokZh.normalize(el.textContent).length > 48) return false;
    const row = el.closest("li, article, [role='listitem'], [role='row']");
    if (!row || row.closest("nav, aside, header, [role='navigation'], [role='menu']")) return false;
    if (!row.querySelector("img")) return false;
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.data || !node.data.trim()) return NodeFilter.FILTER_SKIP;
        if (node.parentElement && node.parentElement.closest("svg")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const first = walker.nextNode();
    return !!first && first.parentElement === el;
  }

  function isProtectedName(textNode) {
    const raw = textNode.__grokOrig != null ? textNode.__grokOrig : textNode.data;
    const text = GrokZh.normalize(raw);
    if (text && GrokZh.isBrand(text)) return true;
    if (text && lookup(text)) return false;
    return isNameColumn(textNode) || isTitleBesideLogo(textNode);
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3 || !node.isConnected) return;
    if (skipText(node)) return;
    if (isProtectedName(node)) {
      node.__grokMiss = node.data;
      node.__grokApplied = null;
      node.__grokPendingMt = null;
      node.__grokGen = generation;
      steady.add(node);
      return;
    }
    const current = node.data;
    if (!current || !current.trim()) return;
    if (textSynced(node)) return;

    const previous = node.__grokOrig;
    const source =
      previous != null && (current === node.__grokApplied || current === previous || current === node.__grokPendingMt)
        ? previous
        : current;

    if (!state.enabled) {
      if (previous != null && current !== previous) node.data = previous;
      return;
    }

    if (GrokZh.isSensitive(source) || GrokZh.shouldLeave(source)) {
      node.__grokMiss = current;
      node.__grokApplied = null;
      node.__grokPendingMt = null;
      node.__grokGen = generation;
      steady.add(node);
      return;
    }

    const translated = lookup(source);
    if (translated) {
      node.__grokOrig = source;
      node.__grokApplied = translated;
      node.__grokMiss = null;
      node.__grokPendingMt = null;
      node.__grokGen = generation;
      steady.add(node);
      if (current !== translated) node.data = translated;
      return;
    }

    consider(source);
    if (state.machineTranslation && isMtCandidate(source)) {
      node.__grokOrig = source;
      node.__grokPendingMt = current;
      node.__grokApplied = null;
      node.__grokMiss = null;
      node.__grokGen = generation;
      queueMt(source, { kind: "text", node, source: current });
      return;
    }

    node.__grokMiss = current;
    node.__grokApplied = null;
    node.__grokPendingMt = null;
    node.__grokGen = generation;
    steady.add(node);
  }

  function translateAttrs(el) {
    if (skipAttrs(el)) return;
    if (!el.__grokAttr) el.__grokAttr = {};
    for (const name of ATTRS) {
      const current = el.getAttribute(name);
      if (current == null || !String(current).trim()) continue;
      const rec = el.__grokAttr[name];
      if (rec && rec.gen === generation) {
        if (rec.applied != null && current === rec.applied) continue;
        if (rec.pending && current === rec.pending) continue;
        if (rec.miss != null && rec.applied == null && current === rec.miss) continue;
      }
      const source = rec && (current === rec.applied || current === rec.orig || current === rec.pending) ? rec.orig : current;
      if (GrokZh.isSensitive(source) || GrokZh.shouldLeave(source)) {
        el.__grokAttr[name] = { gen: generation, miss: current, orig: source };
        continue;
      }
      const translated = lookup(source);
      if (translated) {
        el.__grokAttr[name] = { gen: generation, orig: source, applied: translated };
        if (current !== translated) el.setAttribute(name, translated);
        continue;
      }
      consider(source);
      if (state.machineTranslation && isMtCandidate(source)) {
        el.__grokAttr[name] = { gen: generation, orig: source, pending: current };
        queueMt(source, { kind: "attr", el, name, source: current });
        continue;
      }
      el.__grokAttr[name] = { gen: generation, miss: current, orig: source };
    }
  }

  function isArrowText(value) {
    return /^[\s↗→]+$/.test(String(value || ""));
  }

  function translateDecoratedLink(el) {
    if (!state.enabled || !el || el.tagName !== "A") return false;
    const labelNodes = [];
    let sawIcon = false;
    const visit = (node) => {
      if (node.nodeType === 3) {
        const value = node.__grokOrig != null ? node.__grokOrig : node.data;
        if (!GrokZh.normalize(value) || isArrowText(value)) return;
        labelNodes.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.tagName === "SVG") {
        sawIcon = true;
        return;
      }
      if (node.tagName === "SPAN" || node.tagName === "I") {
        if (node.querySelector("svg")) sawIcon = true;
        for (const child of node.childNodes) visit(child);
      }
    };
    for (const child of el.childNodes) visit(child);
    if (!labelNodes.length || !sawIcon) return false;
    const source = labelNodes.map((node) => (node.__grokOrig != null ? node.__grokOrig : node.data)).join("");
    const translated = lookup(source) || lookup(String(source).replace(/[\s↗→]+$/, ""));
    if (!translated) return false;
    if (labelNodes[0].__grokOrig == null) labelNodes[0].__grokOrig = labelNodes[0].data;
    labelNodes[0].__grokApplied = translated;
    labelNodes[0].__grokMiss = null;
    labelNodes[0].__grokPendingMt = null;
    labelNodes[0].__grokGen = generation;
    steady.add(labelNodes[0]);
    if (labelNodes[0].data !== translated) labelNodes[0].data = translated;
    for (let index = 1; index < labelNodes.length; index += 1) {
      const extra = labelNodes[index];
      if (extra.__grokOrig == null) extra.__grokOrig = extra.data;
      extra.__grokApplied = "";
      extra.__grokGen = generation;
      steady.add(extra);
      if (extra.data !== "") extra.data = "";
    }
    return true;
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      translateDecoratedLink(root);
      translateCodeWrapped(root);
      translateAttrs(root);
      if (root.shadowRoot) scan(root.shadowRoot);
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let current;
    while ((current = walker.nextNode())) {
      if (current.nodeType === 3) translateTextNode(current);
      else {
        translateDecoratedLink(current);
        translateCodeWrapped(current);
        translateAttrs(current);
        if (current.shadowRoot) scan(current.shadowRoot);
      }
    }
  }

  function restoreNode(node) {
    if (node.nodeType === 3) {
      if (node.__grokOrig != null && node.data !== node.__grokOrig) node.data = node.__grokOrig;
      node.__grokOrig = undefined;
      node.__grokApplied = undefined;
      node.__grokMiss = undefined;
      node.__grokPendingMt = undefined;
      node.__grokGen = 0;
      steady.delete(node);
      return;
    }
    if (node.nodeType !== 1 || !node.__grokAttr) return;
    for (const [name, rec] of Object.entries(node.__grokAttr)) {
      if (rec && rec.orig != null && node.getAttribute(name) !== rec.orig) node.setAttribute(name, rec.orig);
    }
    node.__grokAttr = undefined;
  }

  function restoreAll(root) {
    if (!root) return;
    if (root.nodeType === 3 || root.nodeType === 1) restoreNode(root);
    if (root.nodeType === 1 && root.shadowRoot) restoreAll(root.shadowRoot);
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);
    for (const node of nodes) {
      if (node.shadowRoot) restoreAll(node.shadowRoot);
      restoreNode(node);
    }
  }

  function withApplying(fn) {
    applying = true;
    try {
      fn();
    } finally {
      applying = false;
    }
  }

  function ensureObserver() {
    if (observing || !document.documentElement) return;
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
    observing = true;
  }

  function flushMutations() {
    scheduled = false;
    const records = pending.splice(0, pending.length);
    if (!dashboardActive()) return;
    withApplying(() => {
      if (records.length > 300) {
        if (document.body) scan(document.body);
        return;
      }
      const roots = new Set();
      for (const record of records) {
        if (record.type === "childList") record.addedNodes.forEach((node) => roots.add(node));
        else if (record.target) roots.add(record.target);
      }
      roots.forEach((node) => {
        if (node.nodeType === 3) translateTextNode(node);
        else if (node.nodeType === 1 || node.nodeType === 11) scan(node);
      });
    });
    if (dropped) {
      dropped = false;
      checkRoute(true);
    }
  }

  function checkRoute(force) {
    const href = currentHref();
    const hrefChanged = href !== lastHref;
    lastHref = href;
    const shouldRun = dashboardActive();
    if (document.documentElement) {
      document.documentElement.dataset.grokZhMode = shouldRun ? "on" : "off";
      document.documentElement.dataset.grokZhPath = href;
    }
    if (shouldRun) {
      ensureObserver();
      if (force || hrefChanged || mode !== "on") {
        if (document.body) withApplying(() => scan(document.body));
      }
      mode = "on";
      return;
    }
    if (mode !== "off") {
      if (document.body) withApplying(() => restoreAll(document.body));
      mode = "off";
    }
    if (observing) {
      observer.disconnect();
      observing = false;
    }
  }

  globalThis.__grokZhOnRoute = checkRoute;

  function onStorageChanged(changes, area) {
    if (area !== "local") return;
    let relevant = false;
    if (Object.prototype.hasOwnProperty.call(changes, "enabled")) {
      state.enabled = changes.enabled.newValue !== false;
      relevant = true;
    }
    if (Object.prototype.hasOwnProperty.call(changes, "collectUntranslated")) {
      state.collect = changes.collectUntranslated.newValue === true;
      relevant = true;
    }
    if (Object.prototype.hasOwnProperty.call(changes, "machineTranslation")) {
      state.machineTranslation = changes.machineTranslation.newValue === true;
      relevant = true;
    }
    if (Object.prototype.hasOwnProperty.call(changes, "customTranslations")) {
      lookup = GrokZh.createLookup(changes.customTranslations.newValue || {});
      relevant = true;
    }
    if (!relevant) return;
    generation += 1;
    checkRoute(true);
  }

  async function boot() {
    const data = await chrome.storage.local.get({
      enabled: true,
      collectUntranslated: false,
      machineTranslation: false,
      customTranslations: {},
    });
    state.enabled = data.enabled !== false;
    state.collect = data.collectUntranslated === true;
    state.machineTranslation = data.machineTranslation === true;
    lookup = GrokZh.createLookup(data.customTranslations || {});
    chrome.storage.onChanged.addListener(onStorageChanged);
    document.addEventListener("grok-zh-navigate", () => checkRoute(false));
    window.addEventListener("message", (event) => {
      const payload = event.data;
      if (!payload || payload.source !== "grok-dashboard-zh" || payload.type !== "navigation") return;
      checkRoute(false);
    });
    window.addEventListener("popstate", () => checkRoute(false));
    setInterval(() => checkRoute(false), 400);
    if (document.body) checkRoute(true);
    else document.addEventListener("DOMContentLoaded", () => checkRoute(true), { once: true });
    document.documentElement.dataset.grokZhReady = "1";
  }

  boot().catch((err) => console.error("[grok-zh]", err));
})();
