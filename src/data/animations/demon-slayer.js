export default {
  id: 'demon-slayer',
  name: '귀멸의 칼날',
  nameJapanese: '鬼滅の刃',
  cover: { color: '#2FB08F', ink: '#17171C', art: 'flame' },
  lines: [
    {
      id: 'demon-slayer-001',
      japanese: '心を燃やせ',
      phrases: '心を|燃やせ',
      korean: '마음을 불태워라',
      character: '렌고쿠 쿄쥬로',
      ruby: [{ '心': 'こころ' }, { '燃': 'も' }],
      words: [
        { kanji: '心', hiragana: 'こころ', korean: '마음', partOfSpeech: 'noun', level: 'N4' }
      ]
    },
    {
      id: 'demon-slayer-002',
      japanese: '頑張れ!人は心が原動力だから',
      phrases: '頑張れ!|人は|心が|原動力だから',
      korean: '힘내! 사람은 마음이 원동력이니까',
      character: '카마도 탄지로',
      ruby: [{ '頑張': 'がんば' }, { '人': 'ひと' }, { '心': 'こころ' }, { '原動力': 'げんどうりょく' }],
      words: [
        {
          kanji: '頑張る', hiragana: 'がんばる', surface: '頑張れ', korean: '힘내다, 열심히 하다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '힘내라',
          choices: [
            { kanji: '帰れ', hiragana: 'かえれ', ruby: [{ '帰': 'かえ' }], korean: '돌아가라' },
            { kanji: '座れ', hiragana: 'すわれ', ruby: [{ '座': 'すわ' }], korean: '앉아라' },
            { kanji: '読め', hiragana: 'よめ', ruby: [{ '読': 'よ' }], korean: '읽어라' }
          ]
        },
        { kanji: '人', hiragana: 'ひと', korean: '사람', partOfSpeech: 'noun', level: 'N5', exclude: ['一人', '二人'] }
      ]
    },
    {
      id: 'demon-slayer-003',
      japanese: '心はどこまでも強くなれる',
      phrases: '心は|どこまでも|強く|なれる',
      korean: '마음은 얼마든지 강해질 수 있어',
      character: '카마도 탄지로',
      ruby: [{ '心': 'こころ' }, { '強': 'つよ' }],
      words: [
        {
          kanji: '強い', hiragana: 'つよい', surface: '強く', korean: '강한', partOfSpeech: 'adjective', level: 'N5',
          surfaceKorean: '강하게',
          choices: [
            { kanji: '高く', hiragana: 'たかく', ruby: [{ '高': 'たか' }], korean: '높게' },
            { kanji: '安く', hiragana: 'やすく', ruby: [{ '安': 'やす' }], korean: '싸게' },
            { kanji: '暗く', hiragana: 'くらく', ruby: [{ '暗': 'くら' }], korean: '어둡게' }
          ]
        }
      ]
    },
    {
      id: 'demon-slayer-004',
      japanese: '失っても失っても生きていくしかない',
      phrases: '失っても|失っても|生きて|いくしか|ない',
      korean: '잃어도, 잃어도 살아갈 수밖에 없어',
      character: '카마도 탄지로',
      ruby: [{ '失': 'うしな' }, { '生': 'い' }],
      words: [
        {
          kanji: '生きる', hiragana: 'いきる', surface: '生きて', korean: '살다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '살아',
          choices: [
            { kanji: '洗って', hiragana: 'あらって', ruby: [{ '洗': 'あら' }], korean: '씻어' },
            { kanji: '開けて', hiragana: 'あけて', ruby: [{ '開': 'あ' }], korean: '열어' },
            { kanji: '座って', hiragana: 'すわって', ruby: [{ '座': 'すわ' }], korean: '앉아' }
          ]
        },
        { kanji: '', hiragana: 'しか', korean: '~밖에', partOfSpeech: 'particle', level: 'N4', exclude: ['より'] },
        { kanji: '', hiragana: 'ない', korean: '없다', partOfSpeech: 'adjective', level: 'N5' }
      ]
    },
    {
      id: 'demon-slayer-005',
      japanese: '弱き人を助けることは強く生まれた者の責務です',
      phrases: '弱き|人を|助ける|ことは|強く|生まれた|者の|責務です',
      korean: '약한 사람을 돕는 것은 강하게 태어난 자의 책무입니다',
      character: '렌고쿠 루카',
      ruby: [{ '弱': 'よわ' }, { '人': 'ひと' }, { '助': 'たす' }, { '強': 'つよ' }, { '生': 'う' }, { '者': 'もの' }, { '責務': 'せきむ' }],
      words: [
        {
          kanji: '生まれる', hiragana: 'うまれる', surface: '生まれた', korean: '태어나다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '태어난',
          choices: [
            { kanji: '忘れた', hiragana: 'わすれた', ruby: [{ '忘': 'わす' }], korean: '잊은' },
            { kanji: '疲れた', hiragana: 'つかれた', ruby: [{ '疲': 'つか' }], korean: '지친' },
            { kanji: '遅れた', hiragana: 'おくれた', ruby: [{ '遅': 'おく' }], korean: '늦은' }
          ]
        }
      ]
    },
    {
      id: 'demon-slayer-006',
      japanese: 'うまい!',
      korean: '맛있다!',
      character: '렌고쿠 쿄쥬로',
      ruby: [],
      words: [
        { kanji: '', hiragana: 'うまい', korean: '맛있는', partOfSpeech: 'adjective', level: 'N4', exclude: ['いい', '美味しい', 'おいしい'] }
      ]
    },
    {
      id: 'demon-slayer-007',
      japanese: 'ここにいる者は誰も死なせない!',
      phrases: 'ここに|いる|者は|誰も|死なせない!',
      korean: '여기 있는 사람은 아무도 죽게 두지 않겠다!',
      character: '렌고쿠 쿄쥬로',
      ruby: [{ '者': 'もの' }, { '誰': 'だれ' }, { '死': 'し' }],
      words: [
        { kanji: '', hiragana: 'ここ', korean: '여기', partOfSpeech: 'noun', level: 'N5', exclude: ['そこ', 'あそこ'] },
        { kanji: '', hiragana: 'いる', korean: '있다', partOfSpeech: 'verb', level: 'N5', exclude: ['ある', '居る'] },
        { kanji: '誰', hiragana: 'だれ', korean: '누구', partOfSpeech: 'pronoun', level: 'N5', exclude: ['どなた', '何'] }
      ]
    }
  ]
}
