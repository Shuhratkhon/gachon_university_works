// F3 - page title sync
// the effect copies the input into document.title (look at the browser tab),
// and the cleanup puts the old title back.

function TitleSync() {
  const [text, setText] = React.useState('');

  React.useEffect(() => {
    const oldTitle = document.title;
    if (text) document.title = '✏️ ' + text;
    return () => {
      document.title = oldTitle;
    };
  }, [text]);

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type and watch the tab title" aria-label="Title text" />
      <p>Tab title right now: <b>{text ? '✏️ ' + text : '(the normal page title)'}</b></p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f3')).render(<TitleSync />);
