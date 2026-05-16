import styles from './Sidebar.module.css'

export default function Sidebar({ activePage, activeLesson, lessons, onNavigate }) {
  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>🌳 植樹學堂</div>
      <div className={styles.section}>
        <div className={styles.sectionLabel}>📚 教學單元</div>
        {lessons.map(lesson => (
          <button
            key={lesson.id}
            className={`${styles.lessonBtn} ${activePage === 'teaching' && activeLesson === lesson.id ? styles.active : ''}`}
            onClick={() => onNavigate('teaching', lesson.id)}
          >
            {lesson.title}
          </button>
        ))}
      </div>
      <div className={styles.divider} />
      <button
        className={`${styles.navBtn} ${activePage === 'practice' ? styles.active : ''}`}
        onClick={() => onNavigate('practice', null)}
      >
        ✏️ 練習題
      </button>
    </nav>
  )
}
