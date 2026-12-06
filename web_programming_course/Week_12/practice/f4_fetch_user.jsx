// F4 - fetch a user from an API
// empty dependency array -> the effect runs once, when the component appears.
// the async function is inside the effect because the effect itself can't be async.

function FetchUser() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    async function getUser() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/3');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setUser(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getUser();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="err">Error: {error}</p>;

  return (
    <div>
      <p style={{ margin: 0 }}><b>{user.name}</b> (@{user.username})</p>
      <p style={{ margin: 0 }}>📧 {user.email}</p>
      <p style={{ margin: 0 }}>🏙️ {user.address.city}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f4')).render(<FetchUser />);
