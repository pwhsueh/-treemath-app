import { useState } from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import { LESSONS } from './data/lessons'
import styles from './App.module.css'

export default function App() {
  const [activePage, setActivePage] = useState('teaching')
  const [activeLesson, setActiveLesson] = useState(LESSONS[0]?.id ?? null)

  function handleNavigate(page, lessonId) {
    setActivePage(page)
    if (lessonId) setActiveLesson(lessonId)
  }

  return (
    <div className={styles.layout}>
      <Sidebar
        activePage={activePage}
        activeLesson={activeLesson}
        lessons={LESSONS}
        onNavigate={handleNavigate}
      />
      <main className={styles.main}>
        <p>頁面：{activePage} | 課程：{activeLesson}</p>
      </main>
    </div>
  )
}
