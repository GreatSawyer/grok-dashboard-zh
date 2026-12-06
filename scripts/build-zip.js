import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const release = path.join(root, "release");
const zipPath = path.join(release, "grok-dashboard-zh.zip");
fs.mkdirSync(release, { recursive: true });
if (fs.existsSync(zipPath)) fs.rmSync(zipPath);
execFileSync("zip", ["-r", zipPath, ".", "-x", "*.DS_Store"], {
  cwd: path.join(root, "extension"),
  stdio: "inherit",
});
const size = fs.statSync(zipPath).size;
console.log(`wrote ${zipPath} (${size} bytes)`);
