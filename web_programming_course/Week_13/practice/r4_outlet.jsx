// R4 - study guide: <Outlet />
// Outlet goes inside the parent layout and marks the spot where the matching
// child route is drawn. The navbar and footer stay, only the middle changes.

const { MemoryRouter, Routes, Route, NavLink, Outlet } = ReactRouterDOM;

const linkStyle = ({ isActive }) => ({ fontWeight: isActive ? 700 : 400, color: isActive ? '#3b82f6' : '#94a3b8' });

function Layout() {
  return (
    <div style={{ border: '1px solid #334155', borderRadius: 8 }}>
      <nav style={{ display: 'flex', gap: 12, padding: 8, background: '#1e293b' }}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/courses" style={linkStyle}>Courses</NavLink>
        <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      </nav>
      <main style={{ padding: '6px 10px', minHeight: 40 }}>
        <Outlet />
      </main>
      <footer style={{ padding: 6, fontSize: 12, color: '#94a3b8', borderTop: '1px solid #334155' }}>© 2026 my layout footer</footer>
    </div>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<p>Home content</p>} />
          <Route path="courses" element={<p>Web Programming, Discrete Math, Machine Learning</p>} />
          <Route path="contact" element={<p>shuhratxonizatullayev@gmail.com</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

ReactDOM.createRoot(document.getElementById('r4')).render(<App />);
