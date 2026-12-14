// E10 - set my display name
// a controlled input: the value comes from state and every key updates the state,
// so the greeting below changes while I type.

function DisplayName() {
  const [name, setName] = React.useState('');

  const shown = name.trim() || 'stranger';

  return (
    <div>
      <label>
        Display name{' '}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" maxLength={20} />
      </label>
      <p style={{ fontSize: 20, margin: '10px 0 0' }}>Hello, <b>{shown}</b>! 👋</p>
      <small style={{ color: '#94a3b8' }}>{name.length} / 20</small>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e10')).render(<DisplayName />);
