// F6 - live character count with useEffect (practice from Friday's slides)
// the slide asked for useEffect, so the count is kept in state and updated in an effect.
// (honestly text.length while rendering would be simpler - that's the
//  "you might not need an effect" slide.)

function CharCount() {
  const [text, setText] = React.useState('');
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    setCount(text.length);
  }, [text]);

  return (
    <div>
      <input
        value={text}
        maxLength={60}
        onChange={(e) => setText(e.target.value)}
        placeholder="Short status message"
        aria-label="Status message"
        style={{ width: '100%' }}
      />
      <p style={{ color: count > 50 ? '#f87171' : '#94a3b8' }}>{count} / 60 characters</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f6')).render(<CharCount />);
