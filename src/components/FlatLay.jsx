import { useEffect, useState } from 'react'
import { flatLaySignature, renderFlatLay } from '../utils/flatLay.js'

export default function FlatLay({
  plan,
  images,
  className = '',
  compact = false,
  downloadable = false,
  showNote = true,
}) {
  const pieces = plan?.pieces || []
  const signature = flatLaySignature(pieces, images, plan?.title || '')
  const [state, setState] = useState({ signature: '', src: '', cutouts: 0, missing: 0 })
  const busy = state.signature !== signature

  useEffect(() => {
    let alive = true
    renderFlatLay(pieces, images, { title: plan?.title || '' })
      .then((result) => {
        if (alive) setState({ ...result, signature })
      })
      .catch(() => {
        if (alive) setState({ signature, src: '', cutouts: 0, missing: 0 })
      })
    return () => {
      alive = false
    }
    // signature 已包含所有影响画面的单品与图片信息，避免无关渲染重复合成。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  const note = `${state.cutouts ? '已尝试本地抠图 · ' : ''}真实单品合成 · 效果示意，非真实试穿`
  const fileName = `closet-ai-${String(plan?.id || 'look').replace(/[^a-zA-Z0-9-]/g, '-')}.jpg`

  return (
    <figure className={`flatlay ${compact ? 'compact' : ''} ${className}`}>
      <div className="flatlay-frame">
        {state.signature === signature && state.src ? (
          <img src={state.src} alt={`${plan?.title || '搭配'}的真实单品平铺示意图`} />
        ) : (
          <div className="flatlay-loading">{busy ? '正在合成真实单品示意图…' : '示意图暂时无法生成'}</div>
        )}
      </div>
      {(showNote || downloadable) && (
        <figcaption className="flatlay-caption">
          <span>{showNote ? note : ''}</span>
          {downloadable && state.src && state.signature === signature && (
            <a className="link-btn" href={state.src} download={fileName}>
              下载示意图
            </a>
          )}
        </figcaption>
      )}
    </figure>
  )
}
