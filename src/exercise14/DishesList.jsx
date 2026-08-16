import dishesData from '../data/dishes.json'
import { useCart } from './CartContext.jsx'

export default function DishesList() {
  const { addToCart } = useCart()

  return (
    <div>
      <h4>Dishes</h4>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {dishesData.dishes.map((dish) => (
          <div
            key={dish.id}
            style={{
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 12,
              background: 'white',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{dish.name}</strong>
              {dish.label && (
                <span
                  style={{
                    fontSize: 11,
                    background: '#eef2ff',
                    color: 'var(--primary)',
                    padding: '2px 8px',
                    borderRadius: 999,
                  }}
                >
                  {dish.label}
                </span>
              )}
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', minHeight: 48 }}>{dish.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>${dish.price}</span>
              <button className="btn" onClick={() => addToCart(dish)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
