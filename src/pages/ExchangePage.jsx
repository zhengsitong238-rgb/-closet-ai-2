import { useMemo, useState } from 'react'
import { DEMO_LISTINGS, LISTING_CATEGORIES } from '../data/listings.js'
import { STYLES } from '../data/constants.js'
import { ListingCard } from '../components/Cards.jsx'
import ListingForm from '../components/ListingForm.jsx'
import ListingDetail from '../components/ListingDetail.jsx'
import EmptyEditorial from '../components/EmptyEditorial.jsx'

export default function ExchangePage({ model, images, onExchange, onAddListing, onDeleteListing, notify }) {
  const [showForm, setShowForm] = useState(false)
  const [detail, setDetail] = useState(null)
  const [filters, setFilters] = useState({ category: '全部', style: '全部', mineOnly: false })

  const myListings = useMemo(() => model.exchangePosts || [], [model.exchangePosts])
  const allListings = useMemo(
    () => [...myListings.map((item) => ({ ...item, isMine: true })), ...DEMO_LISTINGS],
    [myListings],
  )

  const visible = useMemo(() => allListings.filter((item) => {
    const matchCategory = filters.category === '全部' || item.category === filters.category
    const matchStyle = filters.style === '全部' || item.style === filters.style
    const matchMine = !filters.mineOnly || item.isMine
    return matchCategory && matchStyle && matchMine
  }), [allListings, filters])

  function submitListing(form, photo) {
    onAddListing(form, photo)
    setShowForm(false)
  }

  return (
    <div className="page swap-page">
      <div className="page-head editorial-head">
        <span className="eyebrow">04 / THE SWAP</span>
        <h1>The Swap</h1>
        <p className="zh-sub">闲置交换 · 让不常穿的衣服，去到别人的日常里</p>
      </div>

      <blockquote className="swap-quote">
        <p>“一件衣服的第二次生命，往往从别人的衣橱开始。”</p>
        <cite>CONCEPT EDITION — 概念展示</cite>
      </blockquote>

      <div className="swap-toolbar">
        <button type="button" className="btn-primary" onClick={() => setShowForm(true)}>+ 发布闲置</button>
        <button
          type="button"
          className={filters.mineOnly ? 'chip active' : 'chip'}
          onClick={() => setFilters((current) => ({ ...current, mineOnly: !current.mineOnly }))}
        >
          我发布的（{myListings.length}）
        </button>
      </div>

      <nav className="editorial-filter" aria-label="闲置类别筛选">
        {LISTING_CATEGORIES.map((name) => (
          <button
            type="button"
            key={name}
            className={filters.category === name ? 'active' : ''}
            onClick={() => setFilters((current) => ({ ...current, category: name }))}
          >
            {name}
          </button>
        ))}
      </nav>

      <nav className="editorial-filter secondary" aria-label="闲置风格筛选">
        <select value={filters.style} onChange={(e) => setFilters((current) => ({ ...current, style: e.target.value }))} aria-label="风格筛选">
          <option value="全部">全部风格</option>
          {STYLES.map((style) => <option key={style} value={style}>{style}</option>)}
        </select>
        <button type="button" className="btn-quiet" onClick={() => setFilters({ category: '全部', style: '全部', mineOnly: false })}>重置筛选</button>
        <span className="filter-count">{String(visible.length).padStart(2, '0')} PIECES</span>
      </nav>

      <div className="catalog-meta">
        <span>{model.points} POINTS</span>
        <span>{myListings.length} MY LISTINGS</span>
        <span>{DEMO_LISTINGS.length} COMMUNITY PIECES</span>
      </div>

      <div className="story-grid">
        {visible.length ? visible.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            onExchange={onExchange}
            onOpenDetail={setDetail}
            images={images}
          />
        )) : (
          <div className="empty-line">这个筛选组合下暂时没有闲置，换个条件试试，或发布一件。<EmptyEditorial /></div>
        )}
      </div>

      <p className="swap-note">
        以上闲置信息为演示数据。点击「发起交换」只会收到提示，不涉及账号、交易、积分变动或即时聊天。
        你发布的闲置只保存在这台设备的浏览器里。
      </p>

      <ListingForm
        open={showForm}
        onSubmit={submitListing}
        onClose={() => setShowForm(false)}
        notify={notify}
      />
      <ListingDetail
        listing={detail}
        images={images}
        onClose={() => setDetail(null)}
        onExchange={(listing) => { setDetail(null); onExchange(listing) }}
        onDelete={onDeleteListing}
      />
    </div>
  )
}
