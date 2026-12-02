import { useEffect, useState } from 'react'
import { PAGES } from '../data/constants.js'
import { buildHash } from '../utils/route.js'

export default function Layout({ page, points, onOpenProfile, children }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app-shell">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="brand" href={buildHash('home')} aria-label="Closet AI 首页">
            <span className="brand-name">Closet AI</span>
            <span className="brand-sub">Wear More, Buy Better.</span>
          </a>

          <nav className="site-nav" aria-label="主导航">
            {PAGES.map((item) => (
              <a
                key={item.id}
                href={buildHash(item.id)}
                className={page === item.id ? 'active' : ''}
                aria-current={page === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-meta">
            <span className="header-points">{points} POINTS</span>
            <button
              type="button"
              className="profile-trigger"
              onClick={onOpenProfile}
              aria-label="打开个人档案"
              title="个人档案"
            >
              C
            </button>
          </div>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <span>Closet AI — Wear More, Buy Better.</span>
        <span>演示数据 · 不涉及真实交易</span>
      </footer>
    </div>
  )
}
