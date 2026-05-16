import styles from './LessonNav.module.css'

export default function LessonNav({ lessons, activeId, onSelect }) {
  return (
    <div className={styles.nav}>
      {lessons.map(lesson => (
        <button
          key={lesson.id}
          className={`${styles.tab} ${activeId === lesson.id ? styles.active : ''}`}
          onClick={() => onSelect(lesson.id)}
        >
          {lesson.title}
        </button>
      ))}
    </div>
  )
}
