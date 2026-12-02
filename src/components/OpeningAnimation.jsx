import { useEffect, useState } from 'react'

const SESSION_KEY = 'closet-ai-intro-seen'

// 品牌开场动画：奶油白淡入 → CLOSET AI → Wear More, Buy Better. → 过渡首页。
// 只在本次会话首次打开播放一次，可跳过；不随 hash 页面切换重播。
export default function OpeningAnimation({ onDone }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem(SESSION_KEY) === '1' } catch { /* 隐私模式下忽略 */ }
    if (seen) { onDone(); return undefined }

    const mark = () => {
      try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* 忽略 */ }
    }
    const finish = () => { mark(); setLeaving(true) }
    const t1 = window.setTimeout(finish, 2600)
    const t2 = window.setTimeout(onDone, 3100) // 淡出 500ms 后卸载
    return () => { window.clearTimeout(t1); window.clearTimeout(t2) }
  }, [onDone])

  function skip() {
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* 忽略 */ }
    onDone()
  }

  return (
    <div className={`opening ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="品牌开场动画">
      <button type="button" className="opening-skip" onClick={skip}>跳过</button>
      <div className="opening-inner">
        <span className="opening-rule" />
        <h1 className="opening-brand">CLOSET AI</h1>
        <p className="opening-slogan">Wear More, Buy Better.</p>
        <span className="opening-rule" />
      </div>
    </div>
  )
}
