import { useState } from 'react'
import JapaneseText from './JapaneseText'
import OptionScriptPicker from './OptionScriptPicker'
import RiceBall from './RiceBall'
import { getOptionScript, OPTION_SCRIPT } from './optionScript'
import { useSpeech } from './useSpeech'

const ANSWER = { text: '私', reading: 'わたし', korean: '나' }
const OTHERS = [
  { text: '猫', reading: 'ねこ', korean: '고양이' },
  { text: '水', reading: 'みず', korean: '물' },
  { text: '山', reading: 'やま', korean: '산' }
]
const rubyOf = ({ text, reading }) => [{ [text]: reading }]

function QuizDemo() {
  return (
    <div className="tutorial-quiz" aria-hidden="true">
      <div className="tutorial-bubble line-text" lang="ja">
        <JapaneseText text="私が来た!" ruby={[{ '来': 'き' }]} target="私" blank />
      </div>
      <p>내가 왔다!</p>
      <div className="tutorial-options" lang="ja">
        <span className="picked">わたし</span>
        <span>ねこ</span>
      </div>
    </div>
  )
}

function SpeechDemo({ speak }) {
  return (
    <div className="tutorial-speech">
      <button onClick={() => speak(ANSWER.reading)} className="answer-info answer-word">
        <RiceBall size={48} mood="happy" />
        <span className="answer-main">
          <b lang="ja"><JapaneseText text={ANSWER.text} ruby={rubyOf(ANSWER)} /></b> {ANSWER.korean}
        </span>
      </button>
      <div className="other-options">
        {OTHERS.map(word => (
          <button key={word.text} onClick={() => speak(word.reading)}>
            <b lang="ja"><JapaneseText text={word.text} ruby={rubyOf(word)} /></b>
            <span>{word.korean}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function ReviewDemo() {
  return (
    <ol className="tutorial-review" aria-label="복습 간격 예시">
      <li>5분</li>
      <li>1일</li>
      <li>5일</li>
      <li>10일</li>
    </ol>
  )
}

function ScriptDemo() {
  const [script, setScript] = useState(getOptionScript)
  return (
    <div className="tutorial-script">
      <OptionScriptPicker onChange={setScript} />
      <div className="tutorial-options" lang="ja">
        {[ANSWER, OTHERS[0]].map(word => (
          <span key={word.text}>{script === OPTION_SCRIPT.KANJI ? word.text : word.reading}</span>
        ))}
      </div>
    </div>
  )
}

const STEPS = [
  { title: '빈칸을 채워요', text: '한국어 뜻을 보고 빈칸에 들어갈 말을 골라요. 모르겠으면 "모르겠어요"를 눌러도 괜찮아요.', Demo: QuizDemo },
  { title: '누르면 발음이 나와요', text: '정답 화면의 단어는 모두 눌러볼 수 있어요. 틀린 보기도요. 지금 눌러보세요!', Demo: SpeechDemo },
  { title: '잊을 때쯤 다시 나와요', text: '맞힐수록 복습 간격이 길어져요. 표지에 "복습"이 뜨면 다시 풀 때예요.', Demo: ReviewDemo },
  { title: '보기 표기를 골라요', text: '히라가나와 한자 중 편한 쪽으로 풀어요. 기본은 히라가나이고, 설정에서 언제든 바꿀 수 있어요.', Demo: ScriptDemo }
]

function TutorialModal({ onClose }) {
  const [step, setStep] = useState(0)
  const { speak, stop } = useSpeech()
  const { title, text, Demo } = STEPS[step]
  const isLast = step === STEPS.length - 1

  const handleNext = () => {
    stop()
    if (isLast) onClose()
    else setStep(step + 1)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content tutorial" role="dialog" aria-modal="true" aria-labelledby="tutorial-title">
        <div className="tutorial-top">
          <span>사용법 {step + 1} / {STEPS.length}</span>
          {!isLast && <button onClick={() => { stop(); onClose() }}>건너뛰기</button>}
        </div>
        <div className="tutorial-demo"><Demo speak={speak} /></div>
        <h2 id="tutorial-title">{title}</h2>
        <p className="tutorial-text">{text}</p>
        <button onClick={handleNext} className="ink-button primary">{isLast ? '시작하기' : '다음'}</button>
      </div>
    </div>
  )
}

export default TutorialModal
