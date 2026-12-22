export default {
  id: 'my-hero-academia',
  name: '나의 히어로 아카데미아',
  nameJapanese: 'ヒロアカ',
  cover: { color: '#FF86AE', ink: '#17171C', art: 'burst' },
  lines: [
    {
      id: 'my-hero-academia-001',
      japanese: '君はヒーローになれる',
      phrases: '君は|ヒーローに|なれる',
      korean: '너는 히어로가 될 수 있다',
      character: '올마이트',
      ruby: [{ '君': 'きみ' }],
      words: [
        { kanji: '君', hiragana: 'きみ', korean: '너, 자네', partOfSpeech: 'pronoun', level: 'N4', exclude: ['あなた'] },
        {
          kanji: '', hiragana: 'なる', surface: 'なれる', korean: '되다', partOfSpeech: 'verb', level: 'N5',
          surfaceKorean: '될 수 있다',
          choices: [
            { kanji: '行ける', hiragana: 'いける', ruby: [{ '行': 'い' }], korean: '갈 수 있다' },
            { kanji: '飲める', hiragana: 'のめる', ruby: [{ '飲': 'の' }], korean: '마실 수 있다' },
            { kanji: '話せる', hiragana: 'はなせる', ruby: [{ '話': 'はな' }], korean: '말할 수 있다' }
          ]
        }
      ]
    },
    {
      id: 'my-hero-academia-002',
      japanese: 'さらに向こうへ！PLUS ULTRA！',
      phrases: 'さらに|向こうへ！|PLUS ULTRA！',
      korean: '좀 더 먼 곳으로! PLUS ULTRA!',
      ruby: [{ '向': 'む' }],
      words: [
        { kanji: '向こう', hiragana: 'むこう', korean: '저편, 건너편', partOfSpeech: 'noun', level: 'N5', exclude: ['あちら', 'そちら', 'そっち'] }
      ]
    },
    {
      id: 'my-hero-academia-003',
      japanese: '私が来た！',
      phrases: '私が|来た！',
      korean: '내가 왔다!',
      character: '올마이트',
      ruby: [{ '私': 'わたし' }, { '来': 'き' }],
      words: [
        { kanji: '私', hiragana: 'わたし', korean: '나', partOfSpeech: 'pronoun', level: 'N5', exclude: ['自分'] },
        // 기본형은 읽는 법이 달라서(来た=きた, 来る=くる) 단어 전용 ruby를 둔다
        {
          kanji: '来る', hiragana: 'くる', surface: '来た', ruby: [{ '来': 'く' }], korean: '오다', partOfSpeech: 'verb', level: 'N5',
          surfaceKorean: '왔다',
          choices: [
            { kanji: '行った', hiragana: 'いった', ruby: [{ '行': 'い' }], korean: '갔다' },
            { kanji: '見た', hiragana: 'みた', ruby: [{ '見': 'み' }], korean: '봤다' },
            { kanji: '食べた', hiragana: 'たべた', ruby: [{ '食': 'た' }], korean: '먹었다' }
          ]
        }
      ]
    }
  ]
}
