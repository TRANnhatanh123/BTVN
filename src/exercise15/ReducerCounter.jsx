import { useReducer } from 'react'

const initialState = { count: 0 }

function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    case 'RESET':
      return { count: 0 }
    default:
      throw new Error(`Unknown action type: ${action.type}`)
  }
}

export default function ReducerCounter() {
  const [state, dispatch] = useReducer(counterReducer, initialState)

  return (
    <div className="card">
      <h3>1. Counter (useReducer)</h3>
      <p>Cùng bài Counter nhưng dùng useReducer thay vì useState.</p>
      <p style={{ fontSize: 32, fontWeight: 700 }}>{state.count}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" onClick={() => dispatch({ type: 'INCREMENT' })}>
          +
        </button>
        <button className="btn" onClick={() => dispatch({ type: 'DECREMENT' })}>
          -
        </button>
        <button className="btn secondary" onClick={() => dispatch({ type: 'RESET' })}>
          Reset
        </button>
      </div>
    </div>
  )
}
