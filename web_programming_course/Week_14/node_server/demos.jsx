// browser demos for the Node.js page.
// Node can't run in the browser, so these show the same ideas with browser tools.
const { useState, useEffect, useRef } = React;

// ---------- grade calculator: same grading.js the CLI uses ----------
const SAMPLE = `[
  { "name": "Shuhratkhon Izatullaev", "scores": [96, 92, 98, 94] },
  { "name": "Kim Seoyeon", "scores": [88, 84, 91, 86] },
  { "name": "Aziz Karimov", "scores": [76, 81, 72, 79] },
  { "name": "Park Minjun", "scores": [65, 58, 70, 62] },
  { "name": "Laylo Rahimova", "scores": [55, 49, 61, 52] }
]`;

// my Node.js server on Render (node-lab/server.js)
const API = 'https://shuhratkhon-node-lab.onrender.com';

function GradeDemo() {
  const [text, setText] = useState(SAMPLE);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  // the text goes to the server as it is, so Node does all the checking and grading
  async function run() {
    setResult('');
    setError('');
    setInfo('Sending to my Node.js server... (free server sleeps, first answer can take up to 1 minute)');
    setBusy(true);
    const start = Date.now();
    try {
      const res = await fetch(API + '/grades', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: text });
      const data = await res.json();
      if (res.ok) setResult(data.table);
      else setError('Error from server (' + res.status + '): ' + data.error);
      setInfo('Answered by Node.js on Render in ' + (Date.now() - start) + ' ms');
    } catch {
      setInfo('');
      setError('Could not reach the server. It may still be waking up, try again in a minute.');
    }
    setBusy(false);
  }

  return (
    <div>
      <p>Edit the students (try a score of 120 or "abc") and run it on the real server:</p>
      <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} style={{ width: '100%', fontFamily: 'Consolas, monospace' }} />
      <p>
        <button onClick={run} disabled={busy}>{busy ? 'Running...' : 'POST /grades'}</button>{' '}
        <button onClick={() => setText(SAMPLE)}>Reset data</button>
      </p>
      {info && <p className="ok">{info}</p>}
      {result && <pre className="term">{result}</pre>}
      {error && <p className="err">{error}</p>}
    </div>
  );
}

// ---------- E1: blocking vs not blocking ----------
function BlockingDemo() {
  const [ticks, setTicks] = useState(0);
  const [log, setLog] = useState('Watch the counter, then press a button.');

  useEffect(() => {
    const id = setInterval(() => setTicks((t) => t + 1), 100);
    return () => clearInterval(id);
  }, []);

  function blockLikeSync() {
    setLog('readFileSync style: the page is frozen...');
    // give React a moment to show the message, then block the only thread for 2 seconds
    setTimeout(() => {
      const end = Date.now() + 2000;
      while (Date.now() < end) {} // busy loop = nothing else can run
      setLog('Done. The counter stopped for 2 seconds - that is blocking.');
    }, 50);
  }

  function waitLikeAsync() {
    setLog('readFile style: waiting 2 seconds, the counter keeps going...');
    setTimeout(() => setLog('Done. The callback came later and nothing froze.'), 2000);
  }

  return (
    <div>
      <p style={{ fontSize: '2rem', margin: '0 0 8px' }}>⏱ {(ticks / 10).toFixed(1)}s</p>
      <button onClick={blockLikeSync}>Block 2s (readFileSync)</button> <button onClick={waitLikeAsync}>Wait 2s (readFile)</button>
      <p>{log}</p>
    </div>
  );
}

// ---------- E3: list files in a folder you pick ----------
function niceSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

function FolderDemo() {
  const [files, setFiles] = useState([]);
  const input = useRef(null);

  useEffect(() => {
    input.current.setAttribute('webkitdirectory', ''); // React doesn't know this attribute
  }, []);

  function pick(e) {
    // only files directly in the folder, like readdirSync + "skip folders"
    const list = [...e.target.files]
      .filter((f) => f.webkitRelativePath.split('/').length === 2)
      .sort((a, b) => a.name.localeCompare(b.name));
    setFiles(list);
  }

  const total = files.reduce((sum, f) => sum + f.size, 0);

  return (
    <div>
      <p>Pick a folder (the files stay on your computer):</p>
      <input type="file" ref={input} onChange={pick} />
      {files.length > 0 && (
        <pre className="term">
          {files.map((f) => f.name.padEnd(30) + niceSize(f.size).padStart(10)).join('\n')}
          {'\n' + '-'.repeat(40) + '\n'}
          {(files.length + ' files').padEnd(30) + niceSize(total).padStart(10)}
        </pre>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('grade-demo')).render(<GradeDemo />);
ReactDOM.createRoot(document.getElementById('e1')).render(<BlockingDemo />);
ReactDOM.createRoot(document.getElementById('e3')).render(<FolderDemo />);
