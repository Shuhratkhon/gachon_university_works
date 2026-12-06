// Week 13 practice challenge - course catalog with React Router
// routes: /  /courses  /courses/:id  /about  and a 404 page with a link home.
// bonus: the navbar highlights the active link (NavLink).
// I use HashRouter so it works on GitHub Pages without a server.

const { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } = ReactRouterDOM;

const COURSES = [
  { id: 'web101', title: 'Web Programming', professor: 'Prof. Toshpulatov', credits: 3, about: 'HTML, CSS, JavaScript and finally React.' },
  { id: 'dm201', title: 'Discrete Mathematics', professor: 'Prof. Lee', credits: 3, about: 'Sets, functions, matrices, number theory and graphs.' },
  { id: 'ml301', title: 'Machine Learning', professor: 'Prof. Kim', credits: 3, about: 'Regression, classification, PCA and ensembles.' },
  { id: 'db202', title: 'Database Systems', professor: 'Prof. Park', credits: 3, about: 'ER diagrams, SQL and normalization.' },
  { id: 'eng105', title: 'Academic English', professor: 'Prof. Smith', credits: 2, about: 'Reading, writing and presenting in English.' },
];

function Layout() {
  return (
    <>
      <header>
        <Link to="/" className="logo">📚 Gachon Courses</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer><a href="../index.html">← back to Week 13</a></footer>
    </>
  );
}

function Home() {
  return (
    <section>
      <h1>Welcome!</h1>
      <p>This semester I take {COURSES.length} courses. Open the catalog to see them.</p>
      <Link className="button" to="/courses">See all courses →</Link>
    </section>
  );
}

function Courses() {
  return (
    <section>
      <h1>All courses</h1>
      <ul className="course-list">
        {COURSES.map((c) => (
          <li key={c.id}>
            <Link to={'/courses/' + c.id}>
              <b>{c.title}</b>
              <span>{c.professor} · {c.credits} credits</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CourseDetail() {
  const { id } = useParams();
  const course = COURSES.find((c) => c.id === id);

  if (!course) return <NotFound />; // unknown id -> same 404 page

  return (
    <section>
      <Link to="/courses">← All courses</Link>
      <h1>{course.title}</h1>
      <p><b>Code:</b> {course.id.toUpperCase()}</p>
      <p><b>Professor:</b> {course.professor}</p>
      <p><b>Credits:</b> {course.credits}</p>
      <p>{course.about}</p>
    </section>
  );
}

function About() {
  return (
    <section>
      <h1>About</h1>
      <p>A small single-page app made for the Week 13 React Router practice. Every page shares one layout and only the middle part changes.</p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="notfound">
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <Link className="button" to="/">Go home</Link>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
