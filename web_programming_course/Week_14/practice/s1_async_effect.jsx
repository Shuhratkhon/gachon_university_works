// S1 - study guide: why can't the useEffect callback be async?
// an async function always returns a Promise, but React wants an effect to return
// nothing or a cleanup function. so: make an async function INSIDE the effect,
// call it, and return the cleanup from the effect itself.
// the log shows the order of what happens.

function Loader({ log }) {
  React.useEffect(() => {
    let cancelled = false;
    log('effect started');

    async function load() {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
      const todo = await res.json();
      if (!cancelled) log('data arrived: "' + todo.title + '"');
      else log('data arrived, but ignored (already removed)');
    }
    load();

    return () => {
      cancelled = true;
      log('cleanup ran');
    };
  }, []);

  return <p style={{ background: '#1e293b', padding: 8, borderRadius: 6 }}>📦 I'm mounted</p>;
}

function App() {
  const [show, setShow] = React.useState(false);
  const [lines, setLines] = React.useState([]);
  const log = (text) => setLines((old) => [...old, text]);

  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? 'Remove component' : 'Mount component'}</button>
      <button onClick={() => setLines([])}>Clear log</button>
      {show && <Loader log={log} />}
      <ol style={{ fontFamily: 'Consolas, monospace', fontSize: 13 }}>
        {lines.map((l, i) => <li key={i}>{l}</li>)}
      </ol>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('s1')).render(<App />);
