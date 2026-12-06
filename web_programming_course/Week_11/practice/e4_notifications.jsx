// E4 - list of notifications
// .map() over an array, the id is the key (not the index),
// and the icon depends on the type (conditional rendering).

const notifications = [
  { id: 101, type: 'success', text: 'Week 10 portfolio was deployed' },
  { id: 102, type: 'warning', text: 'Midterm exam starts in 1 hour' },
  { id: 103, type: 'info', text: 'New React lecture slides uploaded' },
  { id: 104, type: 'success', text: 'Homework 11 submitted' },
];

const colors = { success: '#e3f6ea', warning: '#fff4d6', info: '#e6eeff' };

function Notification({ type, text }) {
  let icon = 'ℹ️';
  if (type === 'success') icon = '✅';
  else if (type === 'warning') icon = '⚠️';

  return (
    <li style={{ background: colors[type], padding: '8px 12px', borderRadius: 8, marginBottom: 6, listStyle: 'none' }}>
      <span aria-hidden="true">{icon}</span> {text}
    </li>
  );
}

function App() {
  return (
    <ul style={{ padding: 0, margin: 0 }}>
      {notifications.map((n) => (
        <Notification key={n.id} type={n.type} text={n.text} />
      ))}
    </ul>
  );
}

ReactDOM.createRoot(document.getElementById('e4')).render(<App />);
