// M2 - video lecture challenge: shopping cart counter
// three items, - and + for each, the quantity can't go below 0,
// total = quantity x price (calculated while rendering, not stored in state)

const menu = [
  { id: 'kimbap', name: 'Kimbap', price: 3500 },
  { id: 'ramen', name: 'Ramen', price: 4000 },
  { id: 'juice', name: 'Orange juice', price: 2500 },
];

function ShoppingCounter() {
  const [qty, setQty] = React.useState({ kimbap: 0, ramen: 0, juice: 0 });

  function change(id, step) {
    setQty((old) => ({ ...old, [id]: Math.max(0, old[id] + step) }));
  }

  const total = menu.reduce((sum, item) => sum + item.price * qty[item.id], 0);

  return (
    <div>
      {menu.map((item) => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ width: 110 }}>{item.name}</span>
          <button onClick={() => change(item.id, -1)} disabled={qty[item.id] === 0}>-</button>
          <b style={{ width: 20, textAlign: 'center' }}>{qty[item.id]}</b>
          <button onClick={() => change(item.id, 1)}>+</button>
          <span style={{ color: '#5a6684' }}>{(item.price * qty[item.id]).toLocaleString()}₩</span>
        </div>
      ))}
      <p><b>Total: {total.toLocaleString()}₩</b></p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m2')).render(<ShoppingCounter />);
