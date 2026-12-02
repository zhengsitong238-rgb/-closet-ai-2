import { useEffect, useState } from 'react'
import GarmentVisual from './GarmentVisual.jsx'
import { formatPrice } from '../utils/format.js'
import Modal from './Modal.jsx'
import Lightbox from './Lightbox.jsx'

// 商品详情弹窗：展示完整字段、推荐理由与来源，明确演示标记；图片可放大查看。
export default function ProductDetail({ product, isGap, favorite, images, onClose, onToggleFavorite, onAddToWardrobe }) {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!product) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        if (zoomed) setZoomed(false)
        else onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [product, onClose, zoomed])

  if (!product) return null
  const rows = [
    ['品类', `${product.category} / ${product.subCategory}`],
    ['颜色', product.color],
    ['风格', product.style],
    ['季节', product.season],
    ['适用场景', product.occasion],
    ['品牌', product.brand],
    ['店铺', product.merchant],
    ['图片来源', product.source || '演示素材'],
  ]

  return (
    <Modal onClose={onClose} labelledBy="product-detail-title" className="detail-modal product-detail">
        <div className="modal-head">
          <div>
            <span className="overline">DISCOVER / PRODUCT DETAIL · 演示商品</span>
            <h2 id="product-detail-title">{product.name}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭详情">×</button>
        </div>

        <div className="detail-body">
          <button
            type="button"
            className="detail-visual zoomable"
            onClick={() => setZoomed(true)}
            title="点击放大查看图片"
            aria-label="放大查看商品图片"
          >
            <GarmentVisual item={product} images={images} alt={product.name} fit="contain" />
            <span className="zoom-hint">点击放大 ⤢</span>
          </button>
          <div className="detail-info">
            <p className="detail-price">{formatPrice(product.price)}</p>
            {isGap && <p className="detail-gap">这是你衣橱里缺少的细类，值得优先考虑。</p>}
            <div className="detail-reason">
              <span className="control-label">WHY THIS / 推荐理由</span>
              <p>{product.baseReason}</p>
            </div>
            <dl className="detail-fields">
              {rows.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>
              ))}
            </dl>
            <p className="mock-note">
              {product.promotionLabel || '演示商品'} · 价格为演示数据，链接为 example.com 保留域名，不可真实购买。
            </p>
            <a
              className="text-link"
              href={product.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="演示链接使用 example.com 保留域名，不会跳转到真实商家"
            >
              查看模拟商品页 ↗
            </a>
          </div>
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className={favorite ? 'btn-quiet is-on' : 'btn-quiet'}
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={favorite}
          >
            {favorite ? '✓ 已在心愿单' : '加入心愿单'}
          </button>
          <button type="button" className="btn-quiet" onClick={onClose}>关闭</button>
          <button type="button" className="btn-primary" onClick={() => { onAddToWardrobe(product); onClose() }}>
            加入我的衣橱
          </button>
        </div>

      {zoomed && (
        <Lightbox
          src={images?.[product.imageId] || product.image}
          alt={product.name}
          onClose={() => setZoomed(false)}
        />
      )}
    </Modal>
  )
}
