# 모구모구

[https://mogumogu-jp.web.app/](https://mogumogu-jp.web.app/)

애니메이션 명대사로 초급 일본어(N5·N4 단어)를 배우는 웹 애플리케이션입니다.

## 주요 기능

- 정답/힌트/오답 여부에 따른 반복 기간 관리
- 애니메이션 명대사 빈칸 퀴즈
- 애니별 진도 저장
- 책장 순서 바꾸기 (드래그)

## 애니메이션 추가하기

1. `src/data/animations/`에 파일을 만들고 `index.js`에 등록합니다.
2. `npm run check:data`로 검사합니다. (`npm run build`에서도 자동 실행)

```js
{
  id: 'slam-dunk-004', // 학습 기록 키이므로 배포 후 변경 금지
  japanese: '必ず勝利する!',
  phrases: '必ず|勝利する!', // 줄바꿈해도 되는 위치. 짧은 대사는 생략
  korean: '반드시 승리한다!',
  character: '...', // 선택
  ruby: [{ '必': 'かなら' }, { '勝利': 'しょうり' }],
  words: [ // 단어 하나가 퀴즈 한 문제. N5/N4 단어만 사용
    { kanji: '必ず', hiragana: 'かならず', korean: '반드시', partOfSpeech: 'adverb', level: 'N4' },
    { kanji: '', hiragana: 'する', korean: '하다', partOfSpeech: 'verb', level: 'N5', exclude: ['やる'] }
  ]
}
```

- 작품에는 `cover: { color, ink, art }`로 표지 배경색, 제목 글자색, 그림을 지정합니다. 그림은 `src/CoverArt.jsx`에 추가하며 생략할 수 있습니다. 원작 그림이나 로고는 쓰지 않습니다.
- `kanji`/`hiragana`는 기본형으로 적고, 대사에서 활용된 형태는 `surface`, 그 뜻은 `surfaceKorean`에 적습니다. (`なる` → `surface: 'なれ'`, `surfaceKorean: '되어라'`)
- 활용형 문제는 보기도 활용형으로 나오므로, 같은 활용형의 오답 3개를 `choices`에 적습니다. (`行け`, `飲め`, `待て`)
- 기본형의 읽는 법이 다르면 단어에 `ruby`를 따로 적습니다. (`来た` → `来る`)
- 음성이 한자를 잘못 읽으면 `speech`에 그 부분만 히라가나로 바꾼 대사를 적습니다. (`後は頼みます` → `speech: 'あとは頼みます'`)
- 음성이 한자를 맞게 읽는지는 `python3 scripts/check-speech.py <애니 id>`로 검사합니다. (Google 음성 함수를 호출하므로 대사를 추가했을 때만 실행)
- `exclude`는 빈칸에 넣어도 말이 되는 단어를 오답 보기에서 빼는 목록입니다.

## 기술 스택

- React 19 + Vite
- Firebase (Hosting, Cloud Functions)
- Google Cloud Text-to-Speech (Functions)

`src/vocabulary.js`는 퀴즈 오답 보기를 고르는 데만 사용합니다.

## 배포

GitHub Actions(`.github/workflows/deploy-hosting.yml`)가 Hosting을 배포합니다.

- `claude/` 브랜치에 푸시: 미리보기 주소 (커밋의 체크에 표시)
- `main`에 푸시: 실서비스

Cloud Functions는 자동 배포하지 않습니다.
