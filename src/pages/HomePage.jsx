import { useState } from 'react'
import { CATEGORY_NAMES } from '../data/constants.js'
import { buildHash } from '../utils/route.js'
import { buildOutfitPlans } from '../utils/outfit.js'
import { EDITORIAL_IMAGES } from '../utils/editorialImages.js'
import GarmentVisual from '../components/GarmentVisual.jsx'
import EmptyEditorial from '../components/EmptyEditorial.jsx'
import ProfileForm from '../components/ProfileForm.jsx'
import { daysSince } from '../utils/format.js'

export default function HomePage({ model, images, onUpdateProfile, notify }) {
  const [showProfile, setShowProfile] = useState(false)
  const now = new Date()
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const dateLabel = `${now.getMonth() + 1}月${now.getDate()}日 · ${weekdays[now.getDay()]}`
  const greeting = now.getHours() < 11 ? '早上好' : now.getHours() < 18 ? '下午好' : '晚上好'

  const wardrobe = model.wardrobe
  const missing = CATEGORY_NAMES.filter(
    (name) => !wardrobe.some((item) => item.category === name),
  )
  const featuredResult = buildOutfitPlans(wardrobe, '上课', model.profile.styles[0] || '简约', 1, 0)
  const featured = featuredResult.plans[0] || null
  const staleItems = wardrobe
    .filter((item) => (daysSince(item.lastWorn) ?? 0) > 30)
    .slice(0, 3)

  return (
    <div className="page home-page">
      <section className="home-hero">
        <div className="hero-media">
          <img src={EDITORIAL_IMAGES.hero} alt="军绿色飞行夹克商品图" />
        </div>
        <div className="hero-content">
          <span className="overline light">CLOSET AI / DIGITAL WARDROBE</span>
          <h1>Dress what<br />you own.</h1>
          <p className="hero-zh">重新发现衣橱里的每一种可能。</p>
          <div className="hero-foot">
            <span>{greeting} · {dateLabel} · {model.profile.city || '杭州'}</span>
            <button type="button" className="hero-link" onClick={() => setShowProfile(true)}>
              我的档案 · {model.profile.city || '杭州'} <span aria-hidden="true">→</span>
            </button>
            <a className="hero-link" href={buildHash('outfit')}>
              今日穿搭 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="section-index">01 / TODAY'S EDIT</div>
        {featured ? (
          <div className="today-grid">
            <figure className="today-image">
              <GarmentVisual
                item={featured.pieces[0]?.item}
                images={images}
                alt="今日推荐穿搭主图"
                fit="contain"
              />
              <figcaption>LOOK 01 — {dateLabel}</figcaption>
            </figure>
            <div className="today-copy">
              <span className="overline">RECOMMENDED FOR {featured.occasion}</span>
              <h2>{featured.title}</h2>
              <p className="lede">{featured.reason}</p>
              <div className="piece-list">
                {featured.pieces.map((piece) => (
                  <div className="piece-line" key={`home-${piece.key}`}>
                    <span>{piece.item ? piece.item.name : `缺 ${piece.label}`}</span>
                    <span>{piece.item ? `${piece.item.subCategory} · ${piece.item.color}` : '衣橱里还没有'}</span>
                  </div>
                ))}
              </div>
              <a className="text-link" href={buildHash('outfit')}>查看完整搭配 →</a>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <span className="overline">START HERE</span>
            <h2>先认识你的衣橱。</h2>
            <p>添加上装、下装和鞋之后，这里就会出现基于真实衣物的今日穿搭。</p>
            <EmptyEditorial />
            <a className="btn-primary" href={buildHash('wardrobe')}>添加衣物</a>
          </div>
        )}
      </section>

      <section className="editorial-section">
        <div className="section-index">02 / THE WARDROBE</div>
        <div className="section-title-row">
          <h2>衣橱里的日常</h2>
          <a className="text-link" href={buildHash('wardrobe')}>管理全部单品 →</a>
        </div>
        {wardrobe.length ? (
          <div className="wardrobe-preview">
            {wardrobe.slice(0, 6).map((item) => (
              <figure className="preview-item" key={`preview-${item.id}`}>
                <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
                <figcaption>
                  <span>{item.name}</span>
                  <small>{item.category} · {item.color}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="empty-line">衣橱里还没有衣物，先上传几件吧。</div>
        )}
      </section>

      <section className="editorial-section gap-section">
        <div className="gap-image">
          <img src={EDITORIAL_IMAGES.rack} alt="印花托特包商品图" loading="lazy" />
        </div>
        <div className="gap-copy">
          <div className="section-index">03 / THE MISSING PIECE</div>
          <h2>只补真正缺的那一件。</h2>
          <p>
            当前衣橱暂时没有：{missing.length ? missing.join('、') : '明显缺口'}。
            在平价购衣里按预算慢慢看，比一次性买齐更接近你自己的风格。
          </p>
          <a className="text-link" href={buildHash('shop')}>浏览平价购衣 →</a>
        </div>
      </section>

      {staleItems.length > 0 && (
        <section className="editorial-section">
          <div className="section-index">04 / TIME TO WEAR AGAIN</div>
          <div className="stale-list">
            {staleItems.map((item) => (
              <div className="stale-item" key={item.id}>
                <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
                <div>
                  <strong>{item.name}</strong>
                  <span>已经 {daysSince(item.lastWorn)} 天没穿了</span>
                </div>
              </div>
            ))}
          </div>
          <a className="text-link" href={buildHash('wardrobe')}>查看衣橱里所有久未穿着的单品 →</a>
        </section>
      )}

      <section className="exchange-strip">
        <p>不常穿的衣服，也可以有下一段日常。</p>
        <a className="text-link" href={buildHash('exchange')}>走进闲置交换 →</a>
      </section>

      {showProfile && <ProfileForm
        open
        profile={model.profile}
        onClose={() => setShowProfile(false)}
        onSubmit={(profile) => {
          onUpdateProfile(profile)
          setShowProfile(false)
        }}
        notify={notify}
      />}
    </div>
  )
}
