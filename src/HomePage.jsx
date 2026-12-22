import './App.css'
import { animations } from './data/animations'
import { getAnimationItems } from './lineItems'
import { getProgress } from './lineQuiz'
import { isInWebView } from './utils/webView'
import mogumoguIcon from './assets/mogumogu_icon.png'

function HomePage({ onSelectAnimation, onShowCompletedWords, onShowSettings }) {
  const isWeb = !isInWebView()

  return (
    <div className={`app home ${isWeb ? 'with-install-banner' : ''}`}>
      <div className="main-container main-centered page-enter">
        <div className="main-content">
          <h1 className="main-title">
            <span className="title-emoji">🍙</span>
            모구모구 초급 일본어
            <span className="title-emoji">🍙</span>
          </h1>
          <p className="main-subtitle">애니 명대사를 꼭꼭 씹어보세요!</p>

          <div className="animation-list">
            {animations.map((animation) => {
              const { learned, total, due } = getProgress(getAnimationItems(animation.id))
              return (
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
                      대사 {animation.lines.length}개 · 단어 {learned} / {total}
                      {due > 0 && <span className="animation-due-count">복습 {due}</span>}
                    </div>
                    <div className="animation-progress-bar">
                      <div className="animation-progress-fill" style={{ width: `${(learned / total) * 100}%` }} />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="home-menu">
            <button onClick={onShowCompletedWords} className="settings-button-bottom">📖 공부한 단어</button>
            <button onClick={onShowSettings} className="settings-button-bottom">⚙️ 설정</button>
          </div>
        </div>
      </div>
      {isWeb && (
        <a
          href="https://play.google.com/store/apps/details?id=com.mogumoguapp"
          target="_blank"
          rel="noopener noreferrer"
          className="app-install-banner"
        >
          <img src={mogumoguIcon} alt="모구모구 아이콘" className="app-install-icon" />
          <span className="app-install-text">모구모구 앱으로 공부하기 (안드로이드)</span>
        </a>
      )}
    </div>
  )
}

export default HomePage
