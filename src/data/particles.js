// 오답 보기용 조사 (vocabulary.js에는 조사 품사가 없음)
export const particles = [
  { kanji: '', hiragana: 'から', korean: '~부터, ~니까' },
  { kanji: '', hiragana: 'まで', korean: '~까지' },
  { kanji: '', hiragana: 'だけ', korean: '~만, ~뿐' },
  { kanji: '', hiragana: 'より', korean: '~보다' },
  { kanji: '', hiragana: 'しか', korean: '~밖에' },
  { kanji: '', hiragana: 'ほど', korean: '~정도' }
].map(word => ({ ...word, partOfSpeech: 'particle' }))
