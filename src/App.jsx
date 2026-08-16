import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Exercise12 from './exercise12/Exercise12.jsx'
import Exercise14 from './exercise14/Exercise14.jsx'
import Exercise15 from './exercise15/Exercise15.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>React Hooks Exercises</h1>
        <nav>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/exercise-12" className={({ isActive }) => (isActive ? 'active' : '')}>
            Exercise 12 · useState
          </NavLink>
          <NavLink to="/exercise-14" className={({ isActive }) => (isActive ? 'active' : '')}>
            Exercise 14 · useContext
          </NavLink>
          <NavLink to="/exercise-15" className={({ isActive }) => (isActive ? 'active' : '')}>
            Exercise 15 · useReducer
          </NavLink>
        </nav>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercise-12/*" element={<Exercise12 />} />
          <Route path="/exercise-14/*" element={<Exercise14 />} />
          <Route path="/exercise-15/*" element={<Exercise15 />} />
        </Routes>
      </main>
    </div>
  )
}
