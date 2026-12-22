import './App.css'
import { animations } from './data/animations'
import { getAnimationItems } from './lineItems'
import { getProgress } from './lineQuiz'

function AnimationSelectPage({ onBack, onSelectAnimation }) {
  const animationCards = animations.map(animation => ({
    ...animation,
    progress: getProgress(getAnimationItems(animation.id))
  }))

  return (
    <div className="app">
      <div className="main-container main-centered page-enter">
        <div className="main-content">
          <div className="top-header">
            <button onClick={onBack} className="back-chevron-button">
              <span className="chevron-icon"></span>
            </button>
            <h1 className="main-title" style={{ flex: 1, textAlign: 'center', margin: 0 }}>
              애니메이션 명대사
            </h1>
            <div style={{ width: '40px' }}></div>
          </div>

          <div className="animation-list">
            {animationCards.map((animation) => (
              <button
                key={animation.id}
                onClick={() => onSelectAnimation(animation)}
                className="animation-card"
              >
                <div className="animation-card-content">
                  <div className="animation-name-row">
                    <div className="animation-name">{animation.name}</div>
                    <div className="animation-name-japanese">{animation.nameJapanese}</div>
                  </div>
                  <div className="animation-word-count">
                    대사 {animation.lines.length}개 · 단어 {animation.progress.learned} / {animation.progress.total}
                    {animation.progress.due > 0 && (
                      <span className="animation-due-count">복습 {animation.progress.due}</span>
                    )}
                  </div>
                  <div className="animation-progress-bar">
                    <div
                      className="animation-progress-fill"
                      style={{ width: `${(animation.progress.learned / animation.progress.total) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationSelectPage
