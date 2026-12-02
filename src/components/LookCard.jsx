import { useState } from 'react'
import { OUTFIT_SLOTS } from '../data/constants.js'
import { alternativesFor } from '../utils/outfit.js'
import GarmentVisual from './GarmentVisual.jsx'
import FlatLay from './FlatLay.jsx'

export default function LookCard({
  plan,
  index = 0,
  images,
  wardrobe,
  saved = false,
  onSave,
  onConfirm,
  onReplace,
}) {
  const [replacingSlot, setReplacingSlot] = useState('')
  const number = String(index + 1).padStart(2, '0')
  const ctx = [plan.weather || '', plan.season || '四季', plan.preference || 'balanced']
  const alternatives = replacingSlot
    ? alternativesFor(wardrobe, replacingSlot, plan.pieces.find((piece) => piece.key === replacingSlot)?.item?.id, plan.occasion, plan.style, 5, ...ctx)
    : []

  return (
    <article className="look-card">
      <div className="look-card-head">
        <span className="overline">
          LOOK {number} · {plan.occasion} / {plan.style}
          {plan.weather ? ` · ${plan.weather}` : ''}
        </span>
        <h3>{plan.title}</h3>
      </div>

      <FlatLay
        plan={{ ...plan, pieces: plan.pieces.filter((piece) => piece.item) }}
        images={images}
        className="look-flatlay"
        downloadable
      />

      <div className="piece-strip-head">THE PIECES / 单品明细</div>
      <div className="look-photo-strip">
        {plan.pieces.map((piece) => (
          <figure className="look-piece" key={`${plan.id}-${piece.key}`}>
            {piece.item ? (
              <>
                <GarmentVisual item={piece.item} images={images} alt={piece.item.name} fit="contain" />
                <figcaption>
                  <span className="piece-slot">{piece.label}</span>
                  <strong>{piece.item.name}</strong>
                  <span>{piece.item.color} · {piece.item.subCategory}</span>
                </figcaption>
              </>
            ) : (
              <>
                <div className="look-piece-missing">缺 {piece.label}</div>
                <figcaption>
                  <span className="piece-slot">{piece.label}</span>
                  <strong className="missing-label">{piece.required ? '必选单品缺失' : '可选补充'}</strong>
                  <span>衣橱里还没有这一件</span>
                </figcaption>
              </>
            )}
          </figure>
        ))}
      </div>

      <p className="look-reason"><span>WHY THIS WORKS</span>{plan.reason}</p>

      {plan.gaps.length > 0 && (
        <p className="look-gaps">
          衣橱缺口：{plan.gaps.map((gap) => `${gap.label}${gap.required ? '（必选）' : '（可选）'}`).join('、')}。
          可以到平价购衣看看，也可以先不加。
        </p>
      )}

      <div className="look-actions">
        <button type="button" className="btn-quiet" onClick={() => onConfirm(plan)}>确认穿着</button>
        <button type="button" className={saved ? 'btn-quiet is-on' : 'btn-quiet'} onClick={() => onSave(plan)}>
          {saved ? '取消收藏' : '收藏这套'}
        </button>
      </div>

      <div className="replace-row">
        <span className="control-label">REPLACE / 替换单品</span>
        <div className="replace-buttons">
          {OUTFIT_SLOTS.map((slot) => {
            const available = alternativesFor(wardrobe, slot.key, plan.pieces.find((piece) => piece.key === slot.key)?.item?.id, plan.occasion, plan.style, 1, ...ctx)
            if (!available.length) return null
            return (
              <button
                type="button"
                key={slot.key}
                className={replacingSlot === slot.key ? 'chip active' : 'chip'}
                onClick={() => setReplacingSlot(replacingSlot === slot.key ? '' : slot.key)}
              >
                换{slot.label}
              </button>
            )
          })}
        </div>
      </div>

      {replacingSlot && (
        <div className="replace-panel">
          <div className="replace-panel-head">
            <span>从你的衣橱里选择{plan.pieces.find((piece) => piece.key === replacingSlot)?.label}</span>
            <button type="button" className="link-btn" onClick={() => setReplacingSlot('')}>收起</button>
          </div>
          <div className="replace-options">
            {alternatives.map(({ item }) => (
              <button
                type="button"
                className="replace-option"
                key={item.id}
                onClick={() => {
                  onReplace(replacingSlot, item.id)
                  setReplacingSlot('')
                }}
              >
                <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}
