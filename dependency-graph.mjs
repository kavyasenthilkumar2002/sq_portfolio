import fs from "fs";
import path from "path";

const root = process.cwd();
const exts = ["", ".jsx", ".js", ".css"];

function resolveFile(fromFile, spec) {
  if (!spec.startsWith(".")) return { ok: true, external: spec };
  const base = path.dirname(fromFile);
  for (const ext of exts) {
    const candidate = path.normalize(path.join(base, spec + ext));
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return { ok: true, path: candidate };
    }
  }
  return { ok: false, spec, from: fromFile };
}

function getRelativeImports(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const imports = [];
  const patterns = [
    /from\s+['"](\.[^'"]+)['"]/g,
    /import\s+['"](\.[^'"]+)['"]/g,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(content)) !== null) {
      imports.push(m[1]);
    }
  }
  return imports;
}

const graph = [];
const queue = [];
const visited = new Set();
let firstFailure = null;

// Start from index.html
const indexPath = path.join(root, "index.html");
const indexHtml = fs.readFileSync(indexPath, "utf8");
const scriptMatch = indexHtml.match(/src=["']([^"']+)["']/);
const entrySpec = scriptMatch?.[1] ?? "/src/main.jsx";
const entryPath = path.normalize(
  path.join(root, entrySpec.replace(/^\//, "").replace(/^\.\//, ""))
);

graph.push({ level: 0, from: "index.html", import: entrySpec, to: path.relative(root, entryPath), status: fs.existsSync(entryPath) ? "OK" : "FAIL" });

if (!fs.existsSync(entryPath)) {
  firstFailure = { from: "index.html", line: 29, import: entrySpec, missing: path.relative(root, entryPath) };
} else {
  queue.push({ file: entryPath, depth: 1, parent: "index.html" });
  visited.add(path.relative(root, entryPath));
}

while (queue.length) {
  const { file, depth, parent } = queue.shift();
  const rel = path.relative(root, file);
  const specs = getRelativeImports(file);

  for (const spec of specs) {
    const result = resolveFile(file, spec);
    const edge = {
      level: depth,
      from: rel,
      import: spec,
      to: result.ok ? path.relative(root, result.path) : null,
      status: result.ok ? "OK" : "FAIL",
    };
    graph.push(edge);

    if (!result.ok && !firstFailure) {
      firstFailure = { from: rel, import: spec, missing: spec };
    }

    if (result.ok && result.path && !visited.has(path.relative(root, result.path))) {
      const ext = path.extname(result.path);
      if ([".jsx", ".js", ".css"].includes(ext)) {
        visited.add(path.relative(root, result.path));
        queue.push({ file: result.path, depth: depth + 1, parent: rel });
      }
    }
  }
}

console.log(JSON.stringify({ firstFailure, totalEdges: graph.length, unresolved: graph.filter((e) => e.status === "FAIL"), graph }, null, 2));
