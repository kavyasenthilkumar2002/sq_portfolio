import fs from "fs";
import path from "path";

const root = path.resolve(".");
const srcRoot = path.join(root, "src");
const issues = [];
const graph = [];

function findSourceFiles(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...findSourceFiles(p));
    else if (/\.(jsx|js|tsx|ts)$/.test(ent.name)) out.push(p);
  }
  return out;
}

function lineOf(content, index) {
  return content.slice(0, index).split("\n").length;
}

function resolveRelative(fromFile, spec) {
  const base = path.dirname(fromFile);
  const candidates = [
    spec,
    `${spec}.jsx`,
    `${spec}.js`,
    `${spec}.tsx`,
    `${spec}.ts`,
    `${spec}.css`,
    path.join(spec, "index.jsx"),
    path.join(spec, "index.js"),
  ];
  for (const c of candidates) {
    const full = path.normalize(path.join(base, c));
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return { ok: true, full };
    }
  }
  return { ok: false };
}

const files = [...findSourceFiles(srcRoot), path.join(root, "index.html")];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const relFile = path.relative(root, file);

  const patterns = [
    /import\s+[^'"\n;]+?\s+from\s+['"]([^'"]+)['"]/g,
    /import\s+['"]([^'"]+)['"]/g,
    /src=['"]([^'"]+)['"]/g,
  ];

  for (const re of patterns) {
    let m;
    while ((m = re.exec(content)) !== null) {
      const spec = m[1];
      const line = lineOf(content, m.index);
      if (spec.startsWith("http")) continue;

      if (relFile === "index.html" && spec.startsWith("/")) {
        const target = path.join(root, spec.slice(1));
        const ok = fs.existsSync(target);
        graph.push({ from: relFile, line, spec, to: path.relative(root, target), ok });
        if (!ok) {
          issues.push({
            file: relFile,
            line,
            spec,
            error: "MISSING_ENTRY",
            message: `Cannot resolve ${spec} -> ${path.relative(root, target)}`,
          });
        }
        continue;
      }

      if (!spec.startsWith(".")) {
        graph.push({ from: relFile, line, spec, type: "npm", ok: true });
        continue;
      }

      const res = resolveRelative(file, spec);
      graph.push({
        from: relFile,
        line,
        spec,
        to: res.ok ? path.relative(root, res.full) : null,
        ok: res.ok,
      });
      if (!res.ok) {
        issues.push({
          file: relFile,
          line,
          spec,
          error: "MISSING_IMPORT",
          message: `Cannot resolve relative import '${spec}' from ${relFile}`,
        });
      }
    }
  }
}

console.log(JSON.stringify({ issues, entry: { main: fs.existsSync(path.join(root, "src/main.jsx")) }, graphCount: graph.length }, null, 2));
