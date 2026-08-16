import { useState } from 'react'

const COLORS = ['red', 'blue', 'green', 'yellow']

export default function ColorSwitcher() {
  const [color, setColor] = useState('red')

  return (
    <div className="card">
      <h3>5. Color Switcher</h3>
      <p>Chọn màu từ dropdown để đổi màu nền của khối bên dưới.</p>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        {COLORS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <div
        style={{
          marginTop: 16,
          height: 120,
          borderRadius: 8,
          backgroundColor: color,
          border: '1px solid var(--border)',
        }}
      />
    </div>
  )
}
