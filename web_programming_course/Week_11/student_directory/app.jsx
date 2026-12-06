// In-class Task 11-A - Student Directory
// StudentProfileCard takes exactly five props: name, studentId, major, year, gpa.
// The page uses it for three students. Extra things I added: a search box
// and a colored GPA badge (green 4.0+, blue 3.0+, orange under 3.0).

const students = [
  { studentId: '202537358', name: 'Shuhratkhon Izatullaev', major: 'Computer Engineering', year: 2, gpa: 4.1 },
  { studentId: '202512045', name: 'Kim Seoyeon', major: 'Software', year: 1, gpa: 3.6 },
  { studentId: '202498310', name: 'Bobur Toshmatov', major: 'Artificial Intelligence', year: 2, gpa: 2.9 },
];

function gpaLevel(gpa) {
  if (gpa >= 4.0) return 'high';
  if (gpa >= 3.0) return 'mid';
  return 'low';
}

function StudentProfileCard({ name, studentId, major, year, gpa }) {
  const initials = name.split(' ').map((w) => w[0]).join('');

  return (
    <article className="student">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <h2>{name}</h2>
      <dl>
        <dt>Student ID</dt>
        <dd>{studentId}</dd>
        <dt>Major</dt>
        <dd>{major}</dd>
        <dt>Year</dt>
        <dd>{year === 1 ? '1st' : year === 2 ? '2nd' : year === 3 ? '3rd' : year + 'th'} year</dd>
      </dl>
      <span className={'gpa ' + gpaLevel(gpa)}>GPA {gpa.toFixed(1)} / 4.5</span>
    </article>
  );
}

function App() {
  const [query, setQuery] = React.useState('');

  const found = students.filter(
    (s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.studentId.includes(query)
  );

  return (
    <>
      <a className="back" href="../index.html">← Week 11</a>
      <h1>Student Directory</h1>
      <label className="search">
        Search by name or ID
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Kim or 2025" />
      </label>
      <div className="list">
        {found.map((s) => (
          <StudentProfileCard
            key={s.studentId}
            name={s.name}
            studentId={s.studentId}
            major={s.major}
            year={s.year}
            gpa={s.gpa}
          />
        ))}
      </div>
      {found.length === 0 && <p className="none">No student matches "{query}".</p>}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
