import { useState, useEffect, useRef } from 'react'
import JapaneseText from './JapaneseText'
import RiceBall from './RiceBall'
import { BackButton } from './PageHeader'
import { buildOptions, wordKey } from './lineItems'
import { getOptionScript, OPTION_SCRIPT } from './optionScript'
import { ANSWER_TYPE, getAnswerType, getReviewIntervalMessage, isNewWord, isWordDueForReview, updateMasteryOnAnswer } from './spacedRepetition'
import { useSpeech } from './useSpeech'

// 대사가 길수록 말풍선 글자를 줄인다.
const getLineSize = (text) => {
  if (text.length <= 16) return 'short'
  return text.length <= 30 ? 'medium' : 'long'
}

function LineText({ item, blank }) {
  const { line } = item
  return (
    <div className={`line-text ${getLineSize(line.japanese)}`} lang="ja">
      <JapaneseText text={line.japanese} ruby={line.ruby} target={item.surface} blank={blank} />
    </div>
  )
}

function QuestionPanel({ item, mood, isReview }) {
  return (
    <section className="panel question-panel">
      {isReview && <span className="panel-tag">복습</span>}
      <div className="bubble">
        <LineText item={item} blank />
        <svg aria-hidden="true" className="bubble-tail" width="60" height="58" viewBox="0 0 60 58">
          <path d="M14 0c3 22-1 40-12 54C28 46 46 28 54 4" fill="#fff" stroke="#17171C" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="panel-mascot"><RiceBall mood={mood} /></div>
      <p className="panel-caption">{item.line.korean}</p>
    </section>
  )
}

// gaveUp: '모르겠어요'로 정답을 본 경우. 축하 연출 대신 차분하게 보여준다.
function AnswerPanel({ item, gaveUp, onSpeak }) {
  const { line } = item
  return (
    <section className={`panel answer-panel ${gaveUp ? 'gave-up' : ''}`}>
      {!gaveUp && (
        <svg aria-hidden="true" className="rice-grains" viewBox="0 0 346 370" preserveAspectRatio="none">
          <g fill="#fff" stroke="#17171C" strokeWidth="3">
            <ellipse cx="22" cy="96" rx="13" ry="7.5" transform="rotate(-35 22 96)" /><ellipse cx="12" cy="178" rx="13" ry="7.5" transform="rotate(20 12 178)" /><ellipse cx="30" cy="262" rx="13" ry="7.5" transform="rotate(65 30 262)" /><ellipse cx="16" cy="330" rx="13" ry="7.5" transform="rotate(-20 16 330)" /><ellipse cx="84" cy="352" rx="13" ry="7.5" transform="rotate(35 84 352)" /><ellipse cx="150" cy="24" rx="13" ry="7.5" transform="rotate(15 150 24)" /><ellipse cx="208" cy="14" rx="13" ry="7.5" transform="rotate(-40 208 14)" /><ellipse cx="300" cy="352" rx="13" ry="7.5" transform="rotate(-30 300 352)" /><ellipse cx="334" cy="276" rx="13" ry="7.5" transform="rotate(50 334 276)" /><ellipse cx="322" cy="200" rx="13" ry="7.5" transform="rotate(-15 322 200)" /><ellipse cx="338" cy="118" rx="13" ry="7.5" transform="rotate(30 338 118)" /><ellipse cx="226" cy="358" rx="13" ry="7.5" transform="rotate(10 226 358)" /><ellipse cx="92" cy="20" rx="13" ry="7.5" transform="rotate(70 92 20)" />
          </g>
        </svg>
      )}
      <div className="cloud">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M93.1 58.5A12.5 12.5 0 0 1 84.1 77.1A12.5 12.5 0 0 1 67.3 89.5A12.5 12.5 0 0 1 46.5 92.9A12.5 12.5 0 0 1 26.5 86.4A12.5 12.5 0 0 1 11.9 71.6A12.5 12.5 0 0 1 6.0 51.8A12.5 12.5 0 0 1 10.2 31.6A12.5 12.5 0 0 1 23.5 15.7A12.5 12.5 0 0 1 42.9 7.6A12.5 12.5 0 0 1 63.9 9.2A12.5 12.5 0 0 1 81.7 20.2A12.5 12.5 0 0 1 92.2 38.0A12.5 12.5 0 0 1 93.1 58.5z" fill="#fff" stroke="#17171C" strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <LineText item={item} />
      </div>
      <button onClick={onSpeak} className="speaker-button" aria-label="대사 다시 듣기">
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
          <path d="M3 9v6h4l5 5V4L7 9z" fill="currentColor" />
          <path d="M15.5 8.5q3 3.5 0 7M18 5.5q6 6.500 0 13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>
      {gaveUp
        ? <span className="stamp gave-up">기억하자!</span>
        : <span className="stamp" lang="ja">正解!</span>}
      <p className="panel-caption">
        {line.korean}
        {line.character && <small>{line.character}</small>}
      </p>
    </section>
  )
}

function Question({ item, isLast, speech, onNext }) {
  const { line } = item
  const [options] = useState(() => buildOptions(item, getOptionScript() === OPTION_SCRIPT.KANJI))
  const [isNew] = useState(() => isNewWord(item))
  const [isDue] = useState(() => isWordDueForReview(item))
  const [wrongKeys, setWrongKeys] = useState([])
  const [result, setResult] = useState(null) // { gaveUp, reviewMessage }
  const startTimeRef = useRef(0)
  const { speak, preload } = speech

  useEffect(() => {
    startTimeRef.current = Date.now()
    preload(line.japanese)
  }, [line, preload])

  const finish = (answerType, gaveUp) => {
    let reviewMessage = ''
    // 복습일 전에 연습으로 맞힌 문제는 간격을 늘리지 않는다.
    if (isNew || isDue || answerType === ANSWER_TYPE.WRONG) {
      const mastery = updateMasteryOnAnswer(item, answerType, null, !gaveUp)
      reviewMessage = getReviewIntervalMessage(mastery.currentInterval)
    }
    setResult({ gaveUp, reviewMessage })
    window.scrollTo(0, 0)
    speak(line.japanese)
  }

  const handleSelect = (option) => {
    if (option.isCorrect) {
      finish(wrongKeys.length > 0 ? ANSWER_TYPE.WRONG : getAnswerType(startTimeRef.current), false)
    } else {
      setWrongKeys(prev => [...prev, option.reading])
    }
  }

  if (!result) {
    return (
      <>
        <QuestionPanel item={item} mood={wrongKeys.length > 0 ? 'oops' : 'think'} isReview={!isNew && isDue} />
        <div className="options" lang="ja">
          {options.map(option => {
            const isWrong = wrongKeys.includes(option.reading)
            return (
              <button
                key={option.reading}
                onClick={() => handleSelect(option)}
                disabled={isWrong}
                className={`option ${isWrong ? 'wrong' : ''}`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
        <button onClick={() => finish(ANSWER_TYPE.WRONG, true)} className="text-button">모르겠어요</button>
      </>
    )
  }

  const answer = options.find(option => option.isCorrect)
  return (
    <>
      <AnswerPanel item={item} gaveUp={result.gaveUp} onSpeak={() => speak(line.japanese)} />
      <div className="answer-info">
        <button onClick={() => speak(answer.reading)} className="answer-word">
          <RiceBall size={52} mood={result.gaveUp ? 'think' : 'happy'} />
          <span>
            <span className="answer-main">
              <b lang="ja"><JapaneseText text={answer.text} ruby={answer.ruby} /></b> {answer.korean}
            </span>
            {item.surface !== wordKey(item) && (
              <span className="answer-base">기본형 <b lang="ja">{wordKey(item)}</b> {item.korean}</span>
            )}
          </span>
        </button>
        {result.reviewMessage && <span className="review-time">{result.reviewMessage}<br />복습</span>}
      </div>
      <div className="other-options">
        {options.filter(option => !option.isCorrect).map(option => (
          <button key={option.reading} onClick={() => speak(option.reading)}>
            <b lang="ja"><JapaneseText text={option.text} ruby={option.ruby} /></b>
            <span>{option.korean}</span>
          </button>
        ))}
      </div>
      <button onClick={onNext} className="ink-button primary next-button">{isLast ? '결과 보기' : '다음 대사'}</button>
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
      onComplete()
    } else {
      setCurrentIndex(currentIndex + 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="screen quiz-screen">
      <header className="quiz-header">
        <BackButton onClick={onBack} />
        <div className="quiz-progress">
          <div>
            <span>{animationName}</span>
            <span className="progress-text">{currentIndex + 1} / {quizItems.length}</span>
          </div>
          <div className="progress-cells" aria-hidden="true">
            {quizItems.map((item, index) => (
              <i key={item.quizId} className={index <= currentIndex ? 'filled' : ''} />
            ))}
          </div>
        </div>
      </header>

      {/* key로 문제마다 상태를 새로 시작 */}
      <Question
        key={quizItems[currentIndex].quizId}
        item={quizItems[currentIndex]}
        isLast={isLast}
        speech={speech}
        onNext={handleNext}
      />
    </div>
  )
}

export default AnimationQuizPage
