import ReducerCounter from './ReducerCounter.jsx'
import QuestionBank from './QuestionBank.jsx'

export default function Exercise15() {
  return (
    <div>
      <h2 className="section-title">Exercise 15 — useReducer</h2>
      <p className="section-desc">
        2 bài thực hành: Counter dùng useReducer, và Question Bank (trắc nghiệm) quản lý state
        phức tạp bằng reducer.
      </p>
      <div style={{ display: 'grid', gap: 20 }}>
        <ReducerCounter />
        <QuestionBank />
      </div>
    </div>
  )
}
