import { useState } from 'react'
import JapaneseText from './JapaneseText'
import PageHeader from './PageHeader'
import RiceBall from './RiceBall'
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
    <div className="screen">
      <PageHeader title="공부한 단어" onBack={onBack} />

      {intervalGroups.length === 0 ? (
        <div className="greeting">
          <RiceBall size={92} mood="think" />
          <p>아직 공부한 단어가 없어.<br />명대사부터 풀어보자!</p>
        </div>
      ) : (
        <p className="page-hint">카드를 누르면 뜻과 발음이 나와요.</p>
      )}

      {intervalGroups.map(group => (
        <section key={group.interval} className="word-group">
          <h2>{group.label} 복습 <small>{group.words.length}개</small></h2>
          <div className="word-cards">
            {group.words.map(word => {
              const isOpen = selectedWord === word
              return (
                <button
                  key={word.quizId}
                  onClick={() => handleCardClick(word)}
                  className={`word-card ${isOpen ? 'open' : ''}`}
                  aria-expanded={isOpen}
                >
                  <b lang="ja">
                    {isOpen ? <JapaneseText text={wordKey(word)} ruby={word.exampleRuby} /> : wordKey(word)}
                  </b>
                  {isOpen && <span>{word.korean}</span>}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

export default CompletedWordsPage
