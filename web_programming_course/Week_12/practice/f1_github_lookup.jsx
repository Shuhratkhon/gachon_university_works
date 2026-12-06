// F1 - code challenge: GitHub user lookup
// type a username, press Search -> fetch api.github.com/users/{name}
// show avatar, name, bio, followers, public repos, a loading state and a 404 message.
// bonus: the cleanup aborts the old request if a new search starts.

function GitHubLookup() {
  const [input, setInput] = React.useState('Shuhratkhon');
  const [search, setSearch] = React.useState('Shuhratkhon');
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (!search) return;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError('');
      setUser(null);
      try {
        const res = await fetch('https://api.github.com/users/' + search, { signal: controller.signal });
        if (res.status === 404) throw new Error('User "' + search + '" was not found.');
        if (res.status === 403) throw new Error('GitHub rate limit reached (60 per hour). Try later.');
        if (!res.ok) throw new Error('Something went wrong: ' + res.status);
        setUser(await res.json());
      } catch (err) {
        if (err.name === 'AbortError') return; // a newer search took over
        setError(err.message === 'Failed to fetch' ? 'No internet connection.' : err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [search]);

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); setSearch(input.trim()); }} style={{ display: 'flex', gap: 6 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="GitHub username" />
        <button type="submit">Search</button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <p className="err">{error}</p>}
      {user && (
        <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
          <img src={user.avatar_url} alt="" width="70" height="70" style={{ borderRadius: '50%' }} />
          <div>
            <b>{user.name || user.login}</b>
            <p style={{ margin: '2px 0' }}>{user.bio || 'No bio.'}</p>
            <small>{user.followers} followers · {user.public_repos} public repos</small>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f1')).render(<GitHubLookup />);
