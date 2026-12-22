// 튜토리얼은 처음 한 번만 자동으로 보여준다.
const STORAGE_KEY = 'mogumogu_tutorial_seen'

export const isTutorialSeen = () => localStorage.getItem(STORAGE_KEY) === 'true'
export const markTutorialSeen = () => localStorage.setItem(STORAGE_KEY, 'true')
