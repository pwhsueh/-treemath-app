import styles from './PracticePage.module.css'
import { usePracticeSession } from '../../hooks/usePracticeSession'
import { PROBLEMS } from '../../data/problems'
import QuestionCard from './QuestionCard/QuestionCard'
import FeedbackPanel from './FeedbackPanel/FeedbackPanel'
import ScoreTracker from './ScoreTracker/ScoreTracker'
import SessionResult from './SessionResult/SessionResult'

export default function PracticePage() {
  const {
    questions,
    score,
    phase,
    lastAnswerCorrect,
    currentQuestion,
    submitAnswer,
    nextQuestion,
    restart,
  } = usePracticeSession(PROBLEMS, 10)

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>植樹問題練習</h1>
      {phase === 'complete' ? (
        <SessionResult score={score} total={questions.length} onRestart={restart} />
      ) : (
        <>
          <ScoreTracker score={score} total={questions.length} />
          {phase === 'answering' && (
            <QuestionCard problem={currentQuestion} onSubmit={submitAnswer} />
          )}
          {phase === 'feedback' && (
            <FeedbackPanel
              isCorrect={lastAnswerCorrect}
              correctAnswer={currentQuestion?.answer}
              explanation={currentQuestion?.explanation}
              onNext={nextQuestion}
            />
          )}
        </>
      )}
    </div>
  )
}
