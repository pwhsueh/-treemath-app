import styles from './TeachingPage.module.css'
import { LESSONS } from '../../data/lessons'
import LessonNav from './LessonNav/LessonNav'
import FormulaCard from './FormulaCard/FormulaCard'
import StepList from './StepList/StepList'
import AnimationCanvas from './AnimationCanvas/AnimationCanvas'

export default function TeachingPage({ activeLesson, onLessonChange }) {
  const lesson = LESSONS.find(l => l.id === activeLesson) ?? LESSONS[0]

  return (
    <div className={styles.page}>
      <LessonNav lessons={LESSONS} activeId={activeLesson} onSelect={onLessonChange} />
      <div className={styles.content}>
        <h2 className={styles.title}>{lesson.title}</h2>
        <p className={styles.description}>{lesson.description}</p>
        <AnimationCanvas animationParams={lesson.animationParams} />
        <FormulaCard formula={lesson.formula} />
        <StepList steps={lesson.steps} />
        <p className={styles.example}>{lesson.example}</p>
      </div>
    </div>
  )
}
