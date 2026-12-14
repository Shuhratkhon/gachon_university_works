// E6 - ProductCard code challenge
// props: name, price (won), rating (0-5), inStock (true/false)
// bonus 1: rating as "4.5 / 5 stars"
// bonus 2: "Out of Stock" label when inStock is false

function ProductCard({ name, price, rating, inStock }) {
  const full = Math.floor(rating);
  const stars = '★'.repeat(full) + (rating % 1 >= 0.5 ? '⯪' : '') + '☆'.repeat(5 - Math.ceil(rating));

  return (
    <div style={{ border: '1px solid #334155', borderRadius: 10, padding: 12, opacity: inStock ? 1 : 0.55 }}>
      <b>{name}</b>
      <p style={{ margin: '4px 0' }}>{price.toLocaleString()}₩</p>
      <p style={{ margin: 0, color: '#facc15' }} aria-hidden="true">{stars}</p>
      <p style={{ margin: '2px 0 6px', fontSize: 13 }}>{rating} / 5 stars</p>
      {inStock ? (
        <span style={{ color: '#4ade80' }}>In stock</span>
      ) : (
        <span style={{ color: '#f87171', fontWeight: 700 }}>Out of Stock</span>
      )}
    </div>
  );
}

function App() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
      <ProductCard name="Gachon hoodie" price={39000} rating={4.5} inStock={true} />
      <ProductCard name="Laptop stand" price={27000} rating={4} inStock={true} />
      <ProductCard name="Noise-cancel headset" price={159000} rating={3.5} inStock={false} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e6')).render(<App />);
