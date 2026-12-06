// M1 - code challenge: counter with history
// two pieces of state: count and history (the last 5 values)
// Undo jumps back to the previous value in the history

function CounterWithHistory() {
  const [count, setCount] = React.useState(0);
  const [history, setHistory] = React.useState([0]);

  function update(value) {
    setCount(value);
    // make a new array every time, keep only the last 5
    setHistory((old) => [...old, value].slice(-5));
  }

  function undo() {
    if (history.length < 2) return;
    const previous = history[history.length - 2];
    setCount(previous);
    setHistory((old) => old.slice(0, -1));
  }

  return (
    <div>
      <p style={{ fontSize: 40, fontWeight: 700, margin: '0 0 8px' }}>{count}</p>
      <button onClick={() => update(count + 1)}>+1</button>
      <button onClick={() => update(count - 1)}>-1</button>
      <button onClick={() => update(0)}>Reset</button>
      <button onClick={undo} disabled={history.length < 2}>↶ Undo</button>
      <p>Last values: {history.join(' → ')}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m1')).render(<CounterWithHistory />);
