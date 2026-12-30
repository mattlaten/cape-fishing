#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(repoRoot, 'src');
const assetsDir = path.join(repoRoot, 'assets');

const copies = [
  ['index.template.html', path.join(repoRoot, 'index.html')],
  ['styles.css', path.join(assetsDir, 'css', 'styles.css')],
  [path.join('vendor', 'three.min.js'), path.join(assetsDir, 'vendor', 'three.min.js')],
  ['helpers.js', path.join(assetsDir, 'js', 'helpers.js')],
  ['game.js', path.join(assetsDir, 'js', 'game.js')],
];

console.log('Building Cape Fishing from src/...');
for (const [srcRel, destPath] of copies) {
  const srcPath = path.join(srcDir, srcRel);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source file: ${srcRel}`);
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  const size = fs.statSync(destPath).size;
  console.log(`  built ${path.relative(repoRoot, destPath)} (${size.toLocaleString()} bytes)`);
}

const texturesDir = path.join(assetsDir, 'textures');
const textureFiles = fs.existsSync(texturesDir)
  ? fs.readdirSync(texturesDir).filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
  : [];
console.log(`  verified ${textureFiles.length} textures in assets/textures/`);
console.log('Build complete.');
