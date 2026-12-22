import { animations } from './data/animations/index.js'
import { particles } from './data/particles.js'
import { toReading } from './ruby.js'
import { vocabulary, shuffleArray } from './vocabulary.js'

const hasKanji = (text) => /\p{Script=Han}/u.test(text)

export const wordKey = (word) => word.kanji || word.hiragana

// 명대사 하나 × 단어 하나 = 퀴즈 한 문제
// 결과/공부한 단어 화면이 기존 단어 데이터와 같은 필드를 쓰므로 이름을 맞춘다.
const toItems = (animation) => animation.lines.flatMap(line =>
  line.words.map(word => ({
    ...word,
    quizId: `${line.id}:${wordKey(word)}`, // 학습 기록 키. 배포 후에는 바꾸지 않는다.
    surface: word.surface || wordKey(word), // 대사에 실제로 나온 형태
    exampleRuby: word.ruby || line.ruby, // 단어(기본형)용 후리가나
    line
  }))
)

const itemsByAnimation = new Map(animations.map(animation => [animation.id, toItems(animation)]))

export const getAnimationItems = (animationId) => itemsByAnimation.get(animationId) || []
export const allAnimationItems = [...itemsByAnimation.values()].flat()

// 오답 후보. 활용형 문제는 같은 활용형으로 직접 적은 choices를 쓰고,
// 나머지는 같은 품사이면서 정답과 표기·읽기·뜻이 겹치지 않는 단어를 고른다.
export const getDistractors = (item) => {
  if (item.choices) return item.choices.map(choice => ({ ...choice, exampleRuby: choice.ruby }))
  const excluded = new Set(item.exclude || [])
  return [...vocabulary, ...particles].filter(word =>
    word.partOfSpeech === item.partOfSpeech &&
    wordKey(word) !== wordKey(item) &&
    word.hiragana !== item.hiragana &&
    word.korean !== item.korean &&
    !excluded.has(wordKey(word))
  )
}

// 정답 보기는 기본형이 아니라 대사에 나온 형태 그대로 보여준다.
export const getAnswerOption = (item) => ({
  text: item.surface,
  reading: toReading(item.surface, item.line.ruby),
  ruby: item.line.ruby,
  korean: item.surfaceKorean || item.korean,
  isCorrect: true
})

// showKanji: 보기를 한자로 표시. 정답만 표기가 달라 티 나지 않도록
// 정답에 한자가 없으면 모두 히라가나로 보여주고, 있으면 한자가 있는 오답을 우선한다.
export const buildOptions = (item, showKanji = false) => {
  const useKanji = showKanji && hasKanji(item.surface)
  const distractors = shuffleArray(getDistractors(item))
  if (useKanji) distractors.sort((a, b) => hasKanji(wordKey(b)) - hasKanji(wordKey(a)))

  const options = [getAnswerOption(item)]
  const readings = new Set([options[0].reading])
  for (const word of distractors) {
    if (options.length === 4) break
    const reading = word.hiragana.split('／')[0] // 'なに／なん'처럼 읽기가 둘이면 첫 번째만
    if (readings.has(reading)) continue
    readings.add(reading)
    options.push({
      text: wordKey(word),
      reading,
      ruby: word.exampleRuby,
      korean: word.korean,
      isCorrect: false
    })
  }
  return shuffleArray(options).map(option => ({
    ...option,
    label: useKanji ? option.text : option.reading
  }))
}
