// E3 - list the files in a folder with their sizes
//   node e3_list_files.js            -> the folder I run it from (process.cwd())
//   node e3_list_files.js ../node-lab -> another folder
// folders are skipped, sizes come from fs.statSync, and there is a total at the end.

const fs = require('fs');
const path = require('path');

const folder = path.resolve(process.argv[2] || process.cwd());

function niceSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

let total = 0;
let count = 0;
console.log('Files in ' + folder + '\n');

for (const name of fs.readdirSync(folder).sort()) {
  const info = fs.statSync(path.join(folder, name));
  if (info.isDirectory()) continue;
  total += info.size;
  count++;
  console.log(name.padEnd(30) + niceSize(info.size).padStart(10));
}

console.log('-'.repeat(40));
console.log(`${count} files`.padEnd(30) + niceSize(total).padStart(10));
