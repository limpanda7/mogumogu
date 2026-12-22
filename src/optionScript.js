// 명대사 퀴즈의 보기 표기 설정
const STORAGE_KEY = 'mogumogu_option_script'

export const OPTION_SCRIPT = { HIRAGANA: 'hiragana', KANJI: 'kanji' }

export const getOptionScript = () =>
  localStorage.getItem(STORAGE_KEY) === OPTION_SCRIPT.KANJI ? OPTION_SCRIPT.KANJI : OPTION_SCRIPT.HIRAGANA

export const saveOptionScript = (script) => localStorage.setItem(STORAGE_KEY, script)
