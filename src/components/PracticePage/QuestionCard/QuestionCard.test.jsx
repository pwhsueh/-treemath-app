import { render, screen, fireEvent } from '@testing-library/react'
import QuestionCard from './QuestionCard'

const mcqProblem = {
  id: 'lb-01', type: 'linear-both', questionType: 'mcq',
  text: '測試選擇題？',
  options: ['9', '10', '11', '12'],
  answer: 11,
  explanation: '解析文字',
  animationParams: { mode: 'linear-both', length: 100, spacing: 10 },
}

const fillProblem = {
  id: 'lb-02', type: 'linear-both', questionType: 'fill',
  text: '測試填充題？',
  answer: 13,
  explanation: '解析文字',
  animationParams: { mode: 'linear-both', length: 60, spacing: 5 },
}

describe('QuestionCard MCQ', () => {
  test('renders question text', () => {
    render(<QuestionCard problem={mcqProblem} onSubmit={() => {}} />)
    expect(screen.getByText('測試選擇題？')).toBeInTheDocument()
  })

  test('renders all 4 options with 棵 suffix', () => {
    render(<QuestionCard problem={mcqProblem} onSubmit={() => {}} />)
    expect(screen.getByText('9 棵')).toBeInTheDocument()
    expect(screen.getByText('11 棵')).toBeInTheDocument()
  })

  test('clicking an option and submitting calls onSubmit with that value', () => {
    const onSubmit = vi.fn()
    render(<QuestionCard problem={mcqProblem} onSubmit={onSubmit} />)
    fireEvent.click(screen.getByText('11 棵'))
    fireEvent.click(screen.getByRole('button', { name: '確認答案' }))
    expect(onSubmit).toHaveBeenCalledWith('11')
  })

  test('confirm button is disabled until an option is selected', () => {
    render(<QuestionCard problem={mcqProblem} onSubmit={() => {}} />)
    expect(screen.getByRole('button', { name: '確認答案' })).toBeDisabled()
  })
})

describe('QuestionCard Fill', () => {
  test('renders a number input', () => {
    render(<QuestionCard problem={fillProblem} onSubmit={() => {}} />)
    expect(screen.getByRole('spinbutton')).toBeInTheDocument()
  })

  test('submitting with a number calls onSubmit', () => {
    const onSubmit = vi.fn()
    render(<QuestionCard problem={fillProblem} onSubmit={onSubmit} />)
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '13' } })
    fireEvent.click(screen.getByRole('button', { name: '確認答案' }))
    expect(onSubmit).toHaveBeenCalledWith('13')
  })

  test('shows validation error for non-number input', () => {
    render(<QuestionCard problem={fillProblem} onSubmit={() => {}} />)
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: 'abc' } })
    fireEvent.click(screen.getByRole('button', { name: '確認答案' }))
    expect(screen.getByText('請輸入數字')).toBeInTheDocument()
  })
})
