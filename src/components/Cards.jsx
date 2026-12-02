import GarmentVisual from './GarmentVisual.jsx'
import { formatPrice } from '../utils/format.js'

export function ProductCard({ product, isGap, favorite, onToggleFavorite, onAddToWardrobe, onOpenDetail, images }) {
  const sponsored = product.promotionType === 'sponsored' || product.promotionType === 'sponsored-mock'
  return (
    <article className="product-item">
      <GarmentVisual item={product} images={images} className="product-photo" alt={product.name} fit="contain" />
      <div className="product-meta">
        <span className="overline">
          {product.category} / {product.subCategory}
          {isGap ? ' · 衣橱缺口' : ''}
        </span>
        <h3>{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <p className="product-shop">
          {product.brand} · {product.merchant}
        </p>
        <p className="product-tags">{product.color} · {product.style} · {product.season} · {product.occasion}</p>
        <p className="product-reason">{product.baseReason}</p>
        <p className="mock-note">{product.promotionLabel || '演示商品'} · 价格为演示数据，不可真实购买</p>
        {sponsored && <p className="ad-note">模拟推广位 · 尚未接入真实品牌合作</p>}
        <div className="product-actions">
          {onOpenDetail && (
            <button type="button" className="link-btn" onClick={() => onOpenDetail(product)}>
              查看详情
            </button>
          )}
          <a
            className="btn-quiet"
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="演示链接使用 example.com 保留域名，不会跳转到真实商家"
          >
            查看模拟商品页 ↗
          </a>
          <button
            type="button"
            className={favorite ? 'btn-quiet is-on' : 'btn-quiet'}
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={favorite}
          >
            {favorite ? '已在心愿单' : '加入心愿单'}
          </button>
          {onAddToWardrobe && (
            <button type="button" className="link-btn" onClick={() => onAddToWardrobe(product)}>
              加入我的衣橱
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export function ListingCard({ listing, onExchange, onOpenDetail, images }) {
  return (
    <article className="story-item">
      <GarmentVisual item={listing} images={images} className="story-photo" alt={listing.name} fit="contain" />
      <div className="story-meta">
        <span className="overline">CONCEPT SWAP · {listing.points || 0} POINTS{listing.isMine ? ' · 我发布的' : ''}</span>
        <h3>{listing.name}</h3>
        <p className="story-owner">{listing.isMine ? '我发布的' : (listing.owner || '演示同学')} · {listing.condition} · {listing.size}</p>
        <p className="story-want">想换：{listing.want}</p>
        <p className="story-tags">{listing.category}{listing.subCategory ? ` / ${listing.subCategory}` : ''} · {listing.style}</p>
        <div className="story-actions">
          {onOpenDetail && <button type="button" className="link-btn" onClick={() => onOpenDetail(listing)}>查看详情</button>}
          <button type="button" className="btn-quiet" onClick={() => onExchange(listing)}>发起交换</button>
        </div>
      </div>
    </article>
  )
}
