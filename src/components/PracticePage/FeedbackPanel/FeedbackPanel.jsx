import styles from './FeedbackPanel.module.css'

export default function FeedbackPanel({ isCorrect, correctAnswer, explanation, onNext }) {
  return (
    <div className={`${styles.panel} ${isCorrect ? styles.correct : styles.incorrect}`}>
      <div>
        {isCorrect ? (
          <span>答對了！🎉</span>
        ) : (
          <span>答錯了 😢</span>
        )}
      </div>

      {!isCorrect && (
        <div className={styles.answer}>
          正確答案：{correctAnswer} 棵
        </div>
      )}

      <div className={styles.explanation}>
        {explanation}
      </div>

      <button className={styles.button} onClick={onNext}>
        下一題 →
      </button>
    </div>
  )
}
