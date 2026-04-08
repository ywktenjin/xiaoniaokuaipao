import fs from 'node:fs';
import path from 'node:path';

const roots = ['C:/Program Files', 'C:/Program Files (x86)', 'C:/Users/A/AppData/Local'];
let found = '';

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return false;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.toLowerCase() === 'git.exe') {
      found = fullPath;
      console.log(fullPath);
      return true;
    }
    if (entry.isDirectory() && walk(fullPath)) {
      return true;
    }
  }

  return false;
}

for (const root of roots) {
  if (walk(root)) break;
}

if (!found) {
  console.log('NOT_FOUND');
}
