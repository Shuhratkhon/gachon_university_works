// E8 - conditional rendering, three ways
//   Banner returns null when there is nothing to say
//   {user && ...} shows a part only if the condition is true
//   a ternary picks one of two button labels
// I need useState here only so I can switch between logged in / logged out.

function Banner({ text, good }) {
  if (!text) return null;
  return (
    <p className={good ? 'ok' : 'err'} style={{ margin: '0 0 8px' }}>
      {good ? '✔ ' : '✖ '}{text}
    </p>
  );
}

function App() {
  const [user, setUser] = React.useState(null);

  return (
    <div>
      <Banner text={user ? 'You are logged in.' : 'You are not logged in.'} good={!!user} />
      {user && <p>Hello, {user}! Your homework list is ready.</p>}
      {!user && <p>Log in to see your homework.</p>}
      <button onClick={() => setUser(user ? null : 'Shuhratkhon')}>
        {user ? 'Log out' : 'Log in'}
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e8')).render(<App />);
