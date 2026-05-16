import { useReducer, useCallback } from 'react'

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, arr.length))
}

const initialState = (problems, count) => ({
  questions: pickRandom(problems, count),
  currentIndex: 0,
  score: 0,
  phase: 'answering', // 'answering' | 'feedback' | 'complete'
  lastAnswerCorrect: null,
  _problems: problems,
  _count: count,
})

function reducer(state, action) {
  switch (action.type) {
    case 'SUBMIT_ANSWER': {
      const current = state.questions[state.currentIndex]
      if (!current) return state
      const correct = Number(action.answer) === current.answer
      return {
        ...state,
        phase: 'feedback',
        score: correct ? state.score + 1 : state.score,
        lastAnswerCorrect: correct,
      }
    }
    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1
      const isComplete = nextIndex >= state.questions.length
      return {
        ...state,
        currentIndex: isComplete ? state.currentIndex : nextIndex,
        phase: isComplete ? 'complete' : 'answering',
        lastAnswerCorrect: null,
      }
    }
    case 'RESTART':
      return initialState(state._problems, state._count)
    default:
      return state
  }
}

export function usePracticeSession(problems, count = 10) {
  const [state, dispatch] = useReducer(reducer, null, () => initialState(problems, count))

  const submitAnswer = useCallback((answer) => {
    dispatch({ type: 'SUBMIT_ANSWER', answer })
  }, [])

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' })
  }, [])

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' })
  }, [])

  return {
    questions: state.questions,
    currentIndex: state.currentIndex,
    score: state.score,
    phase: state.phase,
    lastAnswerCorrect: state.lastAnswerCorrect,
    currentQuestion: state.questions[state.currentIndex],
    submitAnswer,
    nextQuestion,
    restart,
  }
}
