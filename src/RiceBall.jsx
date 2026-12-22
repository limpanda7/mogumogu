const FACES = {
  happy: (
    <>
      <path d="M36 50q5-7 10 0M62 50q5-7 10 0" fill="none" stroke="#17171C" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 57q8 12 16 0z" fill="#17171C" />
    </>
  ),
  think: (
    <>
      <circle cx="42" cy="49" r="4" fill="#17171C" />
      <circle cx="68" cy="49" r="4" fill="#17171C" />
      <path d="M50 60h9" stroke="#17171C" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  oops: (
    <>
      <path d="M36 45l8 5-8 5M72 45l-8 5 8 5" fill="none" stroke="#17171C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 63q3.5-5 7 0t7 0" fill="none" stroke="#17171C" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

// 주먹밥 마스코트. mood: happy(정답·인사) / think(문제) / oops(오답)
function RiceBall({ size, mood = 'happy' }) {
  return (
    <svg aria-hidden="true" className="rice-ball" width={size} height={size} viewBox="0 0 108 108">
      <path d="M54 6c9 0 14 6 20 16l24 44c8 16 0 32-18 32H28C10 98 2 82 10 66l24-44C40 12 45 6 54 6z" fill="#fff" stroke="#17171C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M34 98V74q0-4 4-4h32q4 0 4 4v24z" fill="#17171C" />
      {FACES[mood]}
      <circle cx="31" cy="60" r="5" fill="#FFB48A" />
      <circle cx="79" cy="60" r="5" fill="#FFB48A" />
    </svg>
  )
}

export default RiceBall
