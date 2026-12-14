// the grading rules, shared by the Node.js CLI (grades.js) and the demo on the web page.
// I used Gachon's 4.5 scale instead of plain A-F.

const SCALE = [
  { min: 95, letter: 'A+', points: 4.5 },
  { min: 90, letter: 'A', points: 4.0 },
  { min: 85, letter: 'B+', points: 3.5 },
  { min: 80, letter: 'B', points: 3.0 },
  { min: 75, letter: 'C+', points: 2.5 },
  { min: 70, letter: 'C', points: 2.0 },
  { min: 65, letter: 'D+', points: 1.5 },
  { min: 60, letter: 'D', points: 1.0 },
  { min: 0, letter: 'F', points: 0 },
];

function gradeFor(average) {
  return SCALE.find((s) => average >= s.min);
}

// throws an Error with a clear message instead of crashing somewhere later
function checkStudents(list) {
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error('The file must contain a non-empty array of students.');
  }
  list.forEach((s, i) => {
    const where = `Student #${i + 1}`;
    if (!s || typeof s.name !== 'string' || !s.name.trim()) throw new Error(`${where} has no name.`);
    if (!Array.isArray(s.scores) || s.scores.length === 0) throw new Error(`${s.name} has no scores.`);
    s.scores.forEach((score) => {
      if (typeof score !== 'number' || isNaN(score) || score < 0 || score > 100) {
        throw new Error(`${s.name} has a bad score: ${JSON.stringify(score)} (must be a number from 0 to 100).`);
      }
    });
  });
}

function gradeStudents(list) {
  checkStudents(list);
  return list.map((s) => {
    const average = s.scores.reduce((sum, x) => sum + x, 0) / s.scores.length;
    const grade = gradeFor(average);
    return { name: s.name.trim(), average: Math.round(average * 10) / 10, grade: grade.letter, points: grade.points };
  });
}

function makeTable(rows) {
  const line = '+' + '-'.repeat(24) + '+' + '-'.repeat(9) + '+' + '-'.repeat(7) + '+' + '-'.repeat(8) + '+';
  const out = [line, '| Name                   | Average | Grade | Points |', line];
  rows.forEach((r) => {
    out.push(
      '| ' + r.name.padEnd(22).slice(0, 22) + ' | ' + r.average.toFixed(1).padStart(7) + ' | ' +
        r.grade.padEnd(5) + ' | ' + r.points.toFixed(1).padStart(6) + ' |'
    );
  });
  out.push(line);
  const classAvg = rows.reduce((sum, r) => sum + r.average, 0) / rows.length;
  out.push(`Class average: ${classAvg.toFixed(1)}  (${gradeFor(classAvg).letter})`);
  return out.join('\n');
}

// Node uses module.exports, the browser gets window.Grading
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCALE, gradeFor, checkStudents, gradeStudents, makeTable };
} else {
  window.Grading = { SCALE, gradeFor, checkStudents, gradeStudents, makeTable };
}
