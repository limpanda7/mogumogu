export default {
  id: 'demon-slayer',
  name: '귀멸의 칼날',
  nameJapanese: '鬼滅の刃',
  cover: { color: '#2FB08F', ink: '#17171C', art: 'flame' },
  lines: [
    {
      id: 'demon-slayer-001',
      japanese: '心を燃やせ',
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
      japanese: '俺はできる奴だ',
      korean: '나는 할 수 있는 녀석이다',
      character: '카마도 탄지로',
      ruby: [{ '俺': 'おれ' }, { '奴': 'やつ' }],
      words: [
        { kanji: '', hiragana: 'できる', korean: '할 수 있다', partOfSpeech: 'verb', level: 'N5', exclude: ['する', 'やる'] }
      ]
    },
    {
      id: 'demon-slayer-005',
      japanese: '失っても失っても生きていくしかない',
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
      id: 'demon-slayer-006',
      japanese: '泣いていい 逃げてもいい ただ諦めるな',
      korean: '울어도 된다. 도망쳐도 된다. 다만 포기하지 마라',
      character: '쿠와지마 지고로',
      ruby: [{ '泣': 'な' }, { '逃': 'に' }, { '諦': 'あきら' }],
      words: [
        {
          kanji: '泣く', hiragana: 'なく', surface: '泣いて', korean: '울다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '울어',
          choices: [
            { kanji: '書いて', hiragana: 'かいて', ruby: [{ '書': 'か' }], korean: '써' },
            { kanji: '飲んで', hiragana: 'のんで', ruby: [{ '飲': 'の' }], korean: '마셔' },
            { kanji: '寝て', hiragana: 'ねて', ruby: [{ '寝': 'ね' }], korean: '자' }
          ]
        },
        {
          kanji: '逃げる', hiragana: 'にげる', surface: '逃げて', korean: '도망치다', partOfSpeech: 'verb', level: 'N4',
          surfaceKorean: '도망쳐',
          choices: [
            { kanji: '見せて', hiragana: 'みせて', ruby: [{ '見': 'み' }], korean: '보여줘' },
            { kanji: '借りて', hiragana: 'かりて', ruby: [{ '借': 'か' }], korean: '빌려' },
            { kanji: '食べて', hiragana: 'たべて', ruby: [{ '食': 'た' }], korean: '먹어' }
          ]
        }
      ]
    },
    {
      id: 'demon-slayer-007',
      japanese: '弱き人を助けることは強く生まれた者の責務です',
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
      id: 'demon-slayer-008',
      japanese: 'うまい!',
      korean: '맛있다!',
      character: '렌고쿠 쿄쥬로',
      ruby: [],
      words: [
        { kanji: '', hiragana: 'うまい', korean: '맛있는', partOfSpeech: 'adjective', level: 'N4', exclude: ['いい', '美味しい', 'おいしい'] }
      ]
    }
  ]
}
