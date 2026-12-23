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
      japanese: 'もう大丈夫！私が来た！',
      phrases: 'もう|大丈夫！|私が|来た！',
      korean: '이제 괜찮아! 내가 왔다!',
      character: '올마이트',
      ruby: [{ '大丈夫': 'だいじょうぶ' }, { '私': 'わたし' }, { '来': 'き' }],
      words: [
        { kanji: '', hiragana: 'もう', korean: '이제, 벌써', partOfSpeech: 'adverb', level: 'N5', exclude: ['まだ', '今'] },
        { kanji: '大丈夫', hiragana: 'だいじょうぶ', korean: '괜찮아', partOfSpeech: 'adjective', level: 'N5', exclude: ['いい'] },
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
    },
    {
      id: 'my-hero-academia-004',
      japanese: 'ここで俺は1番になってやる',
      phrases: 'ここで|俺は|1番に|なってやる',
      korean: '여기서 난 1등이 되고 말겠어',
      character: '바쿠고 카츠키',
      ruby: [{ '俺': 'おれ' }, { '1番': 'いちばん' }],
      words: [
        { kanji: '', hiragana: 'ここ', korean: '여기', partOfSpeech: 'noun', level: 'N5', exclude: ['そこ', 'あそこ'] },
        {
          kanji: '1番', hiragana: 'いちばん', korean: '1등, 첫 번째', partOfSpeech: 'noun', level: 'N5',
          choices: [
            { kanji: '先生', hiragana: 'せんせい', ruby: [{ '先生': 'せんせい' }], korean: '선생님' },
            { kanji: '友達', hiragana: 'ともだち', ruby: [{ '友達': 'ともだち' }], korean: '친구' },
            { kanji: '大人', hiragana: 'おとな', ruby: [{ '大人': 'おとな' }], korean: '어른' }
          ]
        }
      ]
    }
  ]
}
