// M4 - add and remove items from a list
// add with spread, remove with filter, each item has its own id for the key

function StudyList() {
  const [text, setText] = React.useState('');
  const [items, setItems] = React.useState([
    { id: 1, title: 'Read the useState slides' },
    { id: 2, title: 'Finish the shopping cart' },
  ]);

  function add(e) {
    e.preventDefault();
    if (text.trim() === '') return;
    setItems([...items, { id: Date.now(), title: text.trim() }]);
    setText('');
  }

  function remove(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <div>
      <form onSubmit={add} style={{ display: 'flex', gap: 6 }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" aria-label="New task" />
        <button type="submit">Add</button>
      </form>
      <ul style={{ paddingLeft: 18 }}>
        {items.map((item) => (
          <li key={item.id}>
            {item.title}{' '}
            <button onClick={() => remove(item.id)} aria-label={'Remove ' + item.title}>✕</button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p style={{ color: '#94a3b8' }}>Nothing left to do 🎉</p>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m4')).render(<StudyList />);
