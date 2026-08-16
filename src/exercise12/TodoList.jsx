import { useState } from 'react'

export default function TodoList() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = (e) => {
    e.preventDefault()
    const value = input.trim()
    if (!value) return
    setTodos([...todos, { id: Date.now(), text: value }])
    setInput('')
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="card">
      <h3>4. Todo List</h3>
      <p>Thêm việc cần làm, xoá khi đã hoàn thành.</p>
      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder="Thêm todo mới..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn">
          Add
        </button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 0',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <span>{todo.text}</span>
            <button className="btn danger" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
        {todos.length === 0 && <p style={{ color: 'var(--muted)' }}>Chưa có todo nào.</p>}
      </ul>
    </div>
  )
}
