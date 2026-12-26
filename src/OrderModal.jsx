import { useEffect, useRef, useState } from 'react'

const ROW = 64 // 한 줄의 높이 (App.css의 .order-row 높이 + 간격)
const EDGE = 44 // 목록 끝에서 이만큼 안으로 끌고 가면 스크롤한다
const SCROLL_SPEED = 7

const move = (list, from, to) => {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

// 책장 순서 바꾸기. 줄은 화면에서만 옮기고 DOM 순서는 그대로 둬서, 끄는 동안 손잡이를 놓치지 않는다.
function OrderModal({ animations, onChange, onClose }) {
  const [rows] = useState(animations)
  const [dragging, setDragging] = useState(null) // { id, top }
  const listRef = useRef(null)
  const dragRef = useRef(null) // { id, pointerId, pointerY, grabY, order, frame }

  useEffect(() => () => cancelAnimationFrame(dragRef.current?.frame), [])

  const moveTo = (order, id, to) => {
    const from = order.findIndex(animation => animation.id === id)
    if (to < 0 || to >= order.length || to === from) return order
    const next = move(order, from, to)
    onChange(next)
    return next
  }

  // 손가락이 멈춰 있어도 목록이 스크롤되면 위치가 바뀌므로, 끄는 동안 매 프레임 계산한다.
  const follow = () => {
    const drag = dragRef.current
    const list = listRef.current
    if (!drag || !list) return
    const box = list.getBoundingClientRect()
    if (drag.pointerY < box.top + EDGE) list.scrollTop -= SCROLL_SPEED
    else if (drag.pointerY > box.bottom - EDGE) list.scrollTop += SCROLL_SPEED

    const lastTop = (rows.length - 1) * ROW
    const top = Math.min(Math.max(drag.pointerY - box.top + list.scrollTop - drag.grabY, 0), lastTop)
    drag.order = moveTo(drag.order, drag.id, Math.round(top / ROW))
    setDragging({ id: drag.id, top })
    drag.frame = requestAnimationFrame(follow)
  }

  const startDrag = (event, id, top) => {
    if (dragRef.current || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const list = listRef.current
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      pointerY: event.clientY,
      grabY: event.clientY - list.getBoundingClientRect().top + list.scrollTop - top,
      order: animations,
    }
    follow()
  }

  const trackPointer = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current.pointerY = event.clientY
  }

  const endDrag = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    cancelAnimationFrame(dragRef.current.frame)
    dragRef.current = null
    setDragging(null)
  }

  const handleKeyDown = (event, id, index) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key]
    if (!step || dragRef.current) return
    event.preventDefault()
    moveTo(animations, id, index + step)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content order-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="order-heading">순서 바꾸기</h2>
        <div className="order-list" ref={listRef}>
          <ul style={{ height: rows.length * ROW }}>
            {rows.map(({ id, name, cover }) => {
              const index = animations.findIndex(animation => animation.id === id)
              const isDragging = dragging?.id === id
              const top = isDragging ? dragging.top : index * ROW
              return (
                <li
                  key={id}
                  className={isDragging ? 'order-row dragging' : 'order-row'}
                  style={{ transform: `translateY(${top}px)` }}
                >
                  <span className="order-book" style={{ background: cover.color }} aria-hidden="true" />
                  <span className="order-name">{name}</span>
                  <button
                    className="order-handle"
                    aria-label={`${name}, ${index + 1}번째. 위아래 방향키로 옮기기`}
                    onPointerDown={(e) => startDrag(e, id, index * ROW)}
                    onPointerMove={trackPointer}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onLostPointerCapture={endDrag}
                    onKeyDown={(e) => handleKeyDown(e, id, index)}
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true">
                      <path d="M2 3h20M2 9h20M2 15h20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
        <button onClick={onClose} className="ink-button primary">완료</button>
      </div>
    </div>
  )
}

export default OrderModal
