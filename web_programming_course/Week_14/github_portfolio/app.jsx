// Week 14 homework - my React Router portfolio, now powered by the GitHub API
//  - useFetch (hooks/useFetch.js) handles loading, errors and cancelling
//  - Projects lists my real repositories with a language filter
//  - /projects/:name shows one repository and its latest commits (3, or 5 if you ask)
//  - About shows my GitHub avatar, bio and followers
// also covers the "GitHub API portfolio" code challenge.

import useFetch from './hooks/useFetch.js';

const { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } = ReactRouterDOM;

const USER = 'Shuhratkhon';
const API = 'https://api.github.com';

function timeAgo(dateString) {
  const days = Math.floor((Date.now() - new Date(dateString)) / 86400000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return days + ' days ago';
  return new Date(dateString).toLocaleDateString();
}

function Status({ loading, error }) {
  if (loading) return <p className="status"><span className="spinner" aria-hidden="true"></span> Loading from GitHub...</p>;
  if (error) return <p className="status error">⚠️ {error}</p>;
  return null;
}

function Layout() {
  return (
    <>
      <header>
        <Link to="/" className="logo">&lt;{USER} /&gt;</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>Live data from the GitHub REST API · <a href="../index.html">Week 14</a></footer>
    </>
  );
}

function Home() {
  return (
    <section className="hero">
      <h1>Hi, I'm Shuhratkhon 👋</h1>
      <p>Everything on this site comes straight from my GitHub account, so it updates by itself when I push new code.</p>
      <div className="buttons">
        <Link to="/projects" className="cta">My repositories</Link>
        <Link to="/about" className="cta ghost">About me</Link>
      </div>
    </section>
  );
}

function Projects() {
  const { data: repos, loading, error } = useFetch(API + '/users/' + USER + '/repos?sort=updated&per_page=100');
  const [lang, setLang] = React.useState('All');

  if (loading || error) return <Status loading={loading} error={error} />;

  const languages = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = lang === 'All' ? repos : repos.filter((r) => r.language === lang);

  return (
    <section>
      <h1>Repositories <small>({repos.length})</small></h1>
      <label className="filter">
        Language{' '}
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          {languages.map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
      <div className="repo-grid">
        {shown.map((r) => (
          <Link to={'/projects/' + r.name} key={r.id} className="repo">
            <h3>{r.name}</h3>
            <p>{r.description || 'No description yet.'}</p>
            <div className="meta">
              {r.language && <span>● {r.language}</span>}
              <span>★ {r.stargazers_count}</span>
              <span>updated {timeAgo(r.pushed_at)}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProjectDetail() {
  const { name } = useParams();
  const [howMany, setHowMany] = React.useState(3);
  const repo = useFetch(API + '/repos/' + USER + '/' + name);
  const commits = useFetch(API + '/repos/' + USER + '/' + name + '/commits?per_page=' + howMany);

  if (repo.loading || repo.error) {
    return (
      <section>
        <Link to="/projects">← All repositories</Link>
        <Status loading={repo.loading} error={repo.error === 'Not found (404).' ? 'There is no repository called "' + name + '".' : repo.error} />
      </section>
    );
  }

  const r = repo.data;
  return (
    <section>
      <Link to="/projects">← All repositories</Link>
      <h1>{r.name}</h1>
      <p>{r.description || 'No description yet.'}</p>
      <div className="meta big">
        {r.language && <span>● {r.language}</span>}
        <span>★ {r.stargazers_count} stars</span>
        <span>⑂ {r.forks_count} forks</span>
        <span>created {new Date(r.created_at).toLocaleDateString()}</span>
      </div>
      <p className="links">
        <a href={r.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
        {r.homepage && <a href={r.homepage} target="_blank" rel="noreferrer">Live site ↗</a>}
      </p>

      <h2>Latest commits</h2>
      <Status loading={commits.loading} error={commits.error} />
      {!commits.loading && !commits.error && (
        <ol className="commits">
          {commits.data.map((c) => (
            <li key={c.sha}>
              <a href={c.html_url} target="_blank" rel="noreferrer">{c.commit.message.split('\n')[0]}</a>
              <small>{c.sha.slice(0, 7)} · {timeAgo(c.commit.author.date)}</small>
            </li>
          ))}
        </ol>
      )}
      <button className="more" onClick={() => setHowMany(howMany === 3 ? 5 : 3)}>
        {howMany === 3 ? 'Show 5 commits' : 'Show 3 commits'}
      </button>
    </section>
  );
}

function About() {
  const { data: user, loading, error } = useFetch(API + '/users/' + USER);
  if (loading || error) return <Status loading={loading} error={error} />;

  return (
    <section className="about">
      <img src={user.avatar_url} alt={user.name || user.login} />
      <div>
        <h1>{user.name || user.login}</h1>
        <p>{user.bio || 'Student at Gachon University. I build web apps and machine learning projects.'}</p>
        <div className="meta big">
          <span>{user.followers} followers</span>
          <span>{user.following} following</span>
          <span>{user.public_repos} public repos</span>
        </div>
        <a href={user.html_url} target="_blank" rel="noreferrer" className="cta">GitHub profile ↗</a>
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p>That page doesn't exist.</p>
      <Link to="/" className="cta">Home</Link>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
