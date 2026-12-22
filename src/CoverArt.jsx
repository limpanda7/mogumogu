// 작품 표지 그림. 원작 그림이나 로고 대신 단순한 도형만 쓴다.
const line = { stroke: '#17171C', strokeWidth: 4, strokeLinejoin: 'round' }

const ARTS = {
  ball: (
    <svg viewBox="0 0 160 130">
      <circle cx="92" cy="84" r="66" fill="#FF7A2F" {...line} />
      <path d="M92 18v132M26 84h132M46 37q38 47 0 94M138 37q-38 47 0 94" fill="none" {...line} />
    </svg>
  ),
  waves: (
    <svg viewBox="0 0 160 130" preserveAspectRatio="none">
      <path d="M-10 56q21-30 43 0t43 0 43 0 43 0 43 0v90H-10z" fill="#fff" {...line} />
      <path d="M-30 84q21-30 43 0t43 0 43 0 43 0 43 0v70H-30z" fill="#4C8DFF" {...line} />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 160 130">
      <path d="M104 14L52 76h30l-14 50 56-66H92z" fill="#FFD43B" {...line} />
    </svg>
  )
}

function CoverArt({ art }) {
  return <div className="cover-art" aria-hidden="true">{ARTS[art]}</div>
}

export default CoverArt
