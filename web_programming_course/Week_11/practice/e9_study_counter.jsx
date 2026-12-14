// E9 - tally my study sessions
// Decrease, Increase and Reset. I use the functional update (prev => prev + 1)
// so every click works with the newest value, even when clicks are very fast.

function StudyCounter() {
  const [sessions, setSessions] = React.useState(0);

  return (
    <div>
      <p style={{ fontSize: 34, fontWeight: 700, margin: '0 0 6px' }}>{sessions}</p>
      <p style={{ margin: '0 0 10px', color: '#94a3b8' }}>
        study sessions today {sessions >= 4 && '🔥 great job!'}
      </p>
      <button onClick={() => setSessions((prev) => Math.max(0, prev - 1))} disabled={sessions === 0}>Decrease</button>
      <button onClick={() => setSessions((prev) => prev + 1)}>Increase</button>
      <button onClick={() => setSessions(0)}>Reset</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e9')).render(<StudyCounter />);
