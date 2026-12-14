// M3 - toggle visibility with a boolean state

function Toggle() {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? 'Hide details ▲' : 'Show details ▼'}
      </button>
      {open && (
        <p style={{ background: '#1e293b', padding: 10, borderRadius: 8 }}>
          useState gives me a value and a function to change it. When I call the function,
          React draws the component again with the new value.
        </p>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m3')).render(<Toggle />);
