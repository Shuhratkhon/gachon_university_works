// E7 - rendering a list with keys
// every <li> gets a unique and stable key (the id), never the array index

const classmates = [
  { id: 'gc-01', name: 'Kim Jisoo', score: 92 },
  { id: 'gc-02', name: 'Aziz Karimov', score: 85 },
  { id: 'gc-03', name: 'Park Minjun', score: 78 },
  { id: 'gc-04', name: 'Laylo Rahimova', score: 96 },
];

function App() {
  return (
    <ol style={{ margin: 0 }}>
      {classmates.map((c) => (
        <li key={c.id}>
          {c.name} - <b>{c.score}</b> points
        </li>
      ))}
    </ol>
  );
}

ReactDOM.createRoot(document.getElementById('e7')).render(<App />);
