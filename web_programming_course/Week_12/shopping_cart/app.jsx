// Week 12 homework (Monday) - interactive shopping cart
// six products with name, price and a picture, add / remove buttons,
// quantity controls and a cart sidebar with the total.
// ShoppingCart owns the cart state. The cart is saved in localStorage,
// so it is still there after a refresh.

const PRODUCTS = [
  { id: 'p1', name: 'Gachon Hoodie', price: 39000, emoji: '🧥', color: '#dbe4ff' },
  { id: 'p2', name: 'Campus Tumbler', price: 15000, emoji: '🥤', color: '#ffe3e3' },
  { id: 'p3', name: 'Wireless Mouse', price: 22000, emoji: '🖱️', color: '#e3fafc' },
  { id: 'p4', name: 'Notebook Set', price: 8000, emoji: '📒', color: '#fff3bf' },
  { id: 'p5', name: 'USB-C Charger', price: 29000, emoji: '🔌', color: '#d3f9d8' },
  { id: 'p6', name: 'Desk Plant', price: 12000, emoji: '🪴', color: '#f3d9fa' },
];

const won = (n) => n.toLocaleString() + '₩';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('week12-cart')) || {};
  } catch {
    return {};
  }
}

function ProductCard({ product, inCart, onAdd }) {
  return (
    <article className="product">
      <div className="pic" style={{ background: product.color }} role="img" aria-label={product.name}>
        {product.emoji}
      </div>
      <h3>{product.name}</h3>
      <p className="price">{won(product.price)}</p>
      <button onClick={onAdd}>{inCart ? 'Add one more' : 'Add to cart'}</button>
    </article>
  );
}

function CartLine({ product, qty, onChange, onRemove }) {
  return (
    <li>
      <span className="line-name">{product.emoji} {product.name}</span>
      <span className="qty">
        <button onClick={() => onChange(-1)} aria-label={'One less ' + product.name}>-</button>
        <b>{qty}</b>
        <button onClick={() => onChange(1)} aria-label={'One more ' + product.name}>+</button>
      </span>
      <span className="line-total">{won(product.price * qty)}</span>
      <button className="remove" onClick={onRemove} aria-label={'Remove ' + product.name}>✕</button>
    </li>
  );
}

function ShoppingCart() {
  // cart looks like { p1: 2, p4: 1 } -> product id : quantity
  const [cart, setCart] = React.useState(loadCart);

  React.useEffect(() => {
    localStorage.setItem('week12-cart', JSON.stringify(cart));
  }, [cart]);

  function add(id) {
    setCart((old) => ({ ...old, [id]: (old[id] || 0) + 1 }));
  }

  function change(id, step) {
    setCart((old) => {
      const next = { ...old, [id]: old[id] + step };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }

  function remove(id) {
    setCart((old) => {
      const next = { ...old };
      delete next[id];
      return next;
    });
  }

  const lines = PRODUCTS.filter((p) => cart[p.id]);
  const itemCount = lines.reduce((sum, p) => sum + cart[p.id], 0);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const shipping = total === 0 || total >= 50000 ? 0 : 3000;

  return (
    <div className="layout">
      <section>
        <a className="back" href="../index.html">← Week 12</a>
        <h1>Campus Store</h1>
        <p className="sub">Free shipping over 50,000₩.</p>
        <div className="products">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} inCart={!!cart[p.id]} onAdd={() => add(p.id)} />
          ))}
        </div>
      </section>

      <aside className="cart" aria-label="Shopping cart">
        <h2>🛒 Cart ({itemCount})</h2>
        {lines.length === 0 ? (
          <p className="empty">Your cart is empty.</p>
        ) : (
          <ul>
            {lines.map((p) => (
              <CartLine
                key={p.id}
                product={p}
                qty={cart[p.id]}
                onChange={(step) => change(p.id, step)}
                onRemove={() => remove(p.id)}
              />
            ))}
          </ul>
        )}
        <div className="sum">
          <span>Subtotal</span><span>{won(total)}</span>
          <span>Shipping</span><span>{shipping === 0 ? 'free' : won(shipping)}</span>
          <b>Total</b><b>{won(total + shipping)}</b>
        </div>
        <button className="clear" onClick={() => setCart({})} disabled={lines.length === 0}>Empty cart</button>
      </aside>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ShoppingCart />);
