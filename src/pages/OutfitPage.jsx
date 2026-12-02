import { useEffect, useMemo, useState } from 'react'
import { OCCASIONS, OUTFIT_SLOTS, PREFERENCES, SEASONS, STYLES, WEATHERS } from '../data/constants.js'
import {
  buildManualPlan,
  buildOutfitPlans,
  checkWardrobeReadiness,
  itemsForSlot,
  rebuildPlan,
} from '../utils/outfit.js'
import { uid } from '../utils/format.js'
import { buildHash } from '../utils/route.js'
import LookCard from '../components/LookCard.jsx'
import GarmentVisual from '../components/GarmentVisual.jsx'
import FlatLay from '../components/FlatLay.jsx'
import { getAiStatus } from '../utils/aiClient.js'
import EmptyEditorial from '../components/EmptyEditorial.jsx'

export default function OutfitPage({
  model,
  images,
  onSaveOutfit,
  onDeleteOutfit,
  onUpdateOutfit,
  onConfirmOutfit,
  notify,
}) {
  const initialStyle = model.profile.styles[0] || STYLES[0]
  const [mode, setMode] = useState('smart')
  const [occasion, setOccasion] = useState(OCCASIONS[0])
  const [style, setStyle] = useState(initialStyle)
  const [weather, setWeather] = useState('晴')
  const [season, setSeason] = useState('四季')
  const [preference, setPreference] = useState('balanced')
  const [seed, setSeed] = useState(0)
  const [aiStatus, setAiStatus] = useState({ mode: 'rules', aiEnabled: false })
  const [generating, setGenerating] = useState(false)
  const [selections, setSelections] = useState({})
  const [manualPlan, setManualPlan] = useState(null)
  const [smartPlans, setSmartPlans] = useState(
    () => buildOutfitPlans(model.wardrobe, OCCASIONS[0], initialStyle, 4, 0, '晴', '四季', 'balanced').plans,
  )

  useEffect(() => {
    let alive = true
    getAiStatus().then((status) => {
      if (alive) setAiStatus(status)
    })
    return () => {
      alive = false
    }
  }, [])

  const readiness = checkWardrobeReadiness(model.wardrobe)
  // 选择过程中的实时预览：只使用当前衣橱里已经选中的真实单品。
  const livePlan = useMemo(
    () => buildManualPlan(selections, model.wardrobe, occasion, style, 'preview-live', weather, season, preference),
    [selections, model.wardrobe, occasion, style, weather, season, preference],
  )
  const savedIds = new Set(model.outfits.map((outfit) => outfit.id))
  const isSaved = (plan) => savedIds.has(plan.id)

  // 收藏时保存的是单品 id；渲染时重新从当前衣橱取最新名称与图片。
  function hydrate(outfit) {
    return {
      ...outfit,
      pieces: (outfit.pieces || []).map((piece) => ({
        ...piece,
        item: piece.item ? model.wardrobe.find((item) => item.id === piece.item.id) || null : null,
      })),
      items: (outfit.items || [])
        .map((item) => model.wardrobe.find((entry) => entry.id === item.id))
        .filter(Boolean),
    }
  }

  function regenerate(
    nextOccasion = occasion,
    nextStyle = style,
    nextSeed = seed,
    nextWeather = weather,
    nextSeason = season,
    nextPreference = preference,
  ) {
    const result = buildOutfitPlans(
      model.wardrobe, nextOccasion, nextStyle, 4, nextSeed, nextWeather, nextSeason, nextPreference,
    )
    setSmartPlans(result.plans)
    if (!result.ready) {
      notify(`当前条件下衣橱还缺少${result.missing.map((slot) => slot.label).join('、')}，可调整季节/天气或先添加衣物。`, 'error')
    }
  }

  function chooseOccasion(value) {
    setOccasion(value)
    regenerate(value, style, seed, weather, season, preference)
  }

  function chooseStyle(value) {
    setStyle(value)
    regenerate(occasion, value, seed, weather, season, preference)
  }

  function chooseWeather(value) {
    setWeather(value)
    regenerate(occasion, style, seed, value, season, preference)
  }

  function chooseSeason(value) {
    setSeason(value)
    regenerate(occasion, style, seed, weather, value, preference)
  }

  function choosePreference(value) {
    setPreference(value)
    regenerate(occasion, style, seed, weather, season, value)
  }

  function nextBatch() {
    if (generating) return
    const nextSeed = seed + 1
    setSeed(nextSeed)
    setGenerating(true)
    // 规则算法是同步的，这里给一个短暂的加载反馈，让"生成"有明确过程感。
    window.setTimeout(() => {
      regenerate(occasion, style, nextSeed, weather, season, preference)
      setGenerating(false)
      notify('已换一批搭配')
    }, 420)
  }

  function chooseItem(slotKey, itemId) {
    setSelections((current) => ({
      ...current,
      [slotKey]: current[slotKey] === itemId ? '' : itemId,
    }))
    setManualPlan(null)
  }

  function generateManual() {
    if (!Object.values(selections).some(Boolean)) {
      notify('请至少选择一件自己的衣物。', 'error')
      return
    }
    setManualPlan(buildManualPlan(selections, model.wardrobe, occasion, style, uid('outfit'), weather, season, preference))
    notify('搭配已生成，可以继续替换单品')
  }

  function handleReplace(plan, slotKey, itemId) {
    const item = model.wardrobe.find((entry) => entry.id === itemId)
    if (!item) return
    const pieces = plan.pieces.map((piece) =>
      piece.key === slotKey ? { ...piece, item } : piece,
    )
    const next = rebuildPlan(plan, pieces)
    if (manualPlan && manualPlan.id === plan.id) {
      setManualPlan(next)
    } else {
      setSmartPlans((current) => current.map((entry) => (entry.id === plan.id ? next : entry)))
    }
    if (isSaved(plan)) onUpdateOutfit({ ...next, savedAt: plan.savedAt })
    notify(`已换成「${item.name}」`)
  }

  function handleSave(plan) {
    if (isSaved(plan)) {
      onDeleteOutfit(plan.id)
    } else {
      onSaveOutfit({ ...plan, savedAt: new Date().toISOString() })
    }
  }

  function loadSaved(savedOutfit) {
    const outfit = hydrate(savedOutfit)
    const nextSelections = {}
    outfit.pieces.forEach((piece) => {
      if (piece.item) nextSelections[piece.key] = piece.item.id
    })
    setSelections(nextSelections)
    setOccasion(outfit.occasion || OCCASIONS[0])
    setStyle(outfit.style || style)
    setWeather(outfit.weather || '晴')
    setSeason(outfit.season || '四季')
    setPreference(outfit.preference || 'balanced')
    setManualPlan(outfit)
    setMode('manual')
    notify('已载入自主搭配，可以继续调整')
  }

  return (
    <div className="page edit-page">
      <div className="page-head editorial-head">
        <span className="eyebrow">02 / DAILY EDIT</span>
        <h1>The Daily Edit</h1>
        <p className="zh-sub">每日穿搭 · 从你自己的衣橱里组合，不推荐衣橱里不存在的衣服。</p>
      </div>

      {!readiness.ready && (
        <div className="notice-block">
          <span className="overline">NEED A FEW PIECES</span>
          <p>
            衣橱还缺少{readiness.missing.map((slot) => slot.label).join('、')}，
            补齐后系统才能生成完整穿搭。你可以先添加衣物，或用已有单品做不完整搭配。
          </p>
          <a className="text-link" href={buildHash('wardrobe')}>去添加衣物 →</a>
        </div>
      )}

      <div className="mode-switch" role="tablist" aria-label="穿搭模式">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'manual'}
          className={mode === 'manual' ? 'active' : ''}
          onClick={() => setMode('manual')}
        >
          <span>01</span> 自主搭配
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'smart'}
          className={mode === 'smart' ? 'active' : ''}
          onClick={() => setMode('smart')}
        >
          <span>02</span> 智能推荐
        </button>
      </div>

      <div className="edit-layout">
        <aside className="edit-controls">
          <div className="control-block">
            <span className="control-label">OCCASION / 场景</span>
            <div className="control-options">
              {OCCASIONS.map((item) => (
                <button type="button" key={item} className={occasion === item ? 'active' : ''} onClick={() => chooseOccasion(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="control-label">STYLE / 风格</span>
            <div className="control-options">
              {STYLES.map((item) => (
                <button type="button" key={item} className={style === item ? 'active' : ''} onClick={() => chooseStyle(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="control-label">WEATHER / 天气</span>
            <div className="control-options">
              {WEATHERS.map((item) => (
                <button type="button" key={item} className={weather === item ? 'active' : ''} onClick={() => chooseWeather(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="control-label">SEASON / 季节</span>
            <div className="control-options">
              {SEASONS.map((item) => (
                <button type="button" key={item} className={season === item ? 'active' : ''} onClick={() => chooseSeason(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="control-label">PREFERENCE / 搭配偏好</span>
            <div className="control-options">
              {PREFERENCES.map((item) => (
                <button type="button" key={item.id} className={preference === item.id ? 'active' : ''} onClick={() => choosePreference(item.id)} title={item.note}>
                  {item.label}
                </button>
              ))}
            </div>
            <p className="field-hint">{PREFERENCES.find((item) => item.id === preference)?.note}</p>
          </div>

          <p className="control-note">
            当前衣橱有 {model.wardrobe.length} 件衣物，推荐只从这些衣物中组合。
            当前来源：<strong>{aiStatus.aiEnabled ? '真实 AI 接口（会产生费用）' : '规则算法模拟，不是 AI'}</strong>。
            算法会综合场景、风格、季节、天气、色彩协调、版型比例、材质厚度与层次关系，并对明显冲突（如雨天穿麂皮鞋、面试穿运动鞋）直接排除。
            {!aiStatus.ok ? ' 本地后端未启动，未发起任何外部请求。' : ''}
          </p>
        </aside>

        <section className="edit-content">
          {mode === 'manual' ? (
            <>
              <div className="section-index">A / BUILD IT YOURSELF</div>
              <p className="mode-intro">
                从自己的衣橱里逐件选择，示意图会随选择实时更新；生成后仍然可以一键替换任何单品。
                图片来自你的真实衣物，本地尝试抠图后按穿搭比例排版，不是试穿效果。
              </p>

              <div className="slot-grid">
                {OUTFIT_SLOTS.map((slot) => {
                  const options = itemsForSlot(model.wardrobe, slot.key)
                  return (
                    <div className="slot-panel" key={slot.key}>
                      <div className="slot-panel-head">
                        <span>{slot.label}{slot.required ? ' · 必选' : ' · 可选'}</span>
                        <small>{options.length} 件可选</small>
                      </div>
                      {options.length ? (
                        <div className="slot-options">
                          {options.map((item) => (
                            <button
                              type="button"
                              key={item.id}
                              className={selections[slot.key] === item.id ? 'slot-option active' : 'slot-option'}
                              onClick={() => chooseItem(slot.key, item.id)}
                              aria-pressed={selections[slot.key] === item.id}
                            >
                              <GarmentVisual item={item} images={images} alt={item.name} fit="contain" />
                              <span>{item.name}</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="slot-empty">
                          还没有{slot.label}，<a href={buildHash('wardrobe')}>去添加</a>
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="selection-summary with-preview">
                <div className="live-preview">
                  <span className="control-label">LIVE PREVIEW / 实时示意</span>
                  {livePlan ? (
                    <FlatLay
                      plan={{ ...livePlan, pieces: livePlan.pieces.filter((piece) => piece.item) }}
                      images={images}
                      compact
                      showNote={false}
                    />
                  ) : (
                    <div className="live-preview-empty">选好第一件单品后，这里会实时合成搭配示意图。</div>
                  )}
                </div>
                <div className="selection-detail">
                  <span className="control-label">CURRENT SELECTION / 当前选择</span>
                  <div className="selection-chips">
                    {OUTFIT_SLOTS.map((slot) => {
                      const item = model.wardrobe.find((entry) => entry.id === selections[slot.key])
                      return (
                        <button
                          type="button"
                          key={slot.key}
                          className={item ? 'selection-chip' : 'selection-chip empty'}
                          onClick={() => item && chooseItem(slot.key, item.id)}
                          disabled={!item}
                        >
                          {slot.label}：{item ? item.name : '未选'}
                          {item ? ' ×' : ''}
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" className="btn-primary" onClick={generateManual}>生成这套搭配</button>
                </div>
              </div>

              {manualPlan && (
                <div className="look-list">
                  <LookCard
                    plan={manualPlan}
                    index={0}
                    images={images}
                    wardrobe={model.wardrobe}
                    saved={isSaved(manualPlan)}
                    onSave={handleSave}
                    onConfirm={onConfirmOutfit}
                    onReplace={(slotKey, itemId) => handleReplace(manualPlan, slotKey, itemId)}
                  />
                </div>
              )}
            </>
          ) : (
            <>
              <div className="section-title-row">
                <div className="section-index">B / THREE TO FIVE WAYS</div>
                <button type="button" className="btn-quiet" onClick={nextBatch} disabled={!readiness.ready || generating}>
                  {generating ? '正在生成…' : '换一批搭配'}
                </button>
              </div>
              <p className="mode-intro">每次从真实衣橱里重新组合，生成 4 套在品类、颜色和搭配思路上都不同的方案；连衣裙也可以作为主体。</p>

              {generating && <div className="outfit-loading" role="status">正在从你的衣橱重新组合搭配…</div>}

              <div className="look-list">
                {!generating && smartPlans.length ? (
                  smartPlans.map((plan, index) => (
                    <LookCard
                      key={plan.id}
                      plan={plan}
                      index={index}
                      images={images}
                      wardrobe={model.wardrobe}
                      saved={isSaved(plan)}
                      onSave={handleSave}
                      onConfirm={onConfirmOutfit}
                      onReplace={(slotKey, itemId) => handleReplace(plan, slotKey, itemId)}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <span className="overline">NOT ENOUGH PIECES</span>
                    <h2>暂时无法生成穿搭。</h2>
                    <p>至少需要上装、下装和鞋各一件。先去衣橱补充，再来试试。</p>
                    <EmptyEditorial />
                    <a className="btn-primary" href={buildHash('wardrobe')}>去我的衣橱</a>
                  </div>
                )}
              </div>
            </>
          )}

          {model.outfits.length > 0 && (
            <section className="saved-outfits">
              <div className="section-index">SAVED LOOKS / 已收藏搭配</div>
              <div className="saved-list">
                {model.outfits.map((savedOutfit) => {
                  const outfit = hydrate(savedOutfit)
                  return (
                  <article className="saved-item" key={outfit.id}>
                    <div className="saved-thumbs">
                      {outfit.pieces?.filter((piece) => piece.item).slice(0, 4).map((piece) => (
                        <GarmentVisual key={piece.key} item={piece.item} images={images} alt={piece.item.name} fit="contain" />
                      ))}
                    </div>
                    <div className="saved-copy">
                      <h3>{outfit.title}</h3>
                      <p>{outfit.occasion} / {outfit.style} · {outfit.items?.length || 0} 件单品</p>
                    </div>
                    <div className="saved-actions">
                      <button type="button" className="link-btn" onClick={() => loadSaved(outfit)}>载入搭配</button>
                      <button type="button" className="link-btn" onClick={() => onConfirmOutfit(outfit)}>确认穿着</button>
                      <button type="button" className="link-btn danger" onClick={() => onDeleteOutfit(outfit.id)}>取消收藏</button>
                    </div>
                  </article>
                  )
                })}
              </div>
            </section>
          )}
        </section>
      </div>
    </div>
  )
}
