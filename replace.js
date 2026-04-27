const fs = require('fs');
const path = require('path');

const dir = process.cwd();

const replacements = [
  { search: /soledrop/gi, replace: (match) => match === 'SoleDrop' ? 'ElectroHub' : match === 'soledrop' ? 'electrohub' : 'ElectroHub' },
  { search: /sneaker/gi, replace: (match) => match === 'Sneaker' ? 'Gadget' : match === 'sneaker' ? 'gadget' : match === 'Sneakers' ? 'Gadgets' : match === 'sneakers' ? 'gadgets' : 'Gadget' },
  { search: /sole/gi, replace: (match) => match === 'Sole' ? 'Hub' : match === 'sole' ? 'hub' : 'Hub' }
];

// ignore node_modules, .git, .next, drizzle, _backup
const ignored = ['node_modules', '.git', '.next', 'drizzle', '_backup', 'replace.js', '.env.local'];

function walkAndReplace(currentPath) {
  const stats = fs.statSync(currentPath);
  if (stats.isDirectory()) {
    const files = fs.readdirSync(currentPath);
    for (const file of files) {
      if (ignored.includes(file)) continue;
      walkAndReplace(path.join(currentPath, file));
    }
  } else if (stats.isFile()) {
    const ext = path.extname(currentPath);
    if (!['.ts', '.tsx', '.json', '.md', '.css', '.mjs', '.ts'].includes(ext)) return;
    let content = fs.readFileSync(currentPath, 'utf8');
    let changed = false;
    for (const { search, replace } of replacements) {
      if (search.test(content)) {
        content = content.replace(search, replace);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(currentPath, content, 'utf8');
      console.log(`Replaced in ${currentPath}`);
    }
  }
}

walkAndReplace(dir);
console.log('Done');
