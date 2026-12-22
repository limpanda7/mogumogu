import { splitRuby } from './ruby'

const PARTICLES = 'はがをにへでとのも'

// 후리가나를 붙인 일본어. target(대사 속 단어)은 빈칸으로 가리거나 강조한다.
function JapaneseText({ text, ruby, target, blank = false }) {
  const segments = splitRuby(text, ruby)
  const start = target ? text.indexOf(target) : -1
  const end = start === -1 ? -1 : start + target.length

  const render = (segment) => {
    const inTarget = segment.start >= start && segment.start < end
    if (inTarget && blank) {
      return segment.start === start
        ? <span key={segment.start} className="blank">____</span>
        : null
    }
    return segment.reading ? (
      <ruby key={segment.start} className={inTarget ? 'highlighted-word' : ''}>
        {segment.text}
        <rt className={inTarget ? 'highlighted-reading' : ''}>{segment.reading}</rt>
      </ruby>
    ) : (
      <span key={segment.start} className={inTarget ? 'highlighted-word' : ''}>{segment.text}</span>
    )
  }

  if (start === -1) return segments.map(render)

  // 단어 바로 뒤의 조사만 다음 줄로 떨어지지 않게 묶는다.
  const next = segments.find(segment => segment.start === end)
  const keepEnd = next?.text.length === 1 && PARTICLES.includes(next.text) ? end + 1 : end
  return (
    <>
      {segments.filter(segment => segment.start < start).map(render)}
      <span className="keep-together">
        {segments.filter(segment => segment.start >= start && segment.start < keepEnd).map(render)}
      </span>
      {segments.filter(segment => segment.start >= keepEnd).map(render)}
    </>
  )
}

export default JapaneseText
