import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const BASE_CSS_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/styles/base.css',
);

test('Dark mode input rules exclude checkboxes/radios so checked ticks remain high-contrast', () => {
  const css = fs.readFileSync(BASE_CSS_PATH, 'utf8');
  assert.match(css, /html\.dark\s+input:not\(\[type='checkbox'\]\):not\(\[type='radio'\]\)/);
  assert.match(css, /html\.dark\s+input\[type='checkbox'\]:checked/);
  assert.doesNotMatch(css, /html\.dark\s+input\s*,/);
});
