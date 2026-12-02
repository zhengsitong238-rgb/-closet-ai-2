import { useMemo, useState } from 'react'
import { CATEGORIES, COLORS, STYLES } from '../data/constants.js'
import { daysSince, formatDate } from '../utils/format.js'
import GarmentVisual from '../components/GarmentVisual.jsx'
import GarmentForm from '../components/GarmentForm.jsx'
import GarmentDetail from '../components/GarmentDetail.jsx'
import BatchImport from '../components/BatchImport.jsx'
import { isSketch } from '../utils/editorialImages.js'
import EmptyEditorial from '../components/EmptyEditorial.jsx'

export default function WardrobePage({ model, images, onAddItem, onUpdateItem, onDeleteItem, onBatchImport, notify }) {
  const [category, setCategory] = useState('全部')
  const [subCategory, setSubCategory] = useState('全部')
  const [color, setColor] = useState('全部')
  const [style, setStyle] = useState('全部')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent') // recent | worn-desc | worn-asc | stale | price-desc | price-asc | name
  const [detail, setDetail] = useState(null)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [staleOnly, setStaleOnly] = useState(false)

  const wardrobe = model.wardrobe
  const activeCategory = CATEGORIES.find((item) => item.name === category)
  const subs = activeCategory?.subs?.length ? activeCategory.subs : []

  const visibleItems = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    const filtered = wardrobe.filter((item) => {
      const matchCategory = category === '全部' || item.category === category
      const matchSub = subCategory === '全部' || item.subCategory === subCategory
      const matchColor = color === '全部' || item.color === color
      const matchStyle = style === '全部' || (item.style || []).includes(style)
      const stale = (daysSince(item.lastWorn) ?? 0) > 30
      const matchStale = !staleOnly || stale
      const haystack = [
        item.name, item.subCategory, item.category, item.color, item.size,
        item.note, ...(item.style || []), ...(item.occasions || []),
      ].filter(Boolean).join(' ').toLowerCase()
      return matchCategory && matchSub && matchColor && matchStyle && matchStale && (!keyword || haystack.includes(keyword))
    })
    const time = (value) => {
      const t = value ? new Date(value).getTime() : 0
      return Number.isNaN(t) ? 0 : t
    }
    const sorted = [...filtered]
    if (sort === 'worn-desc') sorted.sort((a, b) => (Number(b.wearCount) || 0) - (Number(a.wearCount) || 0))
    else if (sort === 'worn-asc') sorted.sort((a, b) => (Number(a.wearCount) || 0) - (Number(b.wearCount) || 0))
    else if (sort === 'stale') sorted.sort((a, b) => time(a.lastWorn) - time(b.lastWorn)) // 越久没穿越靠前，没穿过的最后
    else if (sort === 'price-desc') sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0))
    else if (sort === 'price-asc') sorted.sort((a, b) => (Number(a.price) || Number.MAX_SAFE_INTEGER) - (Number(b.price) || Number.MAX_SAFE_INTEGER))
    else if (sort === 'name') sorted.sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh-CN'))
    else sorted.sort((a, b) => time(b.createdAt) - time(a.createdAt)) // recent 默认
    return sorted
  }, [wardrobe, category, subCategory, color, style, query, staleOnly, sort])

  const totalWears = wardrobe.reduce((sum, item) => sum + (Number(item.wearCount) || 0), 0)
  const hasFilter = category !== '全部' || subCategory !== '全部' || color !== '全部' || style !== '全部' || query.trim() !== '' || staleOnly

  function chooseCategory(name) {
    setCategory(name)
    setSubCategory('全部')
  }

  function clearFilters() {
    setCategory('全部')
    setSubCategory('全部')
    setColor('全部')
    setStyle('全部')
    setQuery('')
    setStaleOnly(false)
  }

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(item) {
    setDetail(null)
    setEditing(item)
    setShowForm(true)
  }

  function removeFromDetail(item) {
    setDetail(null)
    removeItem(item)
  }

  function submitForm(form, photo, photoChanged) {
    if (editing) {
      // photoChanged=false 表示图片未改动，传 null 且不请求删除。
      onUpdateItem(editing.id, form, photoChanged ? photo : null, photoChanged && !photo)
    } else {
      onAddItem(form, photo)
    }
    setShowForm(false)
    setEditing(null)
  }

  function removeItem(item) {
    if (!window.confirm(`确定要从衣橱删除「${item.name}」吗？`)) return
    onDeleteItem(item.id)
  }

  return (
    <div className="page catalog-page">
      <div className="page-head editorial-head head-with-action">
        <div>
          <span className="eyebrow">01 / THE WARDROBE</span>
          <h1>The Wardrobe</h1>
          <p className="zh-sub">
            我的衣橱 · {wardrobe.length} 件衣物，累计穿过 {totalWears} 次。
            上传自己的照片，系统会按真实衣物给出搭配建议。
          </p>
        </div>
        <div className="head-actions">
          <button type="button" className="btn-quiet" onClick={() => setShowImport(true)}>
            批量导入图片
          </button>
          <button type="button" className="btn-primary add-button" onClick={openAdd}>
            ＋ 添加衣物
          </button>
        </div>
      </div>

      <div className="wardrobe-toolbar">
        <label className="search-field">
          <span className="visually-hidden">搜索衣物</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索名称、颜色、风格…"
          />
        </label>
        <button
          type="button"
          className={staleOnly ? 'chip active' : 'chip'}
          onClick={() => setStaleOnly((current) => !current)}
        >
          久未穿着（30天+）
        </button>
        <label className="sort-field">
          <span className="visually-hidden">排序方式</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="排序方式">
            <option value="recent">最近添加</option>
            <option value="worn-desc">穿着最多</option>
            <option value="worn-asc">穿着最少</option>
            <option value="stale">最久未穿</option>
            <option value="price-desc">价格从高到低</option>
            <option value="price-asc">价格从低到高</option>
            <option value="name">按名称</option>
          </select>
        </label>
        {hasFilter && (
          <button type="button" className="btn-quiet" onClick={clearFilters}>清除筛选</button>
        )}
      </div>

      <nav className="editorial-filter" aria-label="衣物大类筛选">
        <button type="button" className={category === '全部' ? 'active' : ''} onClick={() => chooseCategory('全部')}>
          全部 <sup>{wardrobe.length}</sup>
        </button>
        {CATEGORIES.map((item) => {
          const count = wardrobe.filter((clothing) => clothing.category === item.name).length
          return (
            <button type="button" key={item.name} className={category === item.name ? 'active' : ''} onClick={() => chooseCategory(item.name)}>
              {item.name} <sup>{count}</sup>
            </button>
          )
        })}
      </nav>

      {subs.length > 0 && (
        <nav className="sub-filter" aria-label="衣物细类筛选">
          <button type="button" className={subCategory === '全部' ? 'active' : ''} onClick={() => setSubCategory('全部')}>
            全部细类
          </button>
          {subs.map((name) => (
            <button type="button" key={name} className={subCategory === name ? 'active' : ''} onClick={() => setSubCategory(name)}>
              {name}
            </button>
          ))}
        </nav>
      )}

      <nav className="editorial-filter secondary" aria-label="颜色与风格筛选">
        <select value={color} onChange={(e) => setColor(e.target.value)} aria-label="颜色筛选">
          <option value="全部">全部颜色</option>
          {COLORS.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={style} onChange={(e) => setStyle(e.target.value)} aria-label="风格筛选">
          <option value="全部">全部风格</option>
          {STYLES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </nav>

      <div className="catalog-meta">
        <span>{String(visibleItems.length).padStart(2, '0')} PIECES</span>
        <span>{wardrobe.length - visibleItems.length} 件被筛掉</span>
        <span>{wardrobe.filter((item) => item.origin !== 'demo').length} 件我的衣物</span>
      </div>

      {wardrobe.length === 0 ? (
        <div className="empty-state">
          <span className="overline">START HERE</span>
          <h2>衣橱还是空的。</h2>
          <p>先添加几件真实拥有的衣服，之后的所有搭配都会从这些衣物里产生。</p>
          <EmptyEditorial />
          <button type="button" className="btn-primary" onClick={openAdd}>添加第一件衣物</button>
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="empty-state">
          <span className="overline">NO MATCH</span>
          <h2>没有找到符合条件的衣物。</h2>
          <p>换个分类或清空搜索词试试。</p>
          <button type="button" className="btn-quiet" onClick={clearFilters}>查看全部衣物</button>
        </div>
      ) : (
        <div className="catalog-grid">
          {visibleItems.map((item) => {
            const days = daysSince(item.lastWorn)
            const sketch = isSketch(item, images)
            return (
              <article className={`catalog-item ${sketch ? 'is-sketch' : ''}`} key={item.id}>
                <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
                {sketch && <span className="sketch-tag">示意图</span>}
                {item.origin !== 'demo' && <span className="mine-tag">我的</span>}
                <div className="catalog-caption">
                  <div className="caption-top">
                    <h3>{item.name}</h3>
                    <span>{item.subCategory}</span>
                  </div>
                  <p>{item.color} · {item.size || '均码'} · {item.season || '四季'} · {(item.style || []).slice(0, 2).join(' / ')}</p>
                  <p className="caption-foot">
                    <span>穿过 {item.wearCount} 次</span>
                    <span>{days !== null && days <= 3 ? '最近穿过' : formatDate(item.lastWorn)}</span>
                  </p>
                  {days !== null && days > 30 && <p className="stale-badge">超过 30 天未穿，可以考虑搭配一次</p>}
                  <p className="caption-source">
                    {item.sourceLabel || (item.imageSource === 'user' ? '我的照片' : '演示摄影')}
                    {item.inspirationUrl ? (
                      <a href={item.inspirationUrl} target="_blank" rel="noopener noreferrer">灵感原帖 ↗</a>
                    ) : null}
                  </p>
                  <div className="catalog-actions">
                    <button type="button" className="link-btn" onClick={() => setDetail(item)}>详情</button>
                    <button type="button" className="link-btn" onClick={() => openEdit(item)}>编辑</button>
                    <button type="button" className="link-btn danger" onClick={() => removeItem(item)}>删除</button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {showForm && (
        <GarmentForm
          open
          initial={editing}
          images={images}
          onSubmit={submitForm}
          onClose={() => {
            setShowForm(false)
            setEditing(null)
          }}
          notify={notify}
        />
      )}

      {detail && (
        <GarmentDetail
          item={detail}
          images={images}
          onClose={() => setDetail(null)}
          onEdit={openEdit}
          onDelete={removeFromDetail}
        />
      )}

      <BatchImport
        open={showImport}
        onClose={() => setShowImport(false)}
        onImport={onBatchImport}
        notify={notify}
      />
    </div>
  )
}
