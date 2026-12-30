#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const repoRoot = path.resolve(import.meta.dirname, '..');
const indexPath = path.join(repoRoot, 'index.html');

console.log('Verifying built index.html and static assets...');

assert.ok(fs.existsSync(indexPath), 'index.html is missing');
const html = fs.readFileSync(indexPath, 'utf8');
assert.ok(html.length > 0, 'index.html is empty');

// 1. HTML structure and required DOM elements
assert.match(html, /<!DOCTYPE html>/i, 'index.html is missing <!DOCTYPE html>');
assert.match(html, /<title>.*Cape Fishing.*<\/title>/is, 'index.html is missing Cape Fishing <title>');
assert.match(html, /<\/html>/i, 'index.html is missing closing </html>');

const requiredIds = [
  'game-canvas',
  'start-screen',
  'btn-start',
  'hud-money',
  'btn-menu',
  'hud-menu',
  'btn-market',
  'btn-shop',
  'btn-zone',
  'btn-rig',
  'btn-library',
  'cast-meter',
  'fight-panel',
];

for (const id of requiredIds) {
  const idRegex = new RegExp(`id=["']${id}["']`);
  assert.match(html, idRegex, `index.html is missing required element #${id}`);
}
console.log(`  OK: ${requiredIds.length} required DOM elements present`);

// 2. Verify all local <link href="..."> stylesheet references exist
const linkRefs = [...html.matchAll(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
for (const ref of linkRefs) {
  if (/^https?:\/\//i.test(ref)) continue;
  const full = path.join(repoRoot, ref);
  assert.ok(fs.existsSync(full), `Missing linked stylesheet/asset: ${ref}`);
}
console.log(`  OK: ${linkRefs.length} linked asset(s) verified`);

// 3. Verify and syntax-check all <script> tags (external local + inline)
const scriptMatches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptMatches.length >= 3, `Expected at least 3 <script> tags, found ${scriptMatches.length}`);

let totalScriptBytes = 0;
for (let i = 0; i < scriptMatches.length; i++) {
  const [, attrs, inlineBody] = scriptMatches[i];
  const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
  if (srcMatch) {
    const srcRel = srcMatch[1];
    assert.ok(!/^https?:\/\//i.test(srcRel), `Unexpected external script CDN src: ${srcRel}`);
    const fullPath = path.join(repoRoot, srcRel);
    assert.ok(fs.existsSync(fullPath), `Missing built script: ${srcRel}`);
    const body = fs.readFileSync(fullPath, 'utf8');
    totalScriptBytes += body.length;
    new vm.Script(body, { filename: srcRel });
  } else {
    totalScriptBytes += inlineBody.length;
    new vm.Script(inlineBody, { filename: `index.html#script[${i}]` });
  }
}
console.log(`  OK: ${scriptMatches.length} scripts passed JS syntax check (${totalScriptBytes.toLocaleString()} bytes)`);

// 4. Verify every texture referenced in assets/js/game.js exists in assets/textures/
const gameJs = fs.readFileSync(path.join(repoRoot, 'assets', 'js', 'game.js'), 'utf8');
const texRefs = [...gameJs.matchAll(/['"](assets\/textures\/[^'"]+)['"]/g)].map((m) => m[1]);
assert.ok(texRefs.length > 0, 'Expected assets/textures/ references in assets/js/game.js');
for (const texRel of texRefs) {
  const full = path.join(repoRoot, texRel);
  assert.ok(fs.existsSync(full), `Missing texture file: ${texRel}`);
  assert.ok(fs.statSync(full).size > 32, `Texture file unexpectedly small: ${texRel}`);
}
console.log(`  OK: ${texRefs.length} referenced textures verified on disk`);

console.log('Build verification passed.');
