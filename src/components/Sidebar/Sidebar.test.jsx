import { render, screen, fireEvent } from '@testing-library/react'
import Sidebar from './Sidebar'
import { LESSONS } from '../../data/lessons'

describe('Sidebar', () => {
  const onNavigate = vi.fn()

  beforeEach(() => {
    onNavigate.mockClear()
  })

  test('renders all lesson titles', () => {
    render(<Sidebar activePage="teaching" activeLesson="linear-both" lessons={LESSONS} onNavigate={onNavigate} />)
    LESSONS.forEach(lesson => {
      expect(screen.getByText(lesson.title)).toBeInTheDocument()
    })
  })

  test('renders 練習題 link', () => {
    render(<Sidebar activePage="teaching" activeLesson="linear-both" lessons={LESSONS} onNavigate={onNavigate} />)
    expect(screen.getByText(/練習題/)).toBeInTheDocument()
  })

  test('clicking a lesson calls onNavigate with teaching page and lesson id', () => {
    render(<Sidebar activePage="teaching" activeLesson="linear-both" lessons={LESSONS} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByText(LESSONS[1].title))
    expect(onNavigate).toHaveBeenCalledWith('teaching', LESSONS[1].id)
  })

  test('clicking 練習題 calls onNavigate with practice page', () => {
    render(<Sidebar activePage="teaching" activeLesson="linear-both" lessons={LESSONS} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByText(/練習題/))
    expect(onNavigate).toHaveBeenCalledWith('practice', null)
  })
})
