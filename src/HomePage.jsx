import { useState } from 'react'
import CoverArt from './CoverArt'
import OrderModal from './OrderModal'
import RequestModal from './RequestModal'
import RiceBall from './RiceBall'
import { getOrderedAnimations, saveAnimationOrder } from './animationOrder'
import { allAnimationItems, getAnimationItems } from './lineItems'
import { getProgress } from './lineQuiz'
import { isInWebView } from './utils/webView'

function AnimationCover({ animation, onClick }) {
  const { learned, total, due } = getProgress(getAnimationItems(animation.id))
  const { color, ink, art } = animation.cover

  return (
    <button onClick={onClick} className="cover" style={{ background: color, color: ink }}>
      <CoverArt art={art} />
      <span className="cover-title">{animation.name}</span>
      {learned === total && <span className="cover-stamp">완독</span>}
      {due > 0 && <span className="cover-due">복습 {due}</span>}
      <span className="cover-label">
        <span className="cover-meta">
          <span lang="ja">{animation.nameJapanese}</span>
          <span className="cover-count">{learned}/{total}</span>
        </span>
        <span className="cover-bar"><i style={{ width: `${(learned / total) * 100}%` }} /></span>
      </span>
    </button>
  )
}

function HomePage({ onSelectAnimation, onShowCompletedWords, onShowSettings }) {
  const { learned, total } = getProgress(allAnimationItems)
  const [showRequest, setShowRequest] = useState(false)
  const [animations, setAnimations] = useState(getOrderedAnimations)
  const [showOrder, setShowOrder] = useState(false)

  const handleReorder = (ordered) => {
    setAnimations(ordered)
    saveAnimationOrder(ordered)
  }

  return (
    <div className="screen home-screen">
      <header className="home-header">
        <h1>모구모구</h1>
        <span className="word-count">단어 {learned} / {total}</span>
      </header>

      <div className="greeting">
        <RiceBall size={92} mood="happy" />
        <p>오늘은 어떤 명대사를<br />꼭꼭 씹어볼까?</p>
      </div>

      <button onClick={() => setShowOrder(true)} className="order-open">순서 바꾸기</button>

      <div className="covers">
        {animations.map(animation => (
          <AnimationCover key={animation.id} animation={animation} onClick={() => onSelectAnimation(animation)} />
        ))}
        <button onClick={() => setShowRequest(true)} className="cover-request">
          <span className="cover-request-plus" aria-hidden="true">+</span>
          보고 싶은 애니<br />신청하기
        </button>
      </div>

      {!isInWebView() && (
        <a
          href="https://play.google.com/store/apps/details?id=com.mogumoguapp"
          target="_blank"
          rel="noopener noreferrer"
          className="app-install-banner"
        >
          모구모구 앱으로 공부하기 (안드로이드)
        </a>
      )}

      <nav className="home-nav">
        <button onClick={onShowCompletedWords}>공부한 단어</button>
        <button onClick={onShowSettings}>설정</button>
      </nav>

      {showOrder && (
        <OrderModal animations={animations} onChange={handleReorder} onClose={() => setShowOrder(false)} />
      )}
      {showRequest && <RequestModal onClose={() => setShowRequest(false)} />}
    </div>
  )
}

export default HomePage
