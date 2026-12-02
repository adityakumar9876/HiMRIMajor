import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const viteConfig = readFileSync(new URL('../client/vite.config.js', import.meta.url), 'utf8');
const entry = readFileSync(new URL('../index.js', import.meta.url), 'utf8');
const expressApp = readFileSync(new URL('../server/index.js', import.meta.url), 'utf8');

test('Vercel uses the Express framework and builds the Vite frontend into public', () => {
  assert.equal(vercel.framework, 'express');
  assert.equal(vercel.buildCommand, 'npm run build');
  assert.equal(Object.hasOwn(vercel, 'outputDirectory'), false);
  assert.match(pkg.scripts.prebuild, /generate-session-secret/);
  assert.match(pkg.scripts.build, /vite build/);
  assert.match(viteConfig, /\.\.\/public/);
});

test('Vercel detects a root Express default export', () => {
  assert.ok(existsSync(new URL('../index.js', import.meta.url)));
  assert.match(entry, /export \{ default \} from '\.\/server\/index\.js'/);
  assert.match(expressApp, /export default app/);
  assert.doesNotMatch(expressApp, /app\.listen\(/);
});
