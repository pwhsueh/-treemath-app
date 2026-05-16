import styles from './FormulaCard.module.css'

export default function FormulaCard({ formula }) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>公式卡</div>
      <div className={styles.formula}>{formula}</div>
    </div>
  )
}
