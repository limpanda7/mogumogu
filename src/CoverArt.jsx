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
  burst: (
    <svg viewBox="0 0 160 130">
      <g transform="translate(80 74) scale(.84) translate(-84 -72)">
        <polygon points="156.0,72.0 127.3,83.6 140.1,104.4 116.1,104.1 119.4,133.3 94.3,110.4 84.0,151.0 74.1,109.0 46.8,136.5 53.2,102.8 27.3,104.7 39.6,83.9 15.6,72.0 44.3,61.4 16.5,33.1 57.2,45.2 45.7,5.6 73.1,31.3 84.0,5.1 96.0,27.4 117.2,14.4 114.1,41.9 149.9,33.9 120.6,62.2" fill="#fff" {...line} />
      <polygon points="129.8,72.0 104.7,78.7 119.7,97.9 98.4,91.8 95.9,108.7 84.0,98.4 71.8,109.4 70.0,91.3 47.6,98.4 63.5,78.7 38.8,72.0 61.5,64.7 52.0,48.7 68.5,50.7 72.1,35.5 84.0,47.3 97.5,30.4 96.8,54.4 121.2,45.0 105.8,64.9" fill="#FFD43B" {...line} />
      </g>
    </svg>
  )
}

function CoverArt({ art }) {
  return <div className="cover-art" aria-hidden="true">{ARTS[art]}</div>
}

export default CoverArt
