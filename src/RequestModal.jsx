import { useState } from 'react'
import RiceBall from './RiceBall'
import { sendFeedback } from './feedback'

// 보고 싶은 애니와 명대사 신청
function RequestModal({ onClose }) {
  const [animation, setAnimation] = useState('')
  const [quotes, setQuotes] = useState('')
  const [status, setStatus] = useState('editing') // editing | sending | sent
  const isSending = status === 'sending'
  const close = () => !isSending && onClose()
  // 쓰던 내용이 바깥을 잘못 눌러 사라지지 않게 한다.
  const closeIfEmpty = () => !animation && !quotes && close()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const name = animation.trim()
    if (!name || isSending) return
    setStatus('sending')
    try {
      await sendFeedback(`[애니 신청] ${name}`, `애니: ${name}\n\n명대사:\n${quotes.trim() || '(적지 않음)'}`)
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
          <p>보내주신 신청은<br />다음 작품을 고를 때 참고할게요</p>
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
          <label htmlFor="request-animation">보고 싶은 애니</label>
          <input
            id="request-animation"
            type="text"
            className="feedback-input"
            value={animation}
            onChange={(e) => setAnimation(e.target.value)}
            placeholder="예: 스파이 패밀리"
            maxLength={50}
            autoComplete="off"
            disabled={isSending}
          />
        </div>
        <div className="feedback-form-group">
          <label htmlFor="request-quotes">넣고 싶은 명대사 (선택)</label>
          <textarea
            id="request-quotes"
            className="feedback-textarea"
            value={quotes}
            onChange={(e) => setQuotes(e.target.value)}
            placeholder={'누가 한 말인지도 적어주면 좋아요\n한국어로 적어도 괜찮아요'}
            rows={4}
            maxLength={500}
            disabled={isSending}
          />
        </div>
        <button type="submit" className="ink-button primary" disabled={isSending || !animation.trim()}>
          {isSending ? '보내는 중...' : '신청 보내기'}
        </button>
      </form>
    </div>
  )
}

export default RequestModal
