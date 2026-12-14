// X1 - video lecture challenge: GitHub repository explorer
// type a username -> the 10 most recently updated repositories,
// a spinner while loading, cards (name, description, stars, language, last update)
// that open on GitHub, and a message for an unknown user.
// bonus: a language filter. the old request is aborted when a new search starts.

function RepoExplorer() {
  const [input, setInput] = React.useState('muxiddin19');
  const [user, setUser] = React.useState('muxiddin19');
  const [repos, setRepos] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [lang, setLang] = React.useState('All');

  React.useEffect(() => {
    if (!user) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setLang('All');

    fetch('https://api.github.com/users/' + user + '/repos?sort=updated&per_page=10', { signal: controller.signal })
      .then((res) => {
        if (res.status === 404) throw new Error('No GitHub user called "' + user + '".');
        if (res.status === 403) throw new Error('Rate limit reached, try again in a while.');
        if (!res.ok) throw new Error('Error ' + res.status);
        return res.json();
      })
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setRepos([]);
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [user]);

  const languages = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = lang === 'All' ? repos : repos.filter((r) => r.language === lang);

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); setUser(input.trim()); }} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="GitHub username" />
        <button type="submit">Explore</button>
        {repos.length > 0 && (
          <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">
            {languages.map((l) => <option key={l}>{l}</option>)}
          </select>
        )}
      </form>

      {loading && <p>⏳ Loading repositories...</p>}
      {error && <p className="err">{error}</p>}
      {!loading && !error && (
        <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
          {shown.map((r) => (
            <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer"
               style={{ display: 'block', border: '1px solid #334155', borderRadius: 8, padding: 8, color: 'inherit', textDecoration: 'none' }}>
              <b style={{ color: '#3b82f6' }}>{r.name}</b>
              <div style={{ fontSize: 13 }}>{r.description || 'No description'}</div>
              <small>★ {r.stargazers_count} · {r.language || 'n/a'} · {new Date(r.updated_at).toLocaleDateString()}</small>
            </a>
          ))}
          {shown.length === 0 && <p>No repositories.</p>}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('x1')).render(<RepoExplorer />);
