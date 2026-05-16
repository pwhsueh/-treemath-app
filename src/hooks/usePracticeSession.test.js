import { renderHook, act } from '@testing-library/react'
import { usePracticeSession } from './usePracticeSession'
import { PROBLEMS } from '../data/problems'

describe('usePracticeSession', () => {
  test('initial state: first question loaded, phase is answering', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 5))
    expect(result.current.phase).toBe('answering')
    expect(result.current.currentIndex).toBe(0)
    expect(result.current.questions).toHaveLength(5)
    expect(result.current.score).toBe(0)
  })

  test('questions are a subset of PROBLEMS', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 5))
    result.current.questions.forEach(q => {
      expect(PROBLEMS.find(p => p.id === q.id)).toBeTruthy()
    })
  })

  test('submitAnswer with correct answer sets phase to feedback and increments score', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 5))
    const correctAnswer = String(result.current.questions[0].answer)
    act(() => { result.current.submitAnswer(correctAnswer) })
    expect(result.current.phase).toBe('feedback')
    expect(result.current.score).toBe(1)
    expect(result.current.lastAnswerCorrect).toBe(true)
  })

  test('submitAnswer with wrong answer sets phase to feedback and does not increment score', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 5))
    act(() => { result.current.submitAnswer('0') })
    expect(result.current.phase).toBe('feedback')
    expect(result.current.score).toBe(0)
    expect(result.current.lastAnswerCorrect).toBe(false)
  })

  test('nextQuestion advances currentIndex and resets phase to answering', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 5))
    act(() => { result.current.submitAnswer('0') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.currentIndex).toBe(1)
    expect(result.current.phase).toBe('answering')
  })

  test('after all questions answered, phase becomes complete', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 2))
    act(() => { result.current.submitAnswer('0') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('0') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.phase).toBe('complete')
  })

  test('restart resets to initial state', () => {
    const { result } = renderHook(() => usePracticeSession(PROBLEMS, 2))
    act(() => { result.current.submitAnswer('0') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('0') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.restart() })
    expect(result.current.phase).toBe('answering')
    expect(result.current.currentIndex).toBe(0)
    expect(result.current.score).toBe(0)
  })
})
