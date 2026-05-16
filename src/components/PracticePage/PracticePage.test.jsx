import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import PracticePage from './PracticePage'

vi.mock('../../hooks/usePracticeSession')
import { usePracticeSession } from '../../hooks/usePracticeSession'

const baseQuestion = {
  id: 'q1',
  questionType: 'mcq',
  text: '測試題目',
  options: ['1', '2', '3', '4'],
  answer: 2,
  explanation: '解說',
}

const mockSession = {
  questions: [baseQuestion],
  currentIndex: 0,
  score: 0,
  phase: 'answering',
  lastAnswerCorrect: null,
  currentQuestion: baseQuestion,
  submitAnswer: vi.fn(),
  nextQuestion: vi.fn(),
  restart: vi.fn(),
}

beforeEach(() => {
  usePracticeSession.mockReturnValue(mockSession)
})

describe('PracticePage', () => {
  it('renders "植樹問題練習" heading', () => {
    render(<PracticePage />)
    expect(screen.getByRole('heading', { name: '植樹問題練習' })).toBeInTheDocument()
  })

  it('renders QuestionCard when phase is answering', () => {
    render(<PracticePage />)
    expect(screen.getByText('測試題目')).toBeInTheDocument()
  })

  it('renders FeedbackPanel when phase is feedback', () => {
    usePracticeSession.mockReturnValue({
      ...mockSession,
      phase: 'feedback',
      lastAnswerCorrect: true,
    })
    render(<PracticePage />)
    expect(screen.getByText('解說')).toBeInTheDocument()
  })

  it('renders SessionResult when phase is complete', () => {
    usePracticeSession.mockReturnValue({
      ...mockSession,
      phase: 'complete',
      score: 5,
    })
    render(<PracticePage />)
    expect(screen.getByText(/5/)).toBeInTheDocument()
  })
})
