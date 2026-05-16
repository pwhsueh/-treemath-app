import styles from './ScoreTracker.module.css'

export default function ScoreTracker({ score, total }) {
  return (
    <div className={styles.tracker}>
      得分：{score} / {total}
    </div>
  )
}
