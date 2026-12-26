import { animations } from './data/animations'

const STORAGE_KEY = 'mogumogu_animation_order'

const readOrder = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// 사용자가 정한 순서대로 준다. 순서를 정한 뒤에 추가된 작품은 맨 뒤에 붙는다.
export const getOrderedAnimations = () => {
  const order = readOrder()
  const rank = ({ id }) => (order.includes(id) ? order.indexOf(id) : order.length)
  return [...animations].sort((a, b) => rank(a) - rank(b))
}

export const saveAnimationOrder = (ordered) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ordered.map(({ id }) => id)))
