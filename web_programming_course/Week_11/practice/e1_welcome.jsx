// E1 - my first component
// A component is just a function that returns JSX.
// I use it three times, so I get three separate copies from one function.

function Welcome() {
  return <p style={{ margin: '4px 0' }}>👋 Welcome to Gachon Web Programming!</p>;
}

function App() {
  return (
    <div>
      <Welcome />
      <Welcome />
      <Welcome />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e1')).render(<App />);
