import ThemeSwitcher from './ThemeSwitcher.jsx'
import DishesList from './DishesList.jsx'
import Cart from './Cart.jsx'
import { CartProvider } from './CartContext.jsx'

export default function Exercise14() {
  return (
    <div>
      <h2 className="section-title">Exercise 14 — useContext</h2>
      <p className="section-desc">
        Theme Switcher và ứng dụng Cart (giỏ hàng) dùng useContext. Cart tự động cập nhật số lượng
        và tổng giá trị theo thời gian thực nhờ CartContext.
      </p>
      <div style={{ display: 'grid', gap: 20 }}>
        <ThemeSwitcher />
        <div className="card">
          <h3>2 &amp; 3. Cart App (real-time count &amp; value)</h3>
          <p>
            DishesList và Cart cùng dùng CartContext để chia sẻ state giỏ hàng — không cần truyền
            props qua nhiều tầng component.
          </p>
          <CartProvider>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.5fr 1fr',
                gap: 20,
                alignItems: 'start',
              }}
            >
              <DishesList />
              <div className="card">
                <Cart />
              </div>
            </div>
          </CartProvider>
        </div>
      </div>
    </div>
  )
}
