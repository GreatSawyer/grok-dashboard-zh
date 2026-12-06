import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadDictionary } from "./load-dictionary.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)));

function add(list, raw) {
  const text = String(raw || "").replace(/\s+/g, " ").trim();
  if (!text || text.length < 2) return;
  if (/^(weekday headers|link|untranslated|Model names|date picker|location like|dates like)/i.test(text)) return;
  list.push(text);
}

function isLabel(bit) {
  if (!bit || bit.length > 48) return false;
  const words = bit.split(/\s+/).filter((word) => !/^\([^)]+\)$/.test(word));
  if (!words.length || words.length > 4) return false;
  return words.every((word) => /^[A-Z0-9(]/.test(word));
}

function splitOptionList(part) {
  if (/[$]|[.?!]|\/ /.test(part)) return null;
  const bits = [];
  let buf = "";
  let depth = 0;
  for (const ch of part) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      bits.push(buf.trim());
      buf = "";
    } else buf += ch;
  }
  if (buf.trim()) bits.push(buf.trim());
  if (bits.length < 2) return null;
  const ok = bits.every(
    (bit) =>
      /^[a-z]{2}-(?:[a-z]+-)+\d+$/.test(bit) ||
      (/^[A-Z]/.test(bit) && bit.split(/\s+/).length <= 3 && bit.length <= 40)
  );
  return ok ? bits : null;
}

function splitCommaLabels(part) {
  if (/[$]|[.?!]/.test(part)) return null;
  const bits = [];
  let buf = "";
  let depth = 0;
  for (const ch of part) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      bits.push(buf.trim());
      buf = "";
    } else buf += ch;
  }
  if (buf.trim()) bits.push(buf.trim());
  if (bits.length < 2 || !bits.every(isLabel)) return null;
  return bits;
}

export function extractUiStrings(markdown) {
  const strings = [];
  for (const line of markdown.split("\n")) {
    let text = line.trim();
    if (!text || text.startsWith("#")) continue;
    if (text.startsWith("- ")) {
      if (/URL|translate that|invoices URL|collections/i.test(text)) continue;
      add(strings, text.slice(2));
      continue;
    }
    if (/^(Skill names|voice names|\(voice|-\s+Overview URL|-\s+Billing invoices|Notes\b|Dynamic:)/i.test(text)) {
      const quoted = [...text.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
      if (text.startsWith("Dynamic:")) quoted.forEach((item) => add(strings, item));
      continue;
    }
    text = text.replace(
      /^(Sidebar \(every page\)|Account menu|Tiles|Dialog|Footer|Descriptions):\s*/i,
      ""
    );
    const segments = text.split("|");
    for (let part of segments) {
      part = part.trim();
      if (!part) continue;
      if (/^\(.*\)$/.test(part) || /untranslated|same options|Page N of|Tier \d+\.\./i.test(part)) continue;
      part = part.replace(/\s*\((?:weekday headers|link|location like[^)]*|dates like[^)]*)\)\s*/gi, "").trim();
      const button = part.match(/"([^"]+)"/);
      if (button && /button/i.test(part)) {
        add(strings, button[1]);
        continue;
      }
      part = part.replace(
        /^(Footer|Create menu|Cluster options|Theme options|Speed options|Language options|Group by options|See details dialog|Status Chimes dialog|Cookie preferences dialog|Change password dialog|Set monthly limit dialog|Auto top-up dialog|Session rows|Skills tab \([^)]+\)):\s*/i,
        ""
      );
      if (/^[A-Za-z][\w']{0,16}\.$/.test(part)) part = part.slice(0, -1);
      if (part.includes(";")) {
        for (const item of part.split(";")) add(strings, item.replace(/\.$/, ""));
        continue;
      }
      const display = part.match(/^Displaying\s+[\d\s/]+$/i);
      if (display) {
        for (const count of part.match(/\d+/g) || []) add(strings, `Displaying ${count}`);
        continue;
      }
      if (/^Page N of /i.test(part) || /^Tier \d+\.\.Tier /i.test(part)) continue;
      if (/^0\.75x 1x /.test(part)) {
        for (const speed of part.split(/\s+/)) add(strings, speed);
        continue;
      }
      if (part.includes(",") && part.includes(" / ")) {
        const bits = part.split(",").map((bit) => bit.trim()).filter(Boolean);
        if (bits.length > 1 && bits.every((bit) => bit.includes(" / "))) {
          bits.forEach((bit) => add(strings, bit));
          continue;
        }
      }
      const labels = splitCommaLabels(part) || splitOptionList(part);
      if (labels) {
        labels.forEach((label) => add(strings, label));
        continue;
      }
      if (part.includes(" / ") && /\.\s*$/.test(part)) {
        for (const bit of part.split(" / ")) add(strings, bit);
        continue;
      }
      add(strings, part);
    }
  }
  return [...new Set(strings)];
}

export function uncoveredStrings(markdown, dictionary = loadDictionary()) {
  const lookup = dictionary.createLookup({});
  const missing = [];
  for (const text of extractUiStrings(markdown)) {
    if (!/[A-Za-z]/.test(text)) continue;
    if (dictionary.shouldLeave(text)) continue;
    if (!lookup(text)) missing.push(text);
  }
  return missing;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
if (isMain) {
  const pass1 = fs.readFileSync(path.join(root, "dashboard-strings-pass1.md"), "utf8");
  const pass2 = fs.readFileSync(path.join(root, "dashboard-strings-pass2.md"), "utf8");
  for (const [name, body] of [["pass1", pass1], ["pass2", pass2]]) {
    const missing = uncoveredStrings(body);
    console.log(`${name} missing ${missing.length}`);
    for (const item of missing) console.log("MISS", JSON.stringify(item));
  }
}
