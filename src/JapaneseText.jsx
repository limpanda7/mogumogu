import { splitRuby } from './ruby'

// 후리가나를 붙인 일본어. target(대사 속 단어)은 빈칸으로 가리거나 강조한다.
function JapaneseText({ text, ruby, target, blank = false }) {
  const start = target ? text.indexOf(target) : -1
  const end = start === -1 ? -1 : start + target.length

  return splitRuby(text, ruby).map(segment => {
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
  })
}

export default JapaneseText
