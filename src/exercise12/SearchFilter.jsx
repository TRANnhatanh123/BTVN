import { useState } from 'react'

const ITEMS = [
  'Apple',
  'Banana',
  'Cherry',
  'Grape',
  'Kiwi',
  'Mango',
  'Orange',
  'Peach',
  'Pineapple',
  'Strawberry',
]

export default function SearchFilter() {
  const [query, setQuery] = useState('')

  const filtered = ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="card">
      <h3>6. Search Filter</h3>
      <p>Gõ để lọc danh sách trái cây bên dưới theo từ khoá.</p>
      <input
        type="search"
        placeholder="Tìm kiếm..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul style={{ marginTop: 16 }}>
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
        {filtered.length === 0 && <p style={{ color: 'var(--muted)' }}>Không tìm thấy kết quả.</p>}
      </ul>
    </div>
  )
}
