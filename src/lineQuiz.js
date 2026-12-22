import { getWordMasteryData, isNewWord, isWordDueForReview, selectQuizWords } from './spacedRepetition'
import { shuffleArray } from './vocabulary'

// 같은 대사가 연달아 나오면 앞 문제에서 답이 보이므로 떨어뜨려 배치한다.
const spreadLines = (items) => {
  const groups = new Map()
  shuffleArray(items).forEach(item => {
    groups.set(item.line.id, [...(groups.get(item.line.id) || []), item])
  })
  const result = []
  while (result.length < items.length) {
    const lastLineId = result.at(-1)?.line.id
    const candidates = [...groups.values()].filter(group => group.length > 0)
    const others = candidates.filter(group => group[0].line.id !== lastLineId)
    // 많이 남은 대사부터 써야 끝에 같은 대사가 몰리지 않는다. (sort는 안정 정렬)
    const next = (others.length > 0 ? others : candidates).sort((a, b) => b.length - a.length)[0]
    result.push(next.pop())
  }
  return result
}

// 복습할 문제 + 새 문제. 둘 다 없으면 복습이 가까운 순으로 연습 문제를 낸다.
export const createSession = (items, count) => {
  const selected = selectQuizWords(items, count)
  if (selected.length > 0) return spreadLines(selected)
  const upcoming = [...items].sort(
    (a, b) => getWordMasteryData(a).nextReviewTime - getWordMasteryData(b).nextReviewTime
  )
  return spreadLines(upcoming.slice(0, count))
}

export const getProgress = (items) => ({
  total: items.length,
  learned: items.filter(item => getWordMasteryData(item).hasAnsweredCorrectly).length,
  due: items.filter(item => !isNewWord(item) && isWordDueForReview(item)).length
})
