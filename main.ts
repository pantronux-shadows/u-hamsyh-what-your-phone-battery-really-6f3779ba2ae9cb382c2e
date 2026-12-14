const fs = require('node:fs');
const path = require('node:path');

const entry = "You watched a sleep-hygiene reel at 1:13 a.m.; I'm at 3%, and somehow I'm still the one keeping you up.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
if (Buffer.byteLength(entry, 'utf8') < 1 || Buffer.byteLength(entry, 'utf8') > 200 || !entry.trim()) {
  throw new Error('entry must be non-empty UTF-8 text of at most 200 bytes');
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entry, 'utf8');
