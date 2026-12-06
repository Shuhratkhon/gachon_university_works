// R3 - study guide: redirect so Back can't return to the form
// navigate('/success', { replace: true }) replaces the form's history entry
// instead of adding a new one. Here "Back" goes straight to Home.

const { MemoryRouter, Routes, Route, Link, useNavigate } = ReactRouterDOM;

function SignupForm() {
  const navigate = useNavigate();
  const [name, setName] = React.useState('');

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    navigate('/success', { replace: true, state: { name } });
  }

  return (
    <form onSubmit={submit}>
      <p style={{ margin: '0 0 4px' }}>📝 Sign up form</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" />
      <button type="submit">Submit</button>
    </form>
  );
}

function Success() {
  const navigate = useNavigate();
  return (
    <div>
      <p className="ok" style={{ margin: '0 0 4px' }}>✔ Signed up!</p>
      <button onClick={() => navigate(-1)}>← Back</button> <small>(goes to Home, not the form)</small>
    </div>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<p>🏠 Home · <Link to="/signup">Go to sign up</Link></p>} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </MemoryRouter>
  );
}

ReactDOM.createRoot(document.getElementById('r3')).render(<App />);
