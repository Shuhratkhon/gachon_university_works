// R2 - study guide: two URL parameters
// route: /products/:productId/reviews/:reviewId
// const { productId, reviewId } = useParams();
// both come as strings, so Number() before doing math with them.

const { MemoryRouter, Routes, Route, Link, useParams } = ReactRouterDOM;

function Review() {
  const { productId, reviewId } = useParams();
  return (
    <div style={{ background: '#1e293b', padding: 10, borderRadius: 8 }}>
      <p style={{ margin: 0 }}>Product <b>{productId}</b>, review <b>{reviewId}</b></p>
      <p style={{ margin: 0 }}>typeof productId: {typeof productId}</p>
      <p style={{ margin: 0 }}>Number(productId) + Number(reviewId) = {Number(productId) + Number(reviewId)}</p>
    </div>
  );
}

function App() {
  return (
    <MemoryRouter initialEntries={['/products/7/reviews/2']}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
        <Link to="/products/7/reviews/2">/products/7/reviews/2</Link>
        <Link to="/products/15/reviews/40">/products/15/reviews/40</Link>
      </nav>
      <Routes>
        <Route path="/products/:productId/reviews/:reviewId" element={<Review />} />
      </Routes>
    </MemoryRouter>
  );
}

ReactDOM.createRoot(document.getElementById('r2')).render(<App />);
