// E5 - layout with props.children
// One Card wrapper, and whatever I put between <Card> and </Card> shows inside it.

function Card({ title, children }) {
  return (
    <section style={{ border: '2px solid #3158a5', borderRadius: 10, marginBottom: 12 }}>
      <h4 style={{ margin: 0, padding: '6px 12px', background: '#3158a5', color: '#fff' }}>{title}</h4>
      <div style={{ padding: '8px 12px' }}>{children}</div>
    </section>
  );
}

function App() {
  return (
    <div>
      <Card title="This week">
        <ul style={{ margin: 0 }}>
          <li>Components</li>
          <li>Props</li>
          <li>children</li>
        </ul>
      </Card>
      <Card title="Homework">
        <p style={{ margin: 0 }}>Make a portfolio gallery with a filter.</p>
      </Card>
      <Card title="Fun fact">
        <p style={{ margin: 0 }}>The same Card works for a list, a sentence or anything else.</p>
      </Card>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e5')).render(<App />);
