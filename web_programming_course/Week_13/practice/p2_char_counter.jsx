// P2 - live character counter
// controlled textarea, max 200, "X / 200" under it, and it gets disabled at the limit.
// a disabled box can't be edited anymore, so I added "Delete 20" and "Clear" buttons.

const MAX = 200;

function CharCounter() {
  const [text, setText] = React.useState('');
  const full = text.length >= MAX;

  return (
    <div>
      <textarea
        rows="4"
        style={{ width: '100%' }}
        value={text}
        disabled={full}
        onChange={(e) => setText(e.target.value.slice(0, MAX))}
        placeholder="Tell us about yourself (max 200 characters)"
        aria-label="About you"
      />
      <p style={{ margin: '4px 0', color: full ? '#c0392b' : text.length > 180 ? '#d68910' : '#5a6684' }}>
        {text.length} / {MAX} {full && '- limit reached'}
      </p>
      <button onClick={() => setText(text.slice(0, -20))} disabled={text.length === 0}>Delete 20</button>
      <button onClick={() => setText('')} disabled={text.length === 0}>Clear</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('p2')).render(<CharCounter />);
