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
      id: 'slam-dunk-004',
      japanese: '必ず勝利する!',
      phrases: '必ず|勝利する!',
      korean: '반드시 승리한다!',
      ruby: [{ '必': 'かなら' }, { '勝利': 'しょうり' }],
      words: [
        { kanji: '必ず', hiragana: 'かならず', korean: '반드시', partOfSpeech: 'adverb', level: 'N4' },
        { kanji: '', hiragana: 'する', korean: '하다', partOfSpeech: 'verb', level: 'N5', exclude: ['やる'] }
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
    }
  ]
}
