import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import FeedbackPanel from './FeedbackPanel'

describe('FeedbackPanel', () => {
  test('shows "答對了！🎉" when isCorrect=true', () => {
    render(
      <FeedbackPanel
        isCorrect={true}
        correctAnswer={15}
        explanation="這是解釋"
        onNext={() => {}}
      />
    )
    expect(screen.getByText('答對了！🎉')).toBeInTheDocument()
  })

  test('shows "答錯了 😢" when isCorrect=false', () => {
    render(
      <FeedbackPanel
        isCorrect={false}
        correctAnswer={15}
        explanation="這是解釋"
        onNext={() => {}}
      />
    )
    expect(screen.getByText('答錯了 😢')).toBeInTheDocument()
  })

  test('shows explanation text', () => {
    const explanation = "這是詳細的解釋文字"
    render(
      <FeedbackPanel
        isCorrect={true}
        correctAnswer={15}
        explanation={explanation}
        onNext={() => {}}
      />
    )
    expect(screen.getByText(explanation)).toBeInTheDocument()
  })

  test('clicking "下一題" button calls onNext', () => {
    const onNext = vi.fn()
    render(
      <FeedbackPanel
        isCorrect={true}
        correctAnswer={15}
        explanation="這是解釋"
        onNext={onNext}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: /下一題/ }))
    expect(onNext).toHaveBeenCalled()
  })
})
