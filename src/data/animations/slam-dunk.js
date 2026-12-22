export default {
  id: 'slam-dunk',
  name: '슬램덩크',
  nameJapanese: 'スラムダンク',
  cover: { color: '#3F62F2', ink: '#FFFFFF', art: 'ball' },
  lines: [
    {
      id: 'slam-dunk-001',
      japanese: '左手は 添えるだけ',
      phrases: '左手は |添えるだけ',
      korean: '왼손은 거들 뿐',
      character: '강백호',
      ruby: [{ '左': 'ひだり' }, { '手': 'て' }, { '添': 'そ' }],
      words: [
        { kanji: '左', hiragana: 'ひだり', korean: '왼쪽', partOfSpeech: 'noun', level: 'N5' },
        { kanji: '手', hiragana: 'て', korean: '손', partOfSpeech: 'noun', level: 'N5' },
        { kanji: '', hiragana: 'だけ', korean: '~만, ~뿐', partOfSpeech: 'particle', level: 'N5' }
      ]
    },
    {
      id: 'slam-dunk-002',
      japanese: '天才ですから',
      korean: '천재니까요',
      character: '강백호',
      ruby: [{ '天才': 'てんさい' }],
      words: [
        { kanji: '', hiragana: 'から', korean: '~니까', partOfSpeech: 'particle', level: 'N5' }
      ]
    },
    {
      id: 'slam-dunk-003',
      japanese: '君達は強い',
      phrases: '君達は|強い',
      korean: '자네들은 강하다',
      character: '안 감독',
      ruby: [{ '君': 'きみ' }, { '達': 'たち' }, { '強': 'つよ' }],
      words: [
        { kanji: '君', hiragana: 'きみ', korean: '너, 자네', partOfSpeech: 'pronoun', level: 'N4', exclude: ['あなた'] },
        { kanji: '強い', hiragana: 'つよい', korean: '강한', partOfSpeech: 'adjective', level: 'N5' }
      ]
    },
    {
      id: 'slam-dunk-005',
      japanese: 'あきらめの悪い男',
      phrases: 'あきらめの|悪い男',
      korean: '포기를 모르는 남자지',
      character: '정대만',
      ruby: [{ '悪': 'わる' }, { '男': 'おとこ' }],
      words: [
        { kanji: '悪い', hiragana: 'わるい', korean: '나쁜', partOfSpeech: 'adjective', level: 'N5' },
        { kanji: '男', hiragana: 'おとこ', korean: '남자', partOfSpeech: 'noun', level: 'N5', exclude: ['人'] }
      ]
    },
    {
      id: 'slam-dunk-006',
      japanese: 'あきらめたらそこで試合終了ですよ',
      phrases: 'あきらめたら|そこで|試合|終了ですよ',
      korean: '포기하면 그 순간이 바로 시합 종료예요',
      character: '안 감독',
      ruby: [{ '試合': 'しあい' }, { '終了': 'しゅうりょう' }],
      words: [
        { kanji: '', hiragana: 'そこ', korean: '거기, 그 시점', partOfSpeech: 'noun', level: 'N5', exclude: ['ここ', 'あそこ'] },
        { kanji: '試合', hiragana: 'しあい', korean: '시합', partOfSpeech: 'noun', level: 'N4' }
      ]
    },
    {
      id: 'slam-dunk-007',
      japanese: 'バスケがしたいです',
      phrases: 'バスケが|したいです',
      korean: '농구가 하고 싶어요',
      character: '정대만',
      ruby: [],
      words: [
        {
          kanji: '', hiragana: 'する', surface: 'したい', korean: '하다', partOfSpeech: 'verb', level: 'N5',
          surfaceKorean: '하고 싶다',
          choices: [
            { kanji: '食べたい', hiragana: 'たべたい', ruby: [{ '食': 'た' }], korean: '먹고 싶다' },
            { kanji: '飲みたい', hiragana: 'のみたい', ruby: [{ '飲': 'の' }], korean: '마시고 싶다' },
            { kanji: '寝たい', hiragana: 'ねたい', ruby: [{ '寝': 'ね' }], korean: '자고 싶다' }
          ]
        }
      ]
    },
    {
      id: 'slam-dunk-008',
      japanese: 'オレは今なんだよ',
      phrases: 'オレは|今なんだよ',
      korean: '난 지금입니다',
      character: '강백호',
      ruby: [{ '今': 'いま' }],
      words: [
        { kanji: '今', hiragana: 'いま', korean: '지금', partOfSpeech: 'adverb', level: 'N5' }
      ]
    }
  ]
}
