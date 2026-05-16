import { render, screen, fireEvent } from '@testing-library/react'
import SessionResult from './SessionResult'

describe('SessionResult', () => {
  test('renders "練習完成！" heading', () => {
    render(<SessionResult score={7} total={10} onRestart={() => {}} />)
    expect(screen.getByText('練習完成！')).toBeInTheDocument()
  })

  test('shows score summary text', () => {
    render(<SessionResult score={7} total={10} onRestart={() => {}} />)
    expect(screen.getByText('你答對了 7 題，共 10 題')).toBeInTheDocument()
  })

  test('clicking "再練一次" calls onRestart', () => {
    const onRestart = vi.fn()
    render(<SessionResult score={7} total={10} onRestart={onRestart} />)
    fireEvent.click(screen.getByRole('button', { name: '再練一次' }))
    expect(onRestart).toHaveBeenCalled()
  })
})
