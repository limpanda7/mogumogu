export function BackButton({ onClick }) {
  return (
    <button onClick={onClick} className="back-button" aria-label="뒤로">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l-8 8 8 8" />
      </svg>
    </button>
  )
}

function PageHeader({ title, onBack }) {
  return (
    <header className="page-header">
      <BackButton onClick={onBack} />
      <h1>{title}</h1>
    </header>
  )
}

export default PageHeader
