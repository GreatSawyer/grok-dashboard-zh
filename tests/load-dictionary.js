import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "../extension/src/dictionary.js");

export function loadDictionary() {
  const code = fs.readFileSync(file, "utf8");
  const context = vm.createContext({ console, URL });
  vm.runInContext(code, context, { filename: file });
  if (!context.GrokZh) throw new Error("dictionary did not initialize");
  return context.GrokZh;
}
