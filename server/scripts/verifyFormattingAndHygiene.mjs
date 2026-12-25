import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SRC_DIR = path.resolve(__dirname, '../src');
const ENV_CONFIG_PATH = path.resolve(SRC_DIR, 'config/env.js');

const MAX_LINES = 400;
const TARGET_EXTENSIONS = new Set(['.js']);

function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(collectFiles(fullPath));
    } else if (TARGET_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

function runHygieneCheck() {
  const files = collectFiles(SRC_DIR);
  const violations = [];

  for (const filePath of files) {
    const relPath = path.relative(path.resolve(__dirname, '..'), filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/);

    if (lines.length >= MAX_LINES) {
      violations.push(
        `${relPath}: File must be strictly under ${MAX_LINES} lines (${lines.length} lines).`,
      );
    }
    if (lines.some((line) => line.includes('\t'))) {
      violations.push(`${relPath}: Contains raw tab indentation; use spaces.`);
    }
    if (filePath !== ENV_CONFIG_PATH && /\bprocess\.env\b/.test(content)) {
      violations.push(
        `${relPath}: Direct process.env read outside src/config/env.js; read from parseEnvConfig().`,
      );
    }
  }

  if (violations.length > 0) {
    console.error('Server Hygiene Violations Found:\n' + violations.join('\n'));
    process.exit(1);
  }

  console.log(
    `Server Hygiene checks PASSED across ${files.length} source files (all < ${MAX_LINES} lines, env isolated).`,
  );
}

runHygieneCheck();
