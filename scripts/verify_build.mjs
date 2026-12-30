#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';

const repoRoot = path.resolve(import.meta.dirname, '..');
const indexPath = path.join(repoRoot, 'index.html');

console.log('Verifying index.html build integrity...');

assert.ok(fs.existsSync(indexPath), 'index.html is missing');
const shellHtml = fs.readFileSync(indexPath, 'utf8');
assert.ok(shellHtml.length > 0, 'index.html is empty');

// 1. Verify loader shell
assert.match(shellHtml, /<!DOCTYPE html>/i, 'Shell is missing <!DOCTYPE html>');
assert.match(shellHtml, /DecompressionStream\(\s*["']gzip["']\s*\)/, 'Shell is missing gzip DecompressionStream loader');
const match = shellHtml.match(/atob\(\s*["']([A-Za-z0-9+/=]+)["']\s*\)/);
assert.ok(match, 'Could not locate base64 payload inside atob(...)');

// 2. Decode base64 and decompress gzip payload
const compressed = Buffer.from(match[1], 'base64');
assert.ok(compressed.length > 1024, `Compressed payload unexpectedly small: ${compressed.length} bytes`);
const decompressed = zlib.gunzipSync(compressed);
const gameHtml = decompressed.toString('utf8');
assert.ok(gameHtml.length > compressed.length, 'Decompressed payload should be larger than compressed payload');
console.log(`  OK: payload decompressed (${compressed.length.toLocaleString()} -> ${gameHtml.length.toLocaleString()} bytes)`);

// 3. Verify decompressed HTML structure and required DOM elements
assert.match(gameHtml, /<!DOCTYPE html>/i, 'Game HTML is missing <!DOCTYPE html>');
assert.match(gameHtml, /<title>.*Cape Fishing.*<\/title>/is, 'Game HTML is missing Cape Fishing <title>');
assert.match(gameHtml, /<\/html>/i, 'Game HTML is missing closing </html>');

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
  assert.match(gameHtml, idRegex, `Game HTML is missing required element #${id}`);
}
console.log(`  OK: ${requiredIds.length} required DOM elements present`);

// 4. Parse every inline <script> block for JavaScript syntax errors
const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const scripts = [...gameHtml.matchAll(scriptRegex)];
assert.ok(scripts.length >= 2, `Expected at least 2 <script> blocks, found ${scripts.length}`);

let totalScriptBytes = 0;
for (let i = 0; i < scripts.length; i++) {
  const [, attrs, body] = scripts[i];
  assert.ok(!/\bsrc\s*=/i.test(attrs), `Unexpected external script src on script[${i}]`);
  totalScriptBytes += body.length;
  // Throws SyntaxError if invalid JS
  new vm.Script(body, { filename: `decompressed-index.html#script[${i}]` });
}
console.log(`  OK: ${scripts.length} inline scripts passed JS syntax check (${totalScriptBytes.toLocaleString()} bytes)`);

// 5. Sanity-check embedded base64 textures
const texMatches = [...gameHtml.matchAll(/data:image\/(webp|png|jpeg);base64,([A-Za-z0-9+/=]+)/g)];
assert.ok(texMatches.length > 0, 'Expected embedded data:image base64 textures');
for (let i = 0; i < texMatches.length; i++) {
  const [, fmt, b64] = texMatches[i];
  const decoded = Buffer.from(b64, 'base64');
  assert.ok(decoded.length > 32, `Embedded texture[${i}] (${fmt}) decoded to only ${decoded.length} bytes`);
}
console.log(`  OK: ${texMatches.length} embedded image textures decoded cleanly`);

console.log('Build verification passed.');
