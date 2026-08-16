import { useReducer } from 'react'

const initialState = {
  questions: [
    {
      id: 1,
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
      answer: 'Canberra',
    },
    {
      id: 2,
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      answer: 'Mars',
    },
    {
      id: 3,
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      answer: 'Pacific',
    },
    {
      id: 4,
      question: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Mark Twain', 'Jane Austen'],
      answer: 'William Shakespeare',
    },
  ],
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
}

function quizReducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION':
      return { ...state, selectedOption: action.payload }
    case 'NEXT_QUESTION': {
      const current = state.questions[state.currentQuestion]
      const isCorrect = state.selectedOption === current.answer
      const nextIndex = state.currentQuestion + 1
      const isLastQuestion = nextIndex >= state.questions.length

      return {
        ...state,
        score: isCorrect ? state.score + 1 : state.score,
        currentQuestion: isLastQuestion ? state.currentQuestion : nextIndex,
        selectedOption: '',
        showScore: isLastQuestion,
      }
    }
    case 'RESTART_QUIZ':
      return {
        ...initialState,
        questions: state.questions,
      }
    default:
      throw new Error(`Unknown action type: ${action.type}`)
  }
}

export default function QuestionBank() {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  const { questions, currentQuestion, selectedOption, score, showScore } = state

  const handleOptionSelect = (option) => {
    dispatch({ type: 'SELECT_OPTION', payload: option })
  }

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' })
  }

  const handleRestartQuiz = () => {
    dispatch({ type: 'RESTART_QUIZ' })
  }

  return (
    <div className="card">
      <h3>2. Question Bank (useReducer)</h3>
      <p>Trắc nghiệm nhiều câu hỏi, quản lý toàn bộ state bằng một reducer duy nhất.</p>

      {showScore ? (
        <div>
          <p style={{ fontSize: 18 }}>
            Bạn đạt <strong>{score}</strong> / {questions.length} điểm!
          </p>
          <button className="btn" onClick={handleRestartQuiz}>
            Restart Quiz
          </button>
        </div>
      ) : (
        <div>
          <p style={{ color: 'var(--muted)' }}>
            Câu hỏi {currentQuestion + 1} / {questions.length}
          </p>
          <p style={{ fontWeight: 600 }}>{questions[currentQuestion].question}</p>
          <div style={{ display: 'grid', gap: 8 }}>
            {questions[currentQuestion].options.map((option) => (
              <label
                key={option}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  background: selectedOption === option ? '#eef2ff' : 'white',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => handleOptionSelect(option)}
                />
                {option}
              </label>
            ))}
          </div>
          <button
            className="btn"
            style={{ marginTop: 16 }}
            disabled={!selectedOption}
            onClick={handleNextQuestion}
          >
            {currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
          </button>
        </div>
      )}
    </div>
  )
}
