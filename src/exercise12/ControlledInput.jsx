import { useState } from 'react'

export default function ControlledInput() {
  const [text, setText] = useState('')

  return (
    <div className="card">
      <h3>2. Controlled Input Field</h3>
      <p>Gõ nội dung, văn bản sẽ hiển thị theo thời gian thực bên dưới.</p>
      <input
        type="text"
        placeholder="Nhập gì đó..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p style={{ marginTop: 12 }}>
        Bạn đã nhập: <strong>{text}</strong>
      </p>
    </div>
  )
}
