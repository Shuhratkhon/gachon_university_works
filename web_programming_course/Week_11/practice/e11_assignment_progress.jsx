// E11 - track my assignment progress
// mark tasks done with map (a new array every time), filter them by status,
// and clear the finished ones with filter.

const START = [
  { id: 1, title: 'Week 11 portfolio gallery', done: true },
  { id: 2, title: 'Task 11-A student directory', done: true },
  { id: 3, title: 'Discrete math homework', done: false },
  { id: 4, title: 'ML fraud detection slides', done: false },
];

function Progress() {
  const [tasks, setTasks] = React.useState(START);
  const [show, setShow] = React.useState('all');

  function toggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  const visible = tasks.filter((t) => (show === 'all' ? true : show === 'done' ? t.done : !t.done));
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div>
      <p style={{ margin: '0 0 6px' }}><b>{doneCount}</b> of {tasks.length} done</p>
      <div style={{ marginBottom: 8 }}>
        {['all', 'todo', 'done'].map((s) => (
          <button key={s} onClick={() => setShow(s)} aria-pressed={show === s}
                  style={{ background: show === s ? '#3b82f6' : undefined }}>
            {s}
          </button>
        ))}
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {visible.map((t) => (
          <li key={t.id}>
            <label style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#94a3b8' : undefined }}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.title}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={() => setTasks(tasks.filter((t) => !t.done))} disabled={doneCount === 0} style={{ marginTop: 8 }}>
        Clear completed
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e11')).render(<Progress />);
