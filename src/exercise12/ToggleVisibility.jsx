import { useState } from 'react'

export default function ToggleVisibility() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="card">
      <h3>3. Toggle Visibility</h3>
      <p>Ẩn/hiện đoạn văn bản khi bấm nút.</p>
      <button className="btn" onClick={() => setVisible((v) => !v)}>
        {visible ? 'Hide' : 'Show'}
      </button>
      {visible && <p style={{ marginTop: 12 }}>Xin chào! Đây là đoạn text được ẩn/hiện.</p>}
    </div>
  )
}
