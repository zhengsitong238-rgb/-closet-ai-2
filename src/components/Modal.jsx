import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// 统一弹窗层：通过 Portal 挂载到 document.body，彻底脱离页面 .page 的
// transform 包含块（该 transform 会让 position:fixed 相对页面而非视口定位，
// 导致弹窗跑到页面底部）。同时统一遮罩、居中、内部滚动、背景滚动锁定与关闭方式。
// ESC 关闭由各弹窗组件自行处理（详情类需区分先关放大图、再关弹窗）。
export default function Modal({
  children,
  onClose,
  labelledBy,
  className = '',
  closeOnBackdrop = true,
}) {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget && onClose) onClose()
      }}
    >
      <div
        className={`modal ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
