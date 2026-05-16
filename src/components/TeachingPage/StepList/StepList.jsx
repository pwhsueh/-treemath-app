import styles from './StepList.module.css'

export default function StepList({ steps }) {
  return (
    <div className={styles.list}>
      {steps.map((step, i) => (
        <div key={step} className={styles.step}>
          <span className={styles.number}>步驟 {i + 1}</span>
          <span>{step}</span>
        </div>
      ))}
    </div>
  )
}
