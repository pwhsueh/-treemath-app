import { useState } from 'react'
import styles from './QuestionCard.module.css'

export default function QuestionCard({ problem, onSubmit }) {
  const unit = problem.unit ?? '棵'
  const [selected, setSelected] = useState(null)
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit() {
    if (problem.questionType === 'mcq') {
      if (!selected) return
      onSubmit(selected)
    } else {
      if (inputValue === '' || isNaN(Number(inputValue))) {
        setError('請輸入數字')
        return
      }
      setError('')
      onSubmit(inputValue)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.questionText}>{problem.text}</div>

      {problem.questionType === 'mcq' && (
        <div className={styles.options}>
          {problem.options.map(opt => (
            <button
              key={opt}
              className={`${styles.option} ${selected === opt ? styles.selectedOption : ''}`}
              onClick={() => setSelected(opt)}
            >
              {opt} {unit}
            </button>
          ))}
        </div>
      )}

      {problem.questionType === 'fill' && (
        <div className={styles.fillArea}>
          <input
            type="number"
            className={styles.input}
            value={inputValue}
            onChange={e => { setInputValue(e.target.value); setError('') }}
            placeholder={`輸入${unit}數`}
          />
          {error && <span className={styles.error}>{error}</span>}
        </div>
      )}

      <button
        className={styles.submitBtn}
        onClick={handleSubmit}
        disabled={problem.questionType === 'mcq' && !selected}
      >
        確認答案
      </button>
    </div>
  )
}
