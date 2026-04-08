import fs from 'node:fs';
import path from 'node:path';

const [, , url, outputPath] = process.argv;

if (!url || !outputPath) {
  console.error('Usage: node tools/download-bgm.mjs <url> <outputPath>');
  process.exit(1);
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const response = await fetch(url, { redirect: 'follow' });

if (!response.ok) {
  console.error(`Download failed: ${response.status}`);
  process.exit(1);
}

const arrayBuffer = await response.arrayBuffer();
fs.writeFileSync(outputPath, Buffer.from(arrayBuffer));
