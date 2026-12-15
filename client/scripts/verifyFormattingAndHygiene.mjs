import fs from 'node:fs';
import path from 'node:path';

const CLIENT_ROOT = process.cwd();
const SRC_DIR = path.join(CLIENT_ROOT, 'src');
const MAX_LINES = 400;

const collectFiles = (dir, exts) => {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
};

const errors = [];
let sourceFiles = [];

if (!fs.existsSync(SRC_DIR) || !fs.statSync(SRC_DIR).isDirectory()) {
  errors.push(`Source directory not found: ${SRC_DIR}`);
} else {
  sourceFiles = collectFiles(SRC_DIR, ['.js', '.jsx', '.css']);
}

for (const filePath of sourceFiles) {
  const rel = path.relative(CLIENT_ROOT, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  if (lines.length >= MAX_LINES) {
    errors.push(`${rel}: exceeds ${MAX_LINES}-line limit (${lines.length} lines)`);
  }

  if (/^\t/m.test(content)) {
    errors.push(`${rel}: contains tab indentation (use 2 spaces per .editorconfig)`);
  }

  // Note: regex pattern checks below are lightweight hygiene heuristics, not complete security coverage.
  if (/\bdangerouslySetInnerHTML\b|\beval\(|\binnerHTML\b/.test(content)) {
    errors.push(`${rel}: disallowed unsafe DOM/script pattern found`);
  }

  if (/(?:sk_live|pk_live|mongodb\+srv:\/\/|ghp_|AIzaSy)/.test(content)) {
    errors.push(`${rel}: potential secret/token pattern detected`);
  }

  const normalizedRel = rel.split(path.sep).join('/');
  const isAdminAwareModule =
    normalizedRel.startsWith('src/features/admin/') ||
    normalizedRel.startsWith('src/pages/admin/') ||
    normalizedRel === 'src/App.jsx' ||
    normalizedRel === 'src/services/adminAuthService.js';

  if (
    !isAdminAwareModule &&
    /AdminLogin|AdminDashboard|\/admin\/|roleManagement|adminCMS/.test(content)
  ) {
    errors.push(`${rel}: admin feature reference disallowed in visitor-facing scope`);
  }

  const blankMatches = content.match(/<a[^>]*target="_blank"[^>]*>/g) || [];
  for (const tag of blankMatches) {
    const relMatch = tag.match(/\brel="([^"]*)"/);
    const relTokens = relMatch ? relMatch[1].split(/\s+/).filter(Boolean) : [];
    if (!relTokens.includes('noopener') || !relTokens.includes('noreferrer')) {
      errors.push(`${rel}: target="_blank" link must include both noopener and noreferrer in rel`);
    }
  }

  if (normalizedRel.startsWith('src/data/')) {
    if (
      /googleusercontent/i.test(content) ||
      /https?:\/\/[^\s'"]+\.(?:jpe?g|png|webp|gif|avif|svg)(?:[?#][^\s'"]*)?/i.test(content)
    ) {
      errors.push(
        `${normalizedRel}: outside image URL or googleusercontent link disallowed in data files (store WebP in client/public/images/)`,
      );
    }
  }
}

const homePagePath = path.join(SRC_DIR, 'pages', 'HomePage.jsx');
if (!fs.existsSync(homePagePath)) {
  errors.push('src/pages/HomePage.jsx: missing expected HomePage.jsx for Brochure exclusion check');
} else {
  const homePageContent = fs.readFileSync(homePagePath, 'utf8');
  if (/BrochureModal|BrochureSection/.test(homePageContent)) {
    errors.push('src/pages/HomePage.jsx: Brochure must appear only on About Us, not Home');
  }
}

if (errors.length > 0) {
  console.error('Formatting & Hygiene checks FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}

console.log(
  `Formatting & Hygiene checks PASSED across ${sourceFiles.length} source files (all < ${MAX_LINES} lines).`,
);
