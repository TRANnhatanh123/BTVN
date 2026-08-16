import { useCart } from './CartContext.jsx'

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, totalCount, totalValue } = useCart()

  return (
    <div>
      <h4>
        Cart ({totalCount} item{totalCount !== 1 ? 's' : ''})
      </h4>
      {cartItems.length === 0 && <p style={{ color: 'var(--muted)' }}>Giỏ hàng đang trống.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {cartItems.map((item) => (
          <li
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 0',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <span>
              {item.name} × {item.quantity}
            </span>
            <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              ${(item.quantity * parseFloat(item.price)).toFixed(2)}
              <button className="btn danger" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </span>
          </li>
        ))}
      </ul>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
        <strong>Total: ${totalValue.toFixed(2)}</strong>
        <button className="btn secondary" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  )
}
