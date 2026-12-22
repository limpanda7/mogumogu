// 애니 명대사 데이터 검사. 사용: npm run check:data
import { animations } from '../src/data/animations/index.js'
import { getAnimationItems, getAnswerOption, getDistractors, wordKey } from '../src/lineItems.js'
import { getPhrases, getSpeech, splitRuby, toReading } from '../src/ruby.js'

const MAX_PHRASE = 11
const LEVELS = ['N5', 'N4']
const KANJI = /[\p{Script=Han}々]/u
const KANA = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u
const errors = []
const seenIds = new Set()

const checkId = (id) => {
  if (seenIds.has(id)) errors.push(`${id}: id가 중복됨`)
  seenIds.add(id)
}

for (const animation of animations) {
  checkId(animation.id)
  if (!animation.name || !animation.nameJapanese) errors.push(`${animation.id}: 이름이 비어 있음`)
  if (!animation.cover?.color || !animation.cover?.ink) errors.push(`${animation.id}: cover(표지 색)가 없음`)
  const texts = new Set()

  for (const line of animation.lines) {
    const fail = (message) => errors.push(`${line.id} "${line.japanese}": ${message}`)
    checkId(line.id)
    if (!line.id.startsWith(`${animation.id}-`)) fail(`id는 ${animation.id}- 로 시작해야 함`)
    if (!line.korean) fail('korean이 비어 있음')
    if (texts.has(line.japanese)) fail('같은 대사가 이미 있음. 기존 대사의 words에 추가할 것')
    texts.add(line.japanese)
    if (line.words.length === 0) fail('퀴즈 단어가 없음')

    const segments = splitRuby(line.japanese, line.ruby)
    const phrases = getPhrases(line)
    if (phrases.join('') !== line.japanese) fail(`phrases "${line.phrases}"가 대사와 다름`)
    if (toReading(getSpeech(line), line.ruby) !== toReading(line.japanese, line.ruby)) fail(`speech "${line.speech}"의 읽기가 대사와 다름`)
    let edge = 0
    for (const phrase of phrases) {
      if (phrase.trim().length > MAX_PHRASE) fail(`"${phrase}"가 너무 김. phrases에 | 로 끊을 위치를 적을 것`)
      if (segments.some(({ text, start }) => start < edge && edge < start + text.length)) fail(`phrases가 후리가나 묶음 중간을 끊음: "${phrase}"`)
      for (const word of line.words) {
        const start = line.japanese.indexOf(word.surface || word.kanji || word.hiragana)
        const length = (word.surface || word.kanji || word.hiragana).length
        if (start < edge && edge < start + length) fail(`phrases가 문제 단어 중간을 끊음: "${phrase}"`)
      }
      edge += phrase.length
    }
    for (const { text, reading } of segments) {
      if (!reading && KANJI.test(text)) fail(`"${text}"의 후리가나가 없음`)
    }
    for (const kanji of line.ruby.flatMap(Object.keys)) {
      if (!segments.some(segment => segment.reading && segment.text === kanji)) {
        fail(`ruby "${kanji}"가 대사에서 쓰이지 않음`)
      }
    }
  }

  for (const item of getAnimationItems(animation.id)) {
    const { line } = item
    const fail = (message) => errors.push(`${line.id} [${wordKey(item)}]: ${message}`)
    checkId(item.quizId)
    if (!LEVELS.includes(item.level)) fail(`level은 ${LEVELS.join('/')}만 가능 (현재 ${item.level})`)
    if (!item.korean) fail('korean이 비어 있음')
    if (!KANA.test(item.hiragana)) fail(`hiragana "${item.hiragana}"가 가나가 아님`)
    if (item.kanji) {
      const reading = toReading(item.kanji, item.exampleRuby)
      if (reading !== item.hiragana) fail(`후리가나(${reading})와 hiragana(${item.hiragana})가 다름`)
    }

    // 활용형 문제는 오답도 같은 활용형이어야 하므로 직접 적어야 한다.
    if (item.surface !== wordKey(item)) {
      if (!item.surfaceKorean) fail('활용형 뜻(surfaceKorean)이 비어 있음')
      if (!item.choices) fail(`활용형 "${item.surface}"의 오답(choices) 3개가 필요함`)
    }
    for (const choice of item.choices || []) {
      if (!choice.korean) fail(`오답 "${wordKey(choice)}"의 korean이 비어 있음`)
      if (!KANA.test(choice.hiragana) || toReading(wordKey(choice), choice.ruby) !== choice.hiragana) {
        fail(`오답 "${wordKey(choice)}"의 후리가나와 hiragana(${choice.hiragana})가 다름`)
      }
    }

    const count = line.japanese.split(item.surface).length - 1
    if (count !== 1) {
      fail(`surface "${item.surface}"가 대사에 ${count}번 나옴 (1번이어야 빈칸을 만들 수 있음)`)
    } else {
      const start = line.japanese.indexOf(item.surface)
      const end = start + item.surface.length
      const crosses = splitRuby(line.japanese, line.ruby).some(({ text, start: s }) =>
        [start, end].some(edge => s < edge && edge < s + text.length))
      if (crosses) fail('후리가나 묶음이 빈칸 경계에 걸침. ruby를 더 잘게 나눌 것')
    }

    const readings = new Set(getDistractors(item).map(word => word.hiragana))
    readings.delete(getAnswerOption(item).reading)
    if (readings.size < 3) fail(`오답 후보가 ${readings.size}개뿐임 (partOfSpeech 또는 choices 확인)`)
  }

  const items = getAnimationItems(animation.id)
  console.log(`${animation.name}: 대사 ${animation.lines.length}개, 문제 ${items.length}개`)
}

if (errors.length > 0) {
  console.error(`\n오류 ${errors.length}개\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log('데이터 이상 없음')
