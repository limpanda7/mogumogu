import { useState, useEffect, useRef } from 'react'
import './App.css'
import JapaneseText from './JapaneseText'
import { buildOptions, wordKey } from './lineItems'
import { getOptionScript, OPTION_SCRIPT } from './optionScript'
import { ANSWER_TYPE, getAnswerType, getReviewIntervalMessage, isNewWord, isWordDueForReview, updateMasteryOnAnswer } from './spacedRepetition'
import { useSpeech } from './useSpeech'

function Question({ item, isLast, speech, onNext }) {
  const { line } = item
  const [showKanji] = useState(() => getOptionScript() === OPTION_SCRIPT.KANJI)
  const [options] = useState(() => buildOptions(item, showKanji))
  const [isNew] = useState(() => isNewWord(item))
  const [isDue] = useState(() => isWordDueForReview(item))
  const [wrongKeys, setWrongKeys] = useState([])
  const [flippedKeys, setFlippedKeys] = useState([])
  const [hasAnswered, setHasAnswered] = useState(false)
  const [reviewMessage, setReviewMessage] = useState('')
  const startTimeRef = useRef(0)
  const { speak, preload } = speech

  useEffect(() => {
    startTimeRef.current = Date.now()
    preload(line.japanese)
  }, [line, preload])

  const finish = (answerType, isCorrect) => {
    setHasAnswered(true)
    // 복습일 전에 연습으로 맞힌 문제는 간격을 늘리지 않는다.
    if (isNew || isDue || answerType === ANSWER_TYPE.WRONG) {
      const mastery = updateMasteryOnAnswer(item, answerType, null, isCorrect)
      setReviewMessage(getReviewIntervalMessage(mastery.currentInterval))
    }
    speak(line.japanese)
  }

  const handleSelect = (option) => {
    const key = wordKey(option)
    if (hasAnswered) {
      setFlippedKeys(prev => [...prev, key])
      speak(option.hiragana)
    } else if (option === item) {
      finish(wrongKeys.length > 0 ? ANSWER_TYPE.WRONG : getAnswerType(startTimeRef.current), true)
    } else {
      setWrongKeys(prev => [...prev, key])
    }
  }

  return (
    <>
      <div className="example-section line-section">
        {!hasAnswered && !isNew && isDue && <div className="review-badge">복습</div>}
        {hasAnswered && reviewMessage && <div className="review-badge">{reviewMessage} 복습</div>}
        {hasAnswered && (
          <button
            onClick={() => speak(line.japanese)}
            className="speaker-icon-button"
            aria-label="대사 발음 듣기"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" fill="currentColor"/>
            </svg>
          </button>
        )}
        <div className="example-japanese">
          <JapaneseText text={line.japanese} ruby={line.ruby} target={item.surface} blank={!hasAnswered} />
        </div>
        <div className="example-korean">
          {line.korean}
          {hasAnswered && line.character && <span className="line-character"> - {line.character}</span>}
        </div>
        {item.surface !== wordKey(item) && (
          <div className="base-form-hint">
            {hasAnswered ? `${item.surface} → 기본형 ${wordKey(item)}` : '빈칸에 들어갈 말의 기본형을 골라보세요'}
          </div>
        )}
      </div>

      <div className="options-section">
        <div className="options-container">
          {options.map(option => {
            const key = wordKey(option)
            const isCorrect = option === item
            const isFlipped = hasAnswered && (isCorrect || flippedKeys.includes(key))
            let buttonClass = 'option-button'
            if (hasAnswered && isCorrect) buttonClass += ' correct'
            if (!hasAnswered && wrongKeys.includes(key)) buttonClass += ' incorrect'

            return (
              <div key={key} className={`option-wrapper ${isFlipped ? 'flipped' : ''}`}>
                <div className="option-card-inner">
                  <div className="option-card-front">
                    <button onClick={() => handleSelect(option)} className={buttonClass}>
                      {showKanji ? key : option.hiragana}
                    </button>
                  </div>
                  <div
                    className={`option-card-back ${hasAnswered && isCorrect ? 'correct' : ''}`}
                    onClick={() => hasAnswered && speak(option.hiragana)}
                    style={{ cursor: hasAnswered ? 'pointer' : 'default' }}
                  >
                    <div className="option-word-info-content">
                      <span className="option-word-japanese">
                        <JapaneseText text={wordKey(option)} ruby={option.exampleRuby} />
                      </span>
                      <div className="option-word-korean">{option.korean}</div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="button-group">
        {hasAnswered ? (
          <button onClick={onNext} className="next-button full-width">
            {isLast ? '완료' : '다음 문제'}
          </button>
        ) : (
          <button onClick={() => finish(ANSWER_TYPE.WRONG, false)} className="dont-know-button">
            모르겠어요
          </button>
        )}
      </div>
    </>
  )
}

function AnimationQuizPage({ quizItems, animationName, onComplete, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const speech = useSpeech()
  const isLast = currentIndex === quizItems.length - 1

  const handleNext = () => {
    speech.stop()
    if (isLast) {
      onComplete(quizItems)
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  return (
    <div className="app">
      <div className="quiz-container page-enter">
        <div className="top-header">
          <button onClick={onBack} className="back-chevron-button">
            <span className="chevron-icon"></span>
          </button>
          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((currentIndex + 1) / quizItems.length) * 100}%` }}
              >
                <span className="progress-icon">🎬</span>
              </div>
            </div>
            <div className="progress-text">
              {currentIndex + 1} / {quizItems.length}
            </div>
          </div>
        </div>

        <div className="animation-title-header">
          <div className="animation-title-row">
            <div className="animation-title-name">{animationName}</div>
          </div>
        </div>

        {/* key로 문제마다 상태를 새로 시작 */}
        <Question
          key={quizItems[currentIndex].quizId}
          item={quizItems[currentIndex]}
          isLast={isLast}
          speech={speech}
          onNext={handleNext}
        />
      </div>
    </div>
  )
}

export default AnimationQuizPage
