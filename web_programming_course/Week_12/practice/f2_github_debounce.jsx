// F2 - video lecture challenge: GitHub profile while typing, with a 500ms debounce
// effect 1: wait 500ms after the last key. the cleanup cancels the timer on every new key.
// effect 2: fetch the debounced name (and abort an unfinished request).

function GitHubProfile() {
  const [typed, setTyped] = React.useState('');
  const [name, setName] = React.useState('');
  const [profile, setProfile] = React.useState(null);
  const [status, setStatus] = React.useState('idle'); // idle | loading | notfound | error | done

  React.useEffect(() => {
    const timer = setTimeout(() => setName(typed.trim()), 500);
    return () => clearTimeout(timer);
  }, [typed]);

  React.useEffect(() => {
    if (!name) {
      setStatus('idle');
      return;
    }
    const controller = new AbortController();
    setStatus('loading');

    fetch('https://api.github.com/users/' + name, { signal: controller.signal })
      .then((res) => {
        if (res.status === 404) {
          setStatus('notfound');
          return null;
        }
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => {
        if (data) {
          setProfile(data);
          setStatus('done');
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [name]);

  return (
    <div>
      <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Start typing a username" aria-label="GitHub username" />
      {status === 'idle' && <p style={{ color: '#8a93ab' }}>Type a name, e.g. torvalds</p>}
      {status === 'loading' && <p>⏳ Loading...</p>}
      {status === 'notfound' && <p className="err">No GitHub user called "{name}".</p>}
      {status === 'error' && <p className="err">Could not load (maybe the rate limit).</p>}
      {status === 'done' && profile && (
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <img src={profile.avatar_url} alt="" width="56" height="56" style={{ borderRadius: 8 }} />
          <div>
            <b>{profile.name || profile.login}</b> · {profile.public_repos} repos
            <p style={{ margin: 0 }}>{profile.bio || 'No bio.'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('f2')).render(<GitHubProfile />);
