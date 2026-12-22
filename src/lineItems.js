import { animations } from './data/animations/index.js'
import { particles } from './data/particles.js'
import { vocabulary, shuffleArray } from './vocabulary.js'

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

// 오답 후보: 같은 품사이면서 정답과 표기·읽기·뜻이 겹치지 않는 단어
export const getDistractors = (item) => {
  const excluded = new Set(item.exclude || [])
  return [...vocabulary, ...particles].filter(word =>
    word.partOfSpeech === item.partOfSpeech &&
    wordKey(word) !== wordKey(item) &&
    word.hiragana !== item.hiragana &&
    word.korean !== item.korean &&
    !excluded.has(wordKey(word))
  )
}

// matchScript: 한자로 보여줄 때 정답만 히라가나(또는 한자)라 티 나지 않도록
// 정답과 한자 유무가 같은 오답을 우선한다.
export const buildOptions = (item, matchScript = false) => {
  const distractors = shuffleArray(getDistractors(item))
  if (matchScript) {
    const differs = (word) => Number(Boolean(word.kanji) !== Boolean(item.kanji))
    distractors.sort((a, b) => differs(a) - differs(b))
  }
  const options = [item]
  const readings = new Set([item.hiragana])
  for (const word of distractors) {
    if (options.length === 4) break
    if (readings.has(word.hiragana)) continue
    readings.add(word.hiragana)
    options.push(word)
  }
  return shuffleArray(options)
}
