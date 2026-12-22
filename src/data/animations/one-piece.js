export default {
  id: 'one-piece',
  name: '원피스',
  nameJapanese: 'ワンピース',
  cover: { color: '#FFC629', ink: '#17171C', art: 'waves' },
  lines: [
    {
      id: 'one-piece-001',
      japanese: '遅い',
      korean: '느려.',
      character: '루피',
      ruby: [{ '遅': 'おそ' }],
      words: [
        { kanji: '遅い', hiragana: 'おそい', korean: '느린, 늦은', partOfSpeech: 'adjective', level: 'N5' }
      ]
    },
    {
      id: 'one-piece-002',
      japanese: 'おまえ、おれの仲間になれ',
      phrases: 'おまえ、|おれの|仲間に|なれ',
      korean: '너, 내 동료가 되라',
      character: '루피',
      ruby: [{ '仲間': 'なかま' }],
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
      id: 'one-piece-003',
      japanese: '何もなかった!',
      phrases: '何も|なかった!',
      korean: '아무일도 없었다!',
      character: '조로',
      ruby: [{ '何': 'なに' }],
      words: [
        { kanji: '何', hiragana: 'なに', korean: '무엇', partOfSpeech: 'pronoun', level: 'N5' },
        {
          kanji: '', hiragana: 'ない', surface: 'なかった', korean: '없다', partOfSpeech: 'adjective', level: 'N5',
          surfaceKorean: '없었다',
          choices: [
            { kanji: '', hiragana: 'よかった', ruby: [], korean: '좋았다' },
            { kanji: '強かった', hiragana: 'つよかった', ruby: [{ '強': 'つよ' }], korean: '강했다' },
            { kanji: '高かった', hiragana: 'たかかった', ruby: [{ '高': 'たか' }], korean: '높았다' }
          ]
        }
      ]
    },
    {
      id: 'one-piece-004',
      japanese: '人はいつ死ぬと思う?',
      phrases: '人は|いつ|死ぬと|思う?',
      korean: '사람이 언제 죽는다고 생각하나?',
      character: '닥터 히루루크',
      ruby: [{ '人': 'ひと' }, { '死': 'し' }, { '思': 'おも' }],
      words: [
        { kanji: '人', hiragana: 'ひと', korean: '사람', partOfSpeech: 'noun', level: 'N5', exclude: ['一人', '二人'] },
        { kanji: '', hiragana: 'いつ', korean: '언제', partOfSpeech: 'pronoun', level: 'N5' },
        { kanji: '死ぬ', hiragana: 'しぬ', korean: '죽다', partOfSpeech: 'verb', level: 'N5' },
        { kanji: '思う', hiragana: 'おもう', korean: '생각하다', partOfSpeech: 'verb', level: 'N4' }
      ]
    },
    {
      id: 'one-piece-005',
      japanese: '海賊王におれはなる!',
      phrases: '海賊王に|おれは|なる!',
      korean: '해적왕이 될 거야, 나는!',
      character: '루피',
      ruby: [{ '海賊王': 'かいぞくおう' }],
      words: [
        { kanji: '', hiragana: 'なる', korean: '되다', partOfSpeech: 'verb', level: 'N5', exclude: ['する'] }
      ]
    },
    {
      id: 'one-piece-006',
      japanese: '生きたい!',
      korean: '살고 싶어!',
      character: '로빈',
      ruby: [{ '生': 'い' }],
      words: [
        {
          kanji: '生きる', hiragana: 'いきる', surface: '生きたい', korean: '살다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '살고 싶다',
          choices: [
            { kanji: '食べたい', hiragana: 'たべたい', ruby: [{ '食': 'た' }], korean: '먹고 싶다' },
            { kanji: '寝たい', hiragana: 'ねたい', ruby: [{ '寝': 'ね' }], korean: '자고 싶다' },
            { kanji: '帰りたい', hiragana: 'かえりたい', ruby: [{ '帰': 'かえ' }], korean: '돌아가고 싶다' }
          ]
        }
      ]
    }
  ]
}
