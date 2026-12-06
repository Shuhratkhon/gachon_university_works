// M6 - live word count (practice from the end of Monday's slides)
// only the text is state. words and characters are worked out from it.

function WordCount() {
  const [text, setText] = React.useState('');

  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

  return (
    <div>
      <textarea
        rows="4"
        style={{ width: '100%' }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something about your day..."
        aria-label="Your text"
      />
      <p>Words: <b>{words}</b> · Characters: <b>{text.length}</b></p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m6')).render(<WordCount />);
