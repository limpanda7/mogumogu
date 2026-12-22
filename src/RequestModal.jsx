import { useState } from 'react'
import RiceBall from './RiceBall'
import { sendFeedback } from './feedback'

const PLACEHOLDER = `어떤 애니가 보고 싶으세요?
왜 좋아하는지, 어떤 장면에서 울고 웃었는지 마음껏 들려주세요.

추천하고 싶은 명대사가 있으면 같이 알려주세요. 한국어로 적어도 괜찮아요!`

// 메일함에서 알아볼 수 있게 첫 줄을 제목으로 쓴다.
const toTitle = (text) => {
  const firstLine = text.split('\n')[0]
  return `[애니 신청] ${firstLine.length > 30 ? `${firstLine.slice(0, 30)}…` : firstLine}`
}

// 보고 싶은 애니 신청. 사연을 편하게 쓰도록 형식을 두지 않는다.
function RequestModal({ onClose }) {
  const [story, setStory] = useState('')
  const [status, setStatus] = useState('editing') // editing | sending | sent
  const isSending = status === 'sending'
  const close = () => !isSending && onClose()
  // 쓰던 내용이 바깥을 잘못 눌러 사라지지 않게 한다.
  const closeIfEmpty = () => !story && close()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const text = story.trim()
    if (!text || isSending) return
    setStatus('sending')
    try {
      await sendFeedback(toTitle(text), text)
      setStatus('sent')
    } catch (error) {
      console.error('애니 신청 오류:', error)
      setStatus('editing')
      alert('신청을 보내지 못했어요. 잠시 뒤 다시 시도해주세요.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="modal-overlay" onClick={close}>
        <div className="modal-content review-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
          <RiceBall size={96} mood="happy" />
          <h2>신청 완료!</h2>
          <p>들려주신 이야기는 꼼꼼히 읽고<br />다음 작품을 고를 때 참고할게요</p>
          <button onClick={close} className="ink-button primary">책장으로 돌아가기</button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay" onClick={closeIfEmpty}>
      <form
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-heading"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-header">
          <h2 id="request-heading">애니 신청하기</h2>
          <button type="button" className="modal-close-button" onClick={close} disabled={isSending} aria-label="닫기">×</button>
        </div>
        <div className="feedback-form-group">
          <textarea
            className="feedback-textarea"
            aria-labelledby="request-heading"
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder={PLACEHOLDER}
            rows={9}
            maxLength={2000}
            disabled={isSending}
          />
        </div>
        <button type="submit" className="ink-button primary" disabled={isSending || !story.trim()}>
          {isSending ? '보내는 중...' : '보내기'}
        </button>
      </form>
    </div>
  )
}

export default RequestModal
