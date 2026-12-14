// E1 - readFileSync vs readFile
// readFileSync stops everything until the file is read (it blocks the one JS thread).
// readFile starts reading, returns right away, and calls my callback later.
// look at the ORDER of the printed lines.

const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'e1_sync_vs_async.js'); // read this file itself

console.log('1. before readFileSync');
const text = fs.readFileSync(file, 'utf8');
console.log(`2. readFileSync finished: ${text.length} characters (nothing else could run meanwhile)`);

console.log('3. before readFile');
fs.readFile(file, 'utf8', (err, data) => {
  if (err) return console.error(err.message);
  console.log(`5. readFile callback: ${data.length} characters (arrived later)`);
});
console.log('4. after readFile - this prints first, the file is still being read');
