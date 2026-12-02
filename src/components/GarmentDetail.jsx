import { useEffect } from 'react'
import { daysSince, formatDate } from '../utils/format.js'
import GarmentVisual from './GarmentVisual.jsx'
import Modal from './Modal.jsx'

// 单品详情：展示完整字段与穿着记录，编辑/删除由上层回调处理。
export default function GarmentDetail({ item, images, onClose, onEdit, onDelete }) {
  useEffect(() => {
    if (!item) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, onClose])

  if (!item) return null
  const days = daysSince(item.lastWorn)
  const stale = days !== null && days > 30
  const rows = [
    ['一级分类', item.category],
    ['细分类别', item.subCategory],
    ['颜色', item.color],
    ['风格', (item.style || []).join(' / ') || '未填写'],
    ['适用场景', (item.occasions || []).join(' / ') || '通用单品'],
    ['季节', item.season || '四季'],
    ['尺码', item.size || '未填写'],
    ['购买价格', item.price != null && item.price !== '' ? `¥${Number(item.price).toFixed(2)}` : '未填写'],
    ['来源', item.sourceLabel || (item.origin === 'demo' ? '演示示例' : '我的照片')],
    ['加入日期', formatDate(item.createdAt)],
  ]

  return (
    <Modal onClose={onClose} labelledBy="garment-detail-title" className="detail-modal">
        <div className="modal-head">
          <div>
            <span className="overline">WARDROBE / DETAIL</span>
            <h2 id="garment-detail-title">{item.name}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭详情">
            ×
          </button>
        </div>

        <div className="detail-body">
          <div className="detail-visual">
            <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
          </div>
          <div className="detail-info">
            <div className="detail-stats">
              <div><span>穿着次数</span><strong>{item.wearCount || 0}</strong></div>
              <div><span>最近穿着</span><strong>{days === null ? '未穿过' : `${days} 天前`}</strong></div>
              <div><span>上次日期</span><strong>{formatDate(item.lastWorn) || '—'}</strong></div>
            </div>
            {stale && <p className="detail-stale">超过 30 天未穿，可以考虑搭配一次。</p>}
            <dl className="detail-fields">
              {rows.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>
              ))}
            </dl>
            <div className="detail-note">
              <span className="control-label">NOTE / 备注</span>
              <p>{item.note || '暂无备注'}</p>
            </div>
            {item.inspirationUrl && (
              <a className="text-link" href={item.inspirationUrl} target="_blank" rel="noopener noreferrer">灵感原帖 ↗</a>
            )}
          </div>
        </div>

        <div className="modal-foot">
          <button type="button" className="btn-quiet danger" onClick={() => onDelete(item)}>删除这件</button>
          <button type="button" className="btn-quiet" onClick={onClose}>关闭</button>
          <button type="button" className="btn-primary" onClick={() => onEdit(item)}>编辑</button>
        </div>
    </Modal>
  )
}
