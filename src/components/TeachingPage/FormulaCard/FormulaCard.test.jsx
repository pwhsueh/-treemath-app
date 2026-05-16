import { render, screen } from '@testing-library/react'
import FormulaCard from './FormulaCard'

test('renders the formula text', () => {
  render(<FormulaCard formula="棵數 = 間隔數 + 1" />)
  expect(screen.getByText('棵數 = 間隔數 + 1')).toBeInTheDocument()
})

test('renders the formula label', () => {
  render(<FormulaCard formula="棵數 = 間隔數 + 1" />)
  expect(screen.getByText('公式卡')).toBeInTheDocument()
})
