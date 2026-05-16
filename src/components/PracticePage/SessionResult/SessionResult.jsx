import styles from './SessionResult.module.css'

export default function SessionResult({ score, total, onRestart }) {
  return (
    <div className={styles.result}>
      <h1 className={styles.heading}>練習完成！</h1>
      <p className={styles.score}>你答對了 {score} 題，共 {total} 題</p>
      <button className={styles.button} onClick={onRestart}>
        再練一次
      </button>
    </div>
  )
}
