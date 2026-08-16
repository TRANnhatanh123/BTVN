import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h3>1. Counter</h3>
      <p>Bấm nút để tăng số đếm lên 1 mỗi lần.</p>
      <p style={{ fontSize: 32, fontWeight: 700 }}>{count}</p>
      <button className="btn" onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  )
}
