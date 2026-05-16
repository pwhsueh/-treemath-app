import { vi } from 'vitest'

vi.mock('./AnimationCanvas/AnimationCanvas', () => ({
  default: () => <div data-testid="animation-canvas" />,
}))

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TeachingPage from './TeachingPage'
import { LESSONS } from '../../data/lessons'

describe('TeachingPage', () => {
  it('renders lesson title for the active lesson', () => {
    render(<TeachingPage activeLesson="linear-both" onLessonChange={() => {}} />)
    expect(screen.getByRole('heading', { name: '直線植樹（兩端都植）' })).toBeInTheDocument()
  })

  it('renders LessonNav with lesson button text', () => {
    render(<TeachingPage activeLesson="linear-both" onLessonChange={() => {}} />)
    expect(screen.getByRole('button', { name: '直線植樹（只植一端）' })).toBeInTheDocument()
  })

  it('renders formula card with 公式卡 label', () => {
    render(<TeachingPage activeLesson="linear-both" onLessonChange={() => {}} />)
    expect(screen.getByText('公式卡')).toBeInTheDocument()
  })

  it('calls onLessonChange with correct id when nav button is clicked', async () => {
    const user = userEvent.setup()
    const onLessonChange = vi.fn()
    render(<TeachingPage activeLesson="linear-both" onLessonChange={onLessonChange} />)
    await user.click(screen.getByRole('button', { name: '環形植樹' }))
    expect(onLessonChange).toHaveBeenCalledWith('circular')
  })
})
