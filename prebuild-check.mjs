import fs from "fs";
import path from "path";

const root = process.cwd();
const nodeVersion = process.versions.node;
const [major, minor, patch] = nodeVersion.split(".").map(Number);
const nodeOk =
  (major === 20 && minor >= 19) ||
  (major === 22 && minor >= 12) ||
  major > 22;

if (!nodeOk) {
  console.error(
    `PREBUILD FAILED — Node ${nodeVersion} is too old for Vite 8 (need 20.19+, 22.12+, or newer).`
  );
  console.error("Set NODE_VERSION=22 in Netlify or use .nvmrc with 22.");
  process.exit(1);
}
const required = [
  "index.html",
  "src/main.jsx",
  "src/App.jsx",
  "src/index.css",
  "vite.config.js",
  "package.json",
];

const missing = required.filter((f) => !fs.existsSync(path.join(root, f)));

if (missing.length) {
  console.error("PREBUILD FAILED — missing files required for Vite:");
  missing.forEach((f) => console.error(`  - ${f}`));
  process.exit(1);
}

console.log("PREBUILD OK — all entry files present");
