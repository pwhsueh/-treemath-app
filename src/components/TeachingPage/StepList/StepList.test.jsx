import { render, screen } from '@testing-library/react'
import StepList from './StepList'

test('renders all steps', () => {
  const steps = ['計算間隔數', '加一', '代入數字']
  render(<StepList steps={steps} />)
  steps.forEach(step => {
    expect(screen.getByText(step)).toBeInTheDocument()
  })
})

test('renders step numbers', () => {
  render(<StepList steps={['步驟甲', '步驟乙']} />)
  expect(screen.getByText('步驟 1')).toBeInTheDocument()
  expect(screen.getByText('步驟 2')).toBeInTheDocument()
})
