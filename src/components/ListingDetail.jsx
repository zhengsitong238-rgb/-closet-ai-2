import { useEffect, useState } from 'react'
import GarmentVisual from './GarmentVisual.jsx'
import Modal from './Modal.jsx'
import Lightbox from './Lightbox.jsx'

// 闲置详情弹窗：演示性质，发起交换只给提示，不涉及真实交易。
export default function ListingDetail({ listing, images, onClose, onExchange, onDelete }) {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!listing) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') { if (zoomed) setZoomed(false); else onClose() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [listing, onClose, zoomed])

  if (!listing) return null
  const rows = [
    ['类别', `${listing.category} / ${listing.subCategory || '其他'}`],
    ['颜色', listing.color || '—'],
    ['风格', listing.style || '—'],
    ['尺码', listing.size || '—'],
    ['成色', listing.condition || '—'],
    ['交换意向', listing.intent || '—'],
    ['想换', listing.want || '—'],
    ['发布者', listing.isMine ? '我发布的' : (listing.owner || '演示同学')],
  ]

  return (
    <Modal onClose={onClose} labelledBy="listing-detail-title" className="detail-modal">
        <div className="modal-head">
          <div>
            <span className="overline">REWEAR / LISTING DETAIL · 概念展示</span>
            <h2 id="listing-detail-title">{listing.name}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭详情">×</button>
        </div>

        <div className="detail-body">
          <button type="button" className="detail-visual zoomable" onClick={() => setZoomed(true)} aria-label="放大查看图片" title="点击放大查看">
            <GarmentVisual item={listing} images={images} alt={listing.name} fit="contain" />
            <span className="zoom-hint">点击放大 ⤢</span>
          </button>
          <div className="detail-info">
            <p className="detail-price">{listing.points || 0} POINTS · 演示积分</p>
            <div className="detail-reason">
              <span className="control-label">DESCRIPTION / 商品描述</span>
              <p>{listing.description || '这是一件闲置衣物，等待交换。'}</p>
            </div>
            <dl className="detail-fields">
              {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <p className="mock-note">演示交换：不涉及真实支付、交易、物流或即时聊天。</p>
          </div>
        </div>

        <div className="modal-foot">
          {listing.isMine && onDelete && (
            <button type="button" className="btn-quiet danger" onClick={() => { onDelete(listing); onClose() }}>撤回这条</button>
          )}
          <button type="button" className="btn-quiet" onClick={onClose}>关闭</button>
          <button type="button" className="btn-primary" onClick={() => onExchange(listing)}>发起交换（演示）</button>
        </div>

      {zoomed && (
        <Lightbox
          src={images?.[listing.imageId] || listing.image}
          alt={listing.name}
          onClose={() => setZoomed(false)}
        />
      )}
    </Modal>
  )
}
