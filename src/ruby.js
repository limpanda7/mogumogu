// 후리가나 처리. ruby 형식: [{ '必': 'かなら' }, { '勝利': 'しょうり' }]

// 텍스트를 { text, reading, start } 조각으로 나눈다. (긴 한자 우선 매칭)
export const splitRuby = (text, ruby = []) => {
  const entries = ruby
    .flatMap(entry => Object.entries(entry))
    .sort((a, b) => b[0].length - a[0].length)
  const segments = []
  let index = 0
  while (index < text.length) {
    const match = entries.find(([kanji]) => text.startsWith(kanji, index))
    const part = match ? match[0] : text[index]
    segments.push({ text: part, reading: match ? match[1] : null, start: index })
    index += part.length
  }
  return segments
}

// 후리가나를 적용한 읽기 전체
export const toReading = (text, ruby) =>
  splitRuby(text, ruby).map(segment => segment.reading ?? segment.text).join('')

// 음성으로 읽을 텍스트. 한자를 잘못 읽는 대사는 speech에 그 부분만 히라가나로 적는다.
export const getSpeech = (line) => line.speech || line.japanese

// 대사를 줄바꿈해도 되는 단위로 나눈다. phrases 형식: '心は|どこまでも|強く|なれる'
export const getPhrases = (line) => (line.phrases || line.japanese).split('|')
