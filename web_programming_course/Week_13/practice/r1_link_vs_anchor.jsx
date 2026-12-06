// R1 - study guide: <Link> or <a>?
// Link changes the URL with the History API and React only redraws the matching route,
// so state stays. A normal <a> makes the browser load a whole new page, so React
// starts from zero and the count is lost.
// (the demo uses MemoryRouter so it works inside this card)

const { MemoryRouter, Routes, Route, Link } = ReactRouterDOM;

function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <p>
      Count: <b>{count}</b> <button onClick={() => setCount(count + 1)}>+1</button>
    </p>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Counter />
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Home (Link)</Link>
        <Link to="/profile">Profile (Link)</Link>
        <a href="?reload#r1">Profile (plain &lt;a&gt;)</a>
      </nav>
      <Routes>
        <Route path="/" element={<p>🏠 Home page</p>} />
        <Route path="/profile" element={<p>👤 Profile page</p>} />
      </Routes>
    </MemoryRouter>
  );
}

ReactDOM.createRoot(document.getElementById('r1')).render(<App />);
