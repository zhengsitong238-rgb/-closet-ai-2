import { createPortal } from 'react-dom'

// 图片放大灯箱：独立 Portal 到 body，避免受弹窗 .modal transform 或页面包含块影响。
export default function Lightbox({ src, alt, onClose }) {
  return createPortal(
    <div
      className="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="图片放大查看"
      onClick={onClose}
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="关闭放大">×</button>
      <img src={src} alt={alt} />
      <p>{alt} · 点击任意处关闭</p>
    </div>,
    document.body,
  )
}
