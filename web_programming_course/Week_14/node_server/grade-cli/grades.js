// Practice challenge - student grade calculator (Node.js CLI + fs)
// reads the students from a JSON file, works out each average and grade,
// writes the results to grades.json and prints a table.
//
//   node grades.js                    -> uses students.json
//   node grades.js my_class.json      -> uses another file

const fs = require('fs');
const path = require('path');
const { gradeStudents, makeTable } = require('./grading');

const inputFile = process.argv[2] || path.join(__dirname, 'students.json');
const outputFile = path.join(__dirname, 'grades.json');

try {
  if (!fs.existsSync(inputFile)) throw new Error(`File not found: ${inputFile}`);

  let students;
  try {
    students = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
  } catch {
    throw new Error(`${path.basename(inputFile)} is not valid JSON.`);
  }

  const results = gradeStudents(students);
  fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));

  console.log(makeTable(results));
  console.log(`\nSaved ${results.length} results to ${path.basename(outputFile)}`);
} catch (err) {
  console.error('Error: ' + err.message);
  process.exitCode = 1;
}
