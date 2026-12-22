import { Fragment } from 'react'
import { splitRuby } from './ruby'

// 후리가나를 붙인 일본어. target(대사 속 단어)은 빈칸으로 가리거나 강조한다.
// phrases를 주면 그 단위로만 줄을 바꾼다. (자동 줄바꿈은 기기마다 달라 단어 중간이 끊긴다)
function JapaneseText({ text, ruby, target, blank = false, phrases }) {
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

  if (!phrases) return segments.map(render)

  let edge = 0
  return phrases.map(phrase => {
    const from = edge
    edge += phrase.length
    return (
      <Fragment key={from}>
        <span className="phrase">
          {segments.filter(segment => segment.start >= from && segment.start < from + phrase.length).map(render)}
        </span>
        <wbr />
      </Fragment>
    )
  })
}

export default JapaneseText
