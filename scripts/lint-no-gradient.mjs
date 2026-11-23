import fs from "fs";
import path from "path";

const FORBIDDEN = [
  "gradient",
  "background-clip",
  "iridescence",
  "chromaticAberration",
  "hue",
];

const SCAN_DIRS = ["app", "components", "data"];
let violations = 0;

function scanFile(filePath) {
  // Allow the lint script itself or package configs
  if (filePath.includes("lint-no-gradient")) return;

  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split("\n");

  lines.forEach((line, idx) => {
    // If chromaticAberration is explicitly set to 0, that's allowed (disabling aberration)
    const normalized = line.toLowerCase();
    for (const term of FORBIDDEN) {
      if (term === "chromaticaberration" && line.includes("chromaticAberration={0}")) {
        continue;
      }
      if (normalized.includes(term.toLowerCase())) {
        console.error(`❌ VIOLATION in ${filePath}:${idx + 1} -> Contains "${term}":`);
        console.error(`   ${line.trim()}`);
        violations++;
      }
    }
  });
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules" && entry.name !== ".next") {
        walkDir(fullPath);
      }
    } else if (/\.(tsx|ts|js|jsx|css)$/.test(entry.name)) {
      scanFile(fullPath);
    }
  }
}

console.log("🔍 Running Zero-Gradient & Zero-Rainbow Strict Lint Check...");
SCAN_DIRS.forEach(walkDir);

if (violations > 0) {
  console.error(`\n❌ Failed! Found ${violations} forbidden gradient/rainbow terms.`);
  process.exit(1);
} else {
  console.log("✅ PASSED: Zero gradients, zero background-clips, zero chromatic aberrations found!");
  process.exit(0);
}
