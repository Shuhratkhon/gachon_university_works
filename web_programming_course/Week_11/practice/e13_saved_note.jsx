// E13 - keep a saved note
// useEffect saves the note to localStorage every time it changes,
// and the starting value is read from localStorage, so refreshing the page keeps it.

function SavedNote() {
  const [note, setNote] = React.useState(() => localStorage.getItem('week11-note') || '');
  const [savedAt, setSavedAt] = React.useState(null);

  React.useEffect(() => {
    localStorage.setItem('week11-note', note);
    setSavedAt(new Date().toLocaleTimeString());
  }, [note]);

  return (
    <div>
      <textarea
        rows="4"
        style={{ width: '100%' }}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note, then refresh the page"
        aria-label="My note"
      />
      <small style={{ color: '#94a3b8' }}>💾 saved at {savedAt}</small>{' '}
      <button onClick={() => setNote('')} disabled={!note}>Clear note</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e13')).render(<SavedNote />);
