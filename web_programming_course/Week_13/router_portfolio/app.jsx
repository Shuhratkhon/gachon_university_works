// Week 13 homework - my portfolio as a React Router (v6) single-page app
// Home, About, Projects and Contact share one layout with NavLink navigation.
// every project has its own /projects/:id page. the data comes from data.js.
// the contact form is controlled and logs to the console.
// also covers the 4-page portfolio code challenge: stats, photo, tech filter, Back button, 404.

import { me, projects, skills } from './data.js';

const { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams, useNavigate } = ReactRouterDOM;

function Layout() {
  return (
    <div className="page">
      <header>
        <Link to="/" className="name">{me.name.split(' ')[0]}<span>.dev</span></Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>© 2026 {me.name} · <a href="../index.html">Week 13</a></footer>
    </div>
  );
}

function Home() {
  const techCount = new Set(projects.flatMap((p) => p.tech)).size;
  return (
    <section className="home">
      <img src={me.photo} alt={me.name} className="photo" />
      <div>
        <p className="hello">Hi, I'm</p>
        <h1>{me.name}</h1>
        <p className="role">{me.title}</p>
        <div className="stats">
          <div><b>{projects.length}</b><small>projects</small></div>
          <div><b>{techCount}</b><small>technologies</small></div>
          <div><b>{skills.length}</b><small>skills</small></div>
        </div>
        <Link to="/projects" className="cta">See my projects →</Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section>
      <h1>About me</h1>
      {me.about.map((p, i) => <p key={i}>{p}</p>)}
      <h2>Skills</h2>
      <div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div>
    </section>
  );
}

function Projects() {
  const [tech, setTech] = React.useState('All');
  const options = ['All', ...new Set(projects.flatMap((p) => p.tech))];
  const shown = tech === 'All' ? projects : projects.filter((p) => p.tech.includes(tech));

  return (
    <section>
      <h1>Projects</h1>
      <label className="filter">
        Filter by technology{' '}
        <select value={tech} onChange={(e) => setTech(e.target.value)}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <div className="grid">
        {shown.map((p) => (
          <Link key={p.id} to={'/projects/' + p.id} className="project">
            <h3>{p.name}</h3>
            <p>{p.short}</p>
            <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) return <NotFound />;

  return (
    <section>
      <button className="back" onClick={() => navigate(-1)}>← Back</button>
      <h1>{project.name}</h1>
      <p className="role">{project.year} · {project.tech.join(', ')}</p>
      <p>{project.long}</p>
      <a href={project.link} target="_blank" rel="noreferrer" className="cta">Open project ↗</a>
    </section>
  );
}

function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [sent, setSent] = React.useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    console.log('Contact form:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <section>
      <h1>Contact</h1>
      <p>Write me at <a href={'mailto:' + me.email}>{me.email}</a> or use the form.</p>
      {sent && <p className="sent">Message logged to the console. Thank you!</p>}
      <form className="contact" onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Message<textarea name="message" rows="4" value={form.message} onChange={change} required /></label>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}

function NotFound() {
  return (
    <section className="nf">
      <h1>404</h1>
      <p>Nothing lives at this address.</p>
      <Link to="/" className="cta">Back home</Link>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
