export default {
  id: 'jujutsu-kaisen',
  name: '주술회전',
  nameJapanese: '呪術廻戦',
  cover: { color: '#6B4BD8', ink: '#FFFFFF', art: 'orbs' },
  lines: [
    {
      id: 'jujutsu-kaisen-001',
      japanese: '大丈夫、僕最強だから',
      phrases: '大丈夫、|僕|最強だから',
      korean: '괜찮아, 나 최강이니까',
      character: '고죠 사토루',
      ruby: [{ '大丈夫': 'だいじょうぶ' }, { '僕': 'ぼく' }, { '最強': 'さいきょう' }],
      words: [
        { kanji: '大丈夫', hiragana: 'だいじょうぶ', korean: '괜찮아', partOfSpeech: 'adjective', level: 'N5', exclude: ['いい'] },
        { kanji: '僕', hiragana: 'ぼく', korean: '나', partOfSpeech: 'pronoun', level: 'N4', exclude: ['私', '自分'] }
      ]
    },
    {
      id: 'jujutsu-kaisen-002',
      japanese: 'だって君弱いもん',
      phrases: 'だって|君|弱いもん',
      korean: '왜냐면 너 약하잖아',
      character: '고죠 사토루',
      ruby: [{ '君': 'きみ' }, { '弱': 'よわ' }],
      words: [
        { kanji: '君', hiragana: 'きみ', korean: '너, 자네', partOfSpeech: 'pronoun', level: 'N4', exclude: ['あなた'] },
        { kanji: '弱い', hiragana: 'よわい', korean: '약한', partOfSpeech: 'adjective', level: 'N5' }
      ]
    },
    {
      id: 'jujutsu-kaisen-003',
      japanese: '失礼だな、純愛だよ',
      phrases: '失礼だな、|純愛だよ',
      korean: '실례네, 순애야',
      character: '옷코츠 유타',
      ruby: [{ '失礼': 'しつれい' }, { '純愛': 'じゅんあい' }],
      words: [
        { kanji: '失礼', hiragana: 'しつれい', korean: '실례', partOfSpeech: 'noun', level: 'N4' }
      ]
    },
    {
      id: 'jujutsu-kaisen-004',
      japanese: 'どんな女がタイプだ?',
      phrases: 'どんな|女が|タイプだ?',
      korean: '어떤 여자가 취향이냐?',
      character: '토도 아오이',
      ruby: [{ '女': 'おんな' }],
      words: [
        {
          kanji: '', hiragana: 'どんな', korean: '어떤', partOfSpeech: 'adjective', level: 'N5',
          choices: [
            { kanji: '', hiragana: 'この', ruby: [], korean: '이' },
            { kanji: '', hiragana: 'その', ruby: [], korean: '그' },
            { kanji: '', hiragana: 'あの', ruby: [], korean: '저' }
          ]
        },
        { kanji: '女', hiragana: 'おんな', korean: '여자', partOfSpeech: 'noun', level: 'N5', exclude: ['女の子', '女の人'] }
      ]
    },
    {
      id: 'jujutsu-kaisen-005',
      japanese: '誇れ、お前は強い',
      phrases: '誇れ、|お前は|強い',
      korean: '자랑스러워해라, 넌 강하다',
      character: '스쿠나',
      ruby: [{ '誇': 'ほこ' }, { '前': 'まえ' }, { '強': 'つよ' }],
      words: [
        { kanji: '強い', hiragana: 'つよい', korean: '강한', partOfSpeech: 'adjective', level: 'N5' }
      ]
    },
    {
      id: 'jujutsu-kaisen-006',
      japanese: '後は頼みます',
      phrases: '後は|頼みます',
      speech: 'あとは頼みます',
      korean: '뒤를 부탁합니다',
      character: '나나미 켄토',
      ruby: [{ '後': 'あと' }, { '頼': 'たの' }],
      words: [
        { kanji: '後', hiragana: 'あと', korean: '뒤, 나중', partOfSpeech: 'noun', level: 'N5', exclude: ['後ろ'] }
      ]
    }
  ]
}
