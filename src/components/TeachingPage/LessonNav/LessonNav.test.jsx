import { render, screen, fireEvent } from '@testing-library/react'
import LessonNav from './LessonNav'
import { LESSONS } from '../../../data/lessons'
import styles from './LessonNav.module.css'

describe('LessonNav', () => {
  test('renders a button for each lesson', () => {
    render(<LessonNav lessons={LESSONS} activeId="linear-both" onSelect={() => {}} />)
    LESSONS.forEach(l => {
      expect(screen.getByText(l.title)).toBeInTheDocument()
    })
  })

  test('active lesson button has active style', () => {
    render(<LessonNav lessons={LESSONS} activeId="linear-one" onSelect={() => {}} />)
    const btn = screen.getByText(LESSONS[1].title)
    expect(btn).toHaveClass(styles.active)
  })

  test('clicking a lesson button calls onSelect with lesson id', () => {
    const onSelect = vi.fn()
    render(<LessonNav lessons={LESSONS} activeId="linear-both" onSelect={onSelect} />)
    fireEvent.click(screen.getByText(LESSONS[2].title))
    expect(onSelect).toHaveBeenCalledWith(LESSONS[2].id)
  })
})
