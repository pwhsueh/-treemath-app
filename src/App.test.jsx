import { vi } from 'vitest'

vi.mock('./components/TeachingPage/AnimationCanvas/AnimationCanvas', () => ({
  default: () => <div data-testid="animation-canvas" />,
}))

import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { LESSONS } from './data/lessons'

describe('App', () => {
  test('renders Sidebar with lesson titles', () => {
    render(<App />)
    LESSONS.forEach(lesson => {
      expect(screen.getAllByText(lesson.title).length).toBeGreaterThan(0)
    })
  })

  test('renders TeachingPage by default', () => {
    render(<App />)
    expect(screen.getByTestId('animation-canvas')).toBeInTheDocument()
  })

  test('navigating to practice shows PracticePage', () => {
    render(<App />)
    fireEvent.click(screen.getByText(/練習題/))
    expect(screen.queryByTestId('animation-canvas')).not.toBeInTheDocument()
  })

  test('clicking a lesson in sidebar updates active lesson', () => {
    render(<App />)
    fireEvent.click(screen.getAllByText(LESSONS[1].title)[0])
    expect(screen.getByRole('heading', { name: LESSONS[1].title })).toBeInTheDocument()
  })
})
