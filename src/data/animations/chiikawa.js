export default {
  id: 'chiikawa',
  name: '치이카와',
  nameJapanese: 'ちいかわ',
  cover: { color: '#A9DDF7', ink: '#17171C', art: 'flower' },
  lines: [
    {
      id: 'chiikawa-001',
      japanese: 'なんとかなれーッ!',
      phrases: 'なんとか|なれーッ!',
      korean: '어떻게든 돼라!',
      character: '하치와레',
      ruby: [],
      words: [
        {
          kanji: '', hiragana: 'なる', surface: 'なれ', korean: '되다', partOfSpeech: 'verb', level: 'N5',
          surfaceKorean: '되어라',
          choices: [
            { kanji: '行け', hiragana: 'いけ', ruby: [{ '行': 'い' }], korean: '가라' },
            { kanji: '飲め', hiragana: 'のめ', ruby: [{ '飲': 'の' }], korean: '마셔라' },
            { kanji: '待て', hiragana: 'まて', ruby: [{ '待': 'ま' }], korean: '기다려라' }
          ]
        }
      ]
    },
    {
      id: 'chiikawa-002',
      japanese: '「おやつ」…ってコト!?',
      phrases: '「おやつ」…|ってコト!?',
      korean: '"간식"…이라는 거야!?',
      character: '하치와레',
      ruby: [],
      words: [
        {
          kanji: '', hiragana: 'こと', surface: 'コト', korean: '것, 일', partOfSpeech: 'noun', level: 'N4',
          surfaceKorean: '것, 거',
          choices: [
            { kanji: '', hiragana: 'ヒト', ruby: [], korean: '사람' },
            { kanji: '', hiragana: 'トキ', ruby: [], korean: '때' },
            { kanji: '', hiragana: 'イエ', ruby: [], korean: '집' }
          ]
        }
      ]
    },
    {
      id: 'chiikawa-003',
      japanese: '泣いちゃった!!!',
      korean: '울어버렸다!!!',
      character: '하치와레',
      ruby: [{ '泣': 'な' }],
      words: [
        {
          kanji: '泣く', hiragana: 'なく', surface: '泣いちゃった', korean: '울다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '울어버렸다',
          choices: [
            { kanji: '食べちゃった', hiragana: 'たべちゃった', ruby: [{ '食': 'た' }], korean: '먹어버렸다' },
            { kanji: '寝ちゃった', hiragana: 'ねちゃった', ruby: [{ '寝': 'ね' }], korean: '자버렸다' },
            { kanji: '忘れちゃった', hiragana: 'わすれちゃった', ruby: [{ '忘': 'わす' }], korean: '잊어버렸다' }
          ]
        }
      ]
    },
    {
      id: 'chiikawa-004',
      japanese: '心がふたつある〜',
      phrases: '心が|ふたつある〜',
      korean: '마음이 두 개야~',
      character: '하치와레',
      ruby: [{ '心': 'こころ' }],
      words: [
        { kanji: '心', hiragana: 'こころ', korean: '마음', partOfSpeech: 'noun', level: 'N4' },
        {
          kanji: '', hiragana: 'ふたつ', korean: '둘, 두 개', partOfSpeech: 'noun', level: 'N5',
          choices: [
            { kanji: '', hiragana: 'ひとつ', ruby: [], korean: '하나, 한 개' },
            { kanji: '', hiragana: 'みっつ', ruby: [], korean: '셋, 세 개' },
            { kanji: '', hiragana: 'よっつ', ruby: [], korean: '넷, 네 개' }
          ]
        },
        { kanji: '', hiragana: 'ある', korean: '있다', partOfSpeech: 'verb', level: 'N5', exclude: ['いる'] }
      ]
    }
  ]
}
