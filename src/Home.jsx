import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h2>React Hooks Practice</h2>
      <p>
        Bộ bài tập thực hành 3 React Hook quan trọng: <strong>useState</strong>,{' '}
        <strong>useContext</strong> và <strong>useReducer</strong>. Chọn một bài để bắt đầu.
      </p>
      <div className="home-grid">
        <Link to="/exercise-12">
          <div className="card home-card">
            <h3>Exercise 12 — useState</h3>
            <p>
              Counter, Controlled Input, Toggle Visibility, Todo List, Color Switcher, Search
              Filter, Drag &amp; Drop List.
            </p>
          </div>
        </Link>
        <Link to="/exercise-14">
          <div className="card home-card">
            <h3>Exercise 14 — useContext</h3>
            <p>Theme Switcher và ứng dụng Giỏ hàng (Cart) dùng Context API.</p>
          </div>
        </Link>
        <Link to="/exercise-15">
          <div className="card home-card">
            <h3>Exercise 15 — useReducer</h3>
            <p>Counter dùng reducer và ứng dụng Question Bank (trắc nghiệm).</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
