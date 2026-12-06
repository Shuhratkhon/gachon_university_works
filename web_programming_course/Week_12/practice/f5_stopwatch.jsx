// F5 - stopwatch with cleanup
// the interval only exists while running. the cleanup clears it when I press
// Stop or Reset, or when the component goes away, so nothing keeps ticking.

function Stopwatch() {
  const [tenths, setTenths] = React.useState(0);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTenths((t) => t + 1), 100);
    return () => clearInterval(id);
  }, [running]);

  const seconds = Math.floor(tenths / 10);
  const minutes = Math.floor(seconds / 60);
  const shown = String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0') + '.' + (tenths % 10);

  return (
    <div>
      <p style={{ fontSize: 36, fontFamily: 'Consolas, monospace', margin: '0 0 8px' }}>{shown}</p>
      <button onClick={() => setRunning(true)} disabled={running}>Start</button>
      <button onClick={() => setRunning(false)} disabled={!running}>Stop</button>
      <button onClick={() => { setRunning(false); setTenths(0); }}>Reset</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f5')).render(<Stopwatch />);
