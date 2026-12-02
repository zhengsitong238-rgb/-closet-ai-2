import { useMemo, useState } from 'react'
import { BUDGETS, CATEGORIES, CATEGORY_NAMES, COLORS, OCCASIONS, STYLES } from '../data/constants.js'
import { PRODUCTS, productMatches } from '../data/products.js'
import { ProductCard } from '../components/Cards.jsx'
import GarmentVisual from '../components/GarmentVisual.jsx'
import EmptyEditorial from '../components/EmptyEditorial.jsx'
import ProductDetail from '../components/ProductDetail.jsx'
import { formatPrice } from '../utils/format.js'

export default function ShopPage({ model, images, onToggleFavorite, onAddToWardrobe }) {
  const [detail, setDetail] = useState(null)
  const [filters, setFilters] = useState({
    category: '全部',
    subCategory: '全部',
    style: '全部',
    color: '全部',
    budget: 'all',
    occasion: '全部',
  })

  function setFilter(key, value) {
    setFilters((current) => ({
      ...current,
      [key]: value,
      ...(key === 'category' ? { subCategory: '全部' } : {}),
    }))
  }

  const subs = CATEGORIES.find((item) => item.name === filters.category)?.subs || []

  // 缺口细化到二级分类：只推荐衣橱里缺少的细类商品，并给出理由。
  const gapProducts = useMemo(() => {
    const ownedSubs = new Set(model.wardrobe.map((item) => `${item.category}/${item.subCategory}`))
    const ownedCategories = new Set(model.wardrobe.map((item) => item.category))
    return PRODUCTS.filter(
      (product) => !ownedSubs.has(`${product.category}/${product.subCategory}`)
        && (ownedCategories.has(product.category) || ['外套', '包', '配饰'].includes(product.category)),
    ).slice(0, 3)
  }, [model.wardrobe])

  const products = PRODUCTS.filter((product) => productMatches(product, filters))

  const cardProps = (product) => ({
    product,
    isGap: !model.wardrobe.some((item) => item.category === product.category && item.subCategory === product.subCategory),
    favorite: model.favoriteProductIds.includes(product.id),
    onToggleFavorite,
    onAddToWardrobe,
    onOpenDetail: setDetail,
    images,
  })

  return (
    <div className="page catalog-page shop-page">
      <div className="page-head editorial-head">
        <span className="eyebrow">03 / AFFORDABLE FINDS</span>
        <h1>Affordable Finds</h1>
        <p className="zh-sub">
          平价购衣 · {PRODUCTS.length} 件模拟商品，覆盖七大品类。所有品牌、店铺与链接均为演示数据，不能真实购买。
        </p>
      </div>

      {gapProducts.length > 0 && (
        <section className="gap-products">
          <div className="section-index">FOR YOUR WARDROBE / 根据衣橱缺口推荐</div>
          <div className="gap-product-grid">
            {gapProducts.map((product) => (
              <div className="gap-product" key={`gap-${product.id}`}>
                <GarmentVisual item={product} images={images} alt={product.name} fit="contain" />
                <div>
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price)} · {product.category}/{product.subCategory}</span>
                  <p className="gap-reason">{product.baseReason}</p>
                  <button type="button" className="link-btn" onClick={() => onAddToWardrobe(product)}>
                    加入我的衣橱
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="editorial-filter" aria-label="商品品类筛选">
        <button type="button" className={filters.category === '全部' ? 'active' : ''} onClick={() => setFilter('category', '全部')}>
          全部 <sup>{PRODUCTS.length}</sup>
        </button>
        {CATEGORY_NAMES.map((name) => (
          <button type="button" key={name} className={filters.category === name ? 'active' : ''} onClick={() => setFilter('category', name)}>
            {name}
          </button>
        ))}
      </nav>

      {subs.length > 0 && (
        <nav className="sub-filter" aria-label="商品细类筛选">
          <button type="button" className={filters.subCategory === '全部' ? 'active' : ''} onClick={() => setFilter('subCategory', '全部')}>
            全部细类
          </button>
          {subs.map((name) => (
            <button type="button" key={name} className={filters.subCategory === name ? 'active' : ''} onClick={() => setFilter('subCategory', name)}>
              {name}
            </button>
          ))}
        </nav>
      )}

      <nav className="editorial-filter secondary" aria-label="商品多维筛选">
        <select value={filters.style} onChange={(e) => setFilter('style', e.target.value)} aria-label="风格筛选">
          <option value="全部">全部风格</option>
          {STYLES.map((style) => <option key={style} value={style}>{style}</option>)}
        </select>
        <select value={filters.color} onChange={(e) => setFilter('color', e.target.value)} aria-label="颜色筛选">
          <option value="全部">全部颜色</option>
          {COLORS.map((color) => <option key={color} value={color}>{color}</option>)}
        </select>
        <select value={filters.occasion} onChange={(e) => setFilter('occasion', e.target.value)} aria-label="场景筛选">
          <option value="全部">全部场景</option>
          {OCCASIONS.map((occasion) => <option key={occasion} value={occasion}>{occasion}</option>)}
        </select>
        <select value={filters.budget} onChange={(e) => setFilter('budget', e.target.value)} aria-label="预算筛选">
          {BUDGETS.map((budget) => <option key={budget.id} value={budget.id}>{budget.label}</option>)}
        </select>
        <button type="button" className="btn-quiet" onClick={() => setFilters({ category: '全部', subCategory: '全部', style: '全部', color: '全部', budget: 'all', occasion: '全部' })}>
          重置筛选
        </button>
      </nav>

      <div className="catalog-meta">
        <span>{String(products.length).padStart(2, '0')} PIECES</span>
        <span>{model.favoriteProductIds.length} IN WISHLIST</span>
        <span>DEMO LINKS ONLY</span>
      </div>

      <div className="product-catalog">
        {products.length ? (
          products.map((product) => <ProductCard key={product.id} {...cardProps(product)} />)
        ) : (
          <div className="empty-line">这个筛选组合下暂时没有商品，换个条件试试。<EmptyEditorial /></div>
        )}
      </div>

      <ProductDetail
        product={detail}
        isGap={detail ? !model.wardrobe.some((item) => item.category === detail.category && item.subCategory === detail.subCategory) : false}
        favorite={detail ? model.favoriteProductIds.includes(detail.id) : false}
        images={images}
        onClose={() => setDetail(null)}
        onToggleFavorite={onToggleFavorite}
        onAddToWardrobe={onAddToWardrobe}
      />
    </div>
  )
}
