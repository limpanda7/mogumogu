// check-speech.py용: 대사마다 한자를 하나씩 후리가나로 바꾼 문장을 만든다.
import { animations } from '../src/data/animations/index.js'
import { getSpeech, splitRuby } from '../src/ruby.js'

const pairs = animations.flatMap(({ id, lines }) => lines.flatMap(line => {
  const text = getSpeech(line)
  const segments = splitRuby(text, line.ruby)
  return segments.flatMap((segment, i) => segment.reading ? [{
    animation: id,
    label: `${line.id} ${segment.text}→${segment.reading}`,
    text,
    kana: segments.map((other, j) => (j === i ? other.reading : other.text)).join('')
  }] : [])
}))
console.log(JSON.stringify(pairs))
