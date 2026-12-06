// Week 11 homework - portfolio gallery
// ProjectCard  -> one project (title, description, tech, GitHub link, demo link)
// ProjectList  -> renders the cards from the projects array
// FilterBar    -> buttons to filter by technology (the only state is the selected tech)

const projects = [
  {
    id: 1,
    title: 'SpeakOff',
    description: 'AI English speaking coach that scores your answers with CEFR, IELTS and TOEFL style feedback.',
    tech: ['Python', 'AI'],
    github: 'https://github.com/Shuhratkhon/speakoff',
    demo: 'https://speakoffapp.com',
  },
  {
    id: 2,
    title: 'PharmVault',
    description: 'Pharmacy management system with a database, stock tracking and a web front-end.',
    tech: ['Python', 'SQL', 'HTML'],
    github: 'https://github.com/Shuhratkhon/pharmvault',
    demo: 'https://pharmvault-u5k0.onrender.com',
  },
  {
    id: 3,
    title: 'Game Reviews Analysis',
    description: 'Crawls Supercell game reviews from Google Play, finds topics and predicts sentiment.',
    tech: ['Python', 'Machine Learning'],
    github: 'https://github.com/Shuhratkhon/game_reviews_project',
    demo: null,
  },
  {
    id: 4,
    title: 'Solar System',
    description: 'Interactive 3D model of the solar system that you can rotate and explore.',
    tech: ['JavaScript', '3D'],
    github: 'https://github.com/Shuhratkhon/solar_system_project',
    demo: 'https://shuhratkhon.github.io/solar_system_project/',
  },
  {
    id: 5,
    title: 'Gachon University Works',
    description: 'All my course homework in one place: web programming weeks and machine learning tasks.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    github: 'https://github.com/Shuhratkhon/gachon_university_works',
    demo: 'https://shuhratkhon.github.io/gachon_university_works/',
  },
  {
    id: 6,
    title: 'Personal Portfolio',
    description: 'My personal website with my projects, skills and contact info.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Shuhratkhon/portfolio',
    demo: 'https://shuhratkhon.github.io/portfolio/',
  },
];

function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="chips">
        {tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="links">
        <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
        {demo ? (
          <a href={demo} target="_blank" rel="noreferrer">Live demo ↗</a>
        ) : (
          <span className="no-demo">no live demo</span>
        )}
      </div>
    </article>
  );
}

function ProjectList({ items }) {
  if (items.length === 0) return <p className="empty">No projects with this technology.</p>;
  return (
    <div className="grid">
      {items.map((p) => (
        <ProjectCard key={p.id} {...p} />
      ))}
    </div>
  );
}

function FilterBar({ options, selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by technology">
      {options.map((opt) => (
        <button
          key={opt}
          className={opt === selected ? 'active' : ''}
          aria-pressed={opt === selected}
          onClick={() => onSelect(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [selected, setSelected] = React.useState('All');

  // every technology that appears in at least one project, without repeats
  const allTech = ['All', ...new Set(projects.flatMap((p) => p.tech))];
  const shown = selected === 'All' ? projects : projects.filter((p) => p.tech.includes(selected));

  return (
    <>
      <header>
        <a className="back" href="../index.html">← Week 11</a>
        <h1>My projects</h1>
        <p>Six real repositories from my GitHub. Pick a technology to filter them.</p>
      </header>
      <FilterBar options={allTech} selected={selected} onSelect={setSelected} />
      <p className="count">Showing {shown.length} of {projects.length}</p>
      <ProjectList items={shown} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
