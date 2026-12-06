// E2 - StudentCard (lab "fill in the blanks")
// It has to work like: <StudentCard name="Alice" id="20231234" major="CS" />
// then I added a second card with my own student id.

function StudentCard({ name, id, major }) {
  return (
    <div style={{ border: '1px solid #c9d1e6', borderRadius: 10, padding: '10px 14px', marginBottom: 10 }}>
      <h4 style={{ margin: '0 0 4px' }}>{name}</h4>
      <p style={{ margin: 0 }}>ID: {id}</p>
      <p style={{ margin: 0 }}>Major: {major}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <StudentCard name="Alice" id="20231234" major="CS" />
      <StudentCard name="Shuhratkhon Izatullaev" id="202537358" major="Computer Engineering" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e2')).render(<App />);
