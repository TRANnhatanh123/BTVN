import Counter from './Counter.jsx'
import ControlledInput from './ControlledInput.jsx'
import ToggleVisibility from './ToggleVisibility.jsx'
import TodoList from './TodoList.jsx'
import ColorSwitcher from './ColorSwitcher.jsx'
import SearchFilter from './SearchFilter.jsx'
import DragDropList from './DragDropList.jsx'

export default function Exercise12() {
  return (
    <div>
      <h2 className="section-title">Exercise 12 — useState</h2>
      <p className="section-desc">
        7 bài thực hành: Counter, Controlled Input, Toggle Visibility, Todo List, Color Switcher,
        Search Filter, Drag &amp; Drop List.
      </p>
      <div style={{ display: 'grid', gap: 20 }}>
        <Counter />
        <ControlledInput />
        <ToggleVisibility />
        <TodoList />
        <ColorSwitcher />
        <SearchFilter />
        <DragDropList />
      </div>
    </div>
  )
}
