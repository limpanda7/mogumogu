import { useState } from 'react'
import './App.css'
import JapaneseText from './JapaneseText'
import { allAnimationItems, wordKey } from './lineItems'
import { getAllWordsByInterval } from './spacedRepetition'
import { useSpeech } from './useSpeech'

function CompletedWordsPage({ onBack }) {
  // 복습주기별 그룹 (아직 풀지 않은 단어 제외)
  const [intervalGroups] = useState(() =>
    getAllWordsByInterval(allAnimationItems).filter(group => group.interval !== null)
  )
  const [selectedWord, setSelectedWord] = useState(null)
  const { speak } = useSpeech()

  const handleCardClick = (word) => {
    if (selectedWord === word) {
      setSelectedWord(null)
    } else {
      setSelectedWord(word)
      speak(word.hiragana)
    }
  }

  return (
    <div className="app">
      <div className="main-container page-enter">
        <div className="main-content" style={{ position: 'relative' }}>
          <button onClick={onBack} className="back-chevron-button">
            <span className="chevron-icon"></span>
          </button>
          <h1 className="main-title">
            <span className="title-emoji">🍙</span>
            공부한 단어
            <span className="title-emoji">🍙</span>
          </h1>
          <p className="hint-text">터치해서 뒤집어보세요!</p>

          {intervalGroups.length === 0 && <div className="empty-message">학습한 단어가 없습니다.</div>}
          {intervalGroups.map(group => (
            <div key={group.interval} style={{ marginBottom: '30px' }}>
              <h2 className="result-section-title" style={{ marginBottom: '15px' }}>
                {group.label} 복습 ({group.words.length}개)
              </h2>
              <div className="words-grid">
                {group.words.map(word => (
                  <div
                    key={word.quizId}
                    className={`word-card-container ${selectedWord === word ? 'flipped' : ''}`}
                    onClick={() => handleCardClick(word)}
                  >
                    <div className="word-card">
                      <div className="word-card-front">
                        <div className="word-card-kanji">{wordKey(word)}</div>
                      </div>
                      <div className="word-card-back">
                        <div className="word-card-kanji">
                          <JapaneseText text={wordKey(word)} ruby={word.exampleRuby} />
                        </div>
                        <div className="word-card-korean">{word.korean}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CompletedWordsPage
