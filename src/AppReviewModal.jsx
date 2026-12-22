import RiceBall from './RiceBall'

function AppReviewModal({ onConfirm, onCancel }) {
  // iOS/Android 감지
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  const isAndroid = /Android/.test(navigator.userAgent)
  
  // 앱스토어 링크 결정
  const getAppStoreLink = () => {
    if (isIOS) {
      // iOS 앱스토어 링크 (실제 링크로 교체 필요)
      return 'https://apps.apple.com/app/idYOUR_APP_ID'
    } else if (isAndroid) {
      return 'https://play.google.com/store/apps/details?id=com.mogumoguapp'
    }
    // 기본값 (안드로이드)
    return 'https://play.google.com/store/apps/details?id=com.mogumoguapp'
  }

  const handleConfirm = () => {
    const link = getAppStoreLink()
    window.open(link, '_blank', 'noopener,noreferrer')
    onConfirm()
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content review-modal" onClick={(e) => e.stopPropagation()}>
        <RiceBall size={96} mood="happy" />
        <h2>앱 리뷰 부탁드려요!</h2>
        <p>
          20문제를 완료하셨네요!<br />
          모구모구가 도움이 되셨다면<br />
          앱스토어에 리뷰를 남겨주세요
        </p>
        <button onClick={handleConfirm} className="ink-button primary">리뷰 남기기</button>
        <button onClick={onCancel} className="text-button">나중에</button>
      </div>
    </div>
  )
}

export default AppReviewModal
