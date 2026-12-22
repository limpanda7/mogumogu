import { useState, useEffect } from 'react'
import './App.css'
import HomePage from './HomePage'
import AnimationQuizPage from './AnimationQuizPage'
import ResultPage from './ResultPage'
import CompletedWordsPage from './CompletedWordsPage'
import SettingsPage from './SettingsPage'
import AppReviewModal from './AppReviewModal'
import TutorialModal from './TutorialModal'
import { getAnimationItems } from './lineItems'
import { createSession } from './lineQuiz'
import { shouldAskAppReview } from './spacedRepetition'
import { isTutorialSeen, markTutorialSeen } from './tutorial'

const SCREEN = { HOME: 'home', QUIZ: 'quiz', RESULT: 'result', COMPLETED: 'completed', SETTINGS: 'settings' }
const REVIEW_SHOWN_KEY = 'mogumogu_app_review_shown'

const getQuizCount = () => parseInt(localStorage.getItem('mogumogu_quiz_count'), 10) || 10
const needsReviewModal = () => !localStorage.getItem(REVIEW_SHOWN_KEY) && shouldAskAppReview()

function App() {
  const [screen, setScreen] = useState(SCREEN.HOME)
  const [animation, setAnimation] = useState(null)
  const [quizItems, setQuizItems] = useState([])
  const [showAppReviewModal, setShowAppReviewModal] = useState(needsReviewModal)
  const [showTutorial, setShowTutorial] = useState(() => !isTutorialSeen())

  // 단어를 충분히 학습했을 때 spacedRepetition에서 보내는 앱 리뷰 요청
  useEffect(() => {
    const handleShowAppReviewModal = () => setShowAppReviewModal(needsReviewModal())
    window.addEventListener('showAppReviewModal', handleShowAppReviewModal)
    return () => window.removeEventListener('showAppReviewModal', handleShowAppReviewModal)
  }, [])

  const goHome = () => setScreen(SCREEN.HOME)

  const handleSelectAnimation = (selected) => {
    setAnimation(selected)
    setQuizItems(createSession(getAnimationItems(selected.id), getQuizCount()))
    setScreen(SCREEN.QUIZ)
  }

  const closeTutorial = () => {
    setShowTutorial(false)
    markTutorialSeen()
    setScreen(SCREEN.HOME)
  }

  const closeAppReviewModal = () => {
    setShowAppReviewModal(false)
    localStorage.setItem(REVIEW_SHOWN_KEY, 'true')
  }

  return (
    <>
      {screen === SCREEN.HOME && (
        <HomePage
          onSelectAnimation={handleSelectAnimation}
          onShowCompletedWords={() => setScreen(SCREEN.COMPLETED)}
          onShowSettings={() => setScreen(SCREEN.SETTINGS)}
        />
      )}
      {screen === SCREEN.QUIZ && (
        <AnimationQuizPage
          quizItems={quizItems}
          animationName={animation.name}
          onComplete={() => setScreen(SCREEN.RESULT)}
          onBack={goHome}
        />
      )}
      {screen === SCREEN.RESULT && <ResultPage quizWords={quizItems} onBack={goHome} />}
      {screen === SCREEN.COMPLETED && <CompletedWordsPage onBack={goHome} />}
      {screen === SCREEN.SETTINGS && <SettingsPage onBack={goHome} onShowTutorial={() => setShowTutorial(true)} />}
      {showTutorial && <TutorialModal onClose={closeTutorial} />}
      {showAppReviewModal && !showTutorial && (
        <AppReviewModal onConfirm={closeAppReviewModal} onCancel={closeAppReviewModal} />
      )}
    </>
  )
}

export default App
