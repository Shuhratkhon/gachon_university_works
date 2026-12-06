// S4 - study guide: check the status code and the content type
// read res.status and res.headers.get('content-type'), and check res.ok (200-299)
// BEFORE parsing. a good request, a 404 and an HTML page give three different reports.

const TESTS = [
  { label: 'Good JSON', url: 'https://jsonplaceholder.typicode.com/users/1' },
  { label: '404', url: 'https://jsonplaceholder.typicode.com/users/0' },
  { label: 'HTML page', url: 'index.html' },
];

function App() {
  const [report, setReport] = React.useState(null);

  async function check(test) {
    const res = await fetch(test.url);
    const type = res.headers.get('content-type') || 'unknown';
    let verdict;
    if (!res.ok) verdict = '❌ not ok, so I do not parse the body';
    else if (!type.includes('application/json')) verdict = '⚠️ ok, but this is not JSON (res.json() would throw)';
    else verdict = '✅ ok and JSON, safe to call res.json()';
    setReport({ label: test.label, status: res.status, ok: res.ok, type, verdict });
  }

  return (
    <div>
      {TESTS.map((t) => (
        <button key={t.label} onClick={() => check(t)}>{t.label}</button>
      ))}
      {report && (
        <table style={{ marginTop: 10, fontSize: 13, borderCollapse: 'collapse' }}>
          <tbody>
            <tr><td><b>request</b></td><td>{report.label}</td></tr>
            <tr><td><b>res.status</b></td><td>{report.status}</td></tr>
            <tr><td><b>res.ok</b></td><td>{String(report.ok)}</td></tr>
            <tr><td><b>content-type</b></td><td>{report.type}</td></tr>
            <tr><td><b>verdict</b></td><td>{report.verdict}</td></tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('s4')).render(<App />);
