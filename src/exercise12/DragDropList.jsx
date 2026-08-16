import { useState } from 'react'

const INITIAL_ITEMS = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']

export default function DragDropList() {
  const [items, setItems] = useState(INITIAL_ITEMS)
  const [draggingItem, setDraggingItem] = useState(null)

  const handleDragStart = (index) => {
    setDraggingItem(index)
  }

  const handleDragEnter = (index) => {
    if (draggingItem === null || draggingItem === index) return
    const newItems = [...items]
    const [moved] = newItems.splice(draggingItem, 1)
    newItems.splice(index, 0, moved)
    setDraggingItem(index)
    setItems(newItems)
  }

  const handleDragEnd = () => {
    setDraggingItem(null)
  }

  return (
    <div className="card">
      <h3>7. Drag and Drop List</h3>
      <p>Kéo và thả để sắp xếp lại thứ tự danh sách.</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li
            key={item}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            style={{
              padding: '10px 14px',
              marginBottom: 8,
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: draggingItem === index ? '#eef2ff' : 'white',
              cursor: 'grab',
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
