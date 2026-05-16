import { render, screen } from '@testing-library/react'
import ScoreTracker from './ScoreTracker'

describe('ScoreTracker', () => {
  test('renders score and total correctly', () => {
    render(<ScoreTracker score={3} total={10} />)
    expect(screen.getByText('得分：3 / 10')).toBeInTheDocument()
  })

  test('updates when props change', () => {
    const { rerender } = render(<ScoreTracker score={3} total={10} />)
    expect(screen.getByText('得分：3 / 10')).toBeInTheDocument()
    rerender(<ScoreTracker score={5} total={10} />)
    expect(screen.getByText('得分：5 / 10')).toBeInTheDocument()
  })
})
