import JapaneseText from './JapaneseText'
import RiceBall from './RiceBall'
import { wordKey } from './lineItems'
import { getIntervalGroupsForDisplay } from './spacedRepetition'

function ResultPage({ quizWords, onBack }) {
  return (
    <div className="screen">
      <div className="greeting result-greeting">
        <RiceBall size={92} mood="happy" />
        <p>{quizWords.length}문제를 꼭꼭 씹었어!<br />잊기 전에 또 만나자.</p>
      </div>

      {getIntervalGroupsForDisplay(quizWords).map(group => (
        <section key={group.label} className="word-group">
          <h2>{group.label} 복습</h2>
          <ul>
            {group.words.map(word => (
              <li key={word.quizId}>
                <b lang="ja"><JapaneseText text={wordKey(word)} ruby={word.exampleRuby} /></b>
                <span>{word.korean}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <button onClick={onBack} className="ink-button primary">책장으로 돌아가기</button>
    </div>
  )
}

export default ResultPage
