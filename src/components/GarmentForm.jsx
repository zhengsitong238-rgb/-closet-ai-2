import { useEffect, useState } from 'react'
import { CATEGORIES, COLORS, OCCASIONS, SEASONS, STYLES } from '../data/constants.js'
import ImagePicker from './ImagePicker.jsx'
import { recognizeGarment } from '../utils/aiClient.js'
import Modal from './Modal.jsx'

const EMPTY_FORM = {
  name: '',
  category: '上装',
  subCategory: 'T恤',
  color: '米',
  style: ['简约'],
  occasions: [],
  season: '四季',
  size: '',
  price: '',
  note: '',
  inspirationUrl: '',
}

function toList(value) {
  if (Array.isArray(value)) return value.map(String)
  if (typeof value === 'string' && value) return [value]
  return []
}

function initialForm(initial) {
  if (!initial) return { ...EMPTY_FORM, style: [...EMPTY_FORM.style], occasions: [] }
  return {
    name: initial.name || '',
    category: initial.category || '上装',
    subCategory: initial.subCategory || '其他',
    color: initial.color || '米',
    style: Array.isArray(initial.style) ? initial.style : [],
    occasions: toList(initial.occasions || initial.scene),
    season: initial.season || '四季',
    size: initial.size || '',
    price: initial.price != null && initial.price !== '' ? String(initial.price) : '',
    note: typeof initial.note === 'string' ? initial.note : '',
    inspirationUrl: initial.inspirationUrl || '',
  }
}

export default function GarmentForm({ open, initial, images = {}, onSubmit, onClose, notify }) {
  const [form, setForm] = useState(() => initialForm(initial))
  // 编辑时展示 IndexedDB 里的原始图片预览；这个值只是预览，不是需要重新保存的文件。
  const initialPhoto = initial?.image || (initial?.imageId ? images[initial.imageId] || '' : '')
  const [photo, setPhoto] = useState(initialPhoto)
  const [photoChanged, setPhotoChanged] = useState(false)
  const [recognizing, setRecognizing] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const activeCategory = CATEGORIES.find((item) => item.name === form.category)
  const subs = activeCategory?.subs?.length ? activeCategory.subs : ['其他']

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function chooseCategory(name) {
    const category = CATEGORIES.find((item) => item.name === name)
    setForm((current) => ({
      ...current,
      category: name,
      subCategory: category?.subs?.[0] || '其他',
    }))
  }

  function toggleStyle(style) {
    setForm((current) => ({
      ...current,
      style: current.style.includes(style)
        ? current.style.filter((item) => item !== style)
        : [...current.style, style],
    }))
  }

  function toggleOccasion(occasion) {
    setForm((current) => ({
      ...current,
      occasions: current.occasions.includes(occasion)
        ? current.occasions.filter((item) => item !== occasion)
        : [...current.occasions, occasion],
    }))
  }

  async function autoFill() {
    if (!photo) {
      notify('请先选择一张本地图片，再进行识别。', 'error')
      return
    }
    setRecognizing(true)
    const result = await recognizeGarment(photo)
    setRecognizing(false)
    if (result.source !== 'qwen-vision') {
      notify(result.message || 'AI 识别未启用，请手动填写属性。', 'error')
      return
    }
    setForm((current) => ({
      ...current,
      name: current.name || result.subCategory || result.category || current.name,
      category: CATEGORIES.some((item) => item.name === result.category) ? result.category : current.category,
      subCategory: result.subCategory || current.subCategory,
      color: COLORS.includes(result.color) ? result.color : current.color,
      style: (result.style || []).filter((style) => STYLES.includes(style)).slice(0, 4) || current.style,
    }))
    notify('真实 AI 已填入识别结果，请核对后保存。')
  }

  function submit(event) {
    event.preventDefault()
    const name = form.name.trim()
    if (!name) {
      notify('请先填写衣物名称。', 'error')
      return
    }
    const price = String(form.price).trim()
    if (price && !/^\d+(\.\d{1,2})?$/.test(price)) {
      notify('购买价格请填写非负数，最多两位小数。', 'error')
      return
    }
    onSubmit(
      {
        ...form,
        name,
        style: form.style,
        occasions: form.occasions,
        price: price === '' ? null : Number(price),
        note: form.note.trim(),
      },
      photoChanged ? photo : null,
      photoChanged,
    )
  }

  return (
    <Modal onClose={onClose} labelledBy="garment-form-title">
        <div className="modal-head">
          <div>
            <span className="overline">WARDROBE / {initial ? 'EDIT' : 'NEW'}</span>
            <h2 id="garment-form-title">{initial ? '编辑衣物' : '添加一件衣物'}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭弹窗">
            ×
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-photo">
              <span className="control-label">PHOTO / 图片</span>
              <ImagePicker
                value={photo}
                onChange={(next) => {
                  setPhoto(next)
                  setPhotoChanged(true)
                }}
                onError={(message) => notify(message, 'error')}
              />
              <button
                type="button"
                className="btn-quiet"
                style={{ marginTop: '10px' }}
                onClick={autoFill}
                disabled={recognizing}
              >
                {recognizing ? '正在识别…' : 'AI 识别并填入属性'}
              </button>
              <p className="field-hint">未启用收费 AI 时不会发起外部请求，请手动填写。</p>
            </div>

            <div className="form-fields">
              <label className="field">
                <span className="control-label">NAME / 衣物名称</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setField('name', event.target.value)}
                  placeholder="例如：米色针织开衫"
                  maxLength={40}
                />
              </label>

              <div className="field-row">
                <label className="field">
                  <span className="control-label">CATEGORY / 一级分类</span>
                  <select value={form.category} onChange={(event) => chooseCategory(event.target.value)}>
                    {CATEGORIES.map((item) => (
                      <option key={item.name} value={item.name}>{item.name}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span className="control-label">TYPE / 二级分类</span>
                  <select value={form.subCategory} onChange={(event) => setField('subCategory', event.target.value)}>
                    {subs.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="field-row">
                <label className="field">
                  <span className="control-label">COLOR / 颜色</span>
                  <select value={form.color} onChange={(event) => setField('color', event.target.value)}>
                    {COLORS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span className="control-label">SEASON / 季节</span>
                  <select value={form.season} onChange={(event) => setField('season', event.target.value)}>
                    {SEASONS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="field-row">
                <label className="field">
                  <span className="control-label">SIZE / 尺码（选填）</span>
                  <input
                    type="text"
                    value={form.size}
                    onChange={(event) => setField('size', event.target.value)}
                    placeholder="例如：M / 38"
                    maxLength={20}
                  />
                </label>
                <label className="field">
                  <span className="control-label">PRICE / 购买价格（选填）</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(event) => setField('price', event.target.value)}
                    placeholder="例如：199"
                  />
                </label>
              </div>

              <div className="field">
                <span className="control-label">OCCASION / 适用场景（可多选）</span>
                <div className="chip-options">
                  {OCCASIONS.map((occasion) => (
                    <button
                      type="button"
                      key={occasion}
                      className={form.occasions.includes(occasion) ? 'chip active' : 'chip'}
                      onClick={() => toggleOccasion(occasion)}
                      aria-pressed={form.occasions.includes(occasion)}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
                <p className="field-hint">场景会用于智能搭配的场景匹配，不选则作为通用单品。</p>
              </div>

              <label className="field">
                <span className="control-label">NOTE / 备注（选填）</span>
                <textarea
                  value={form.note}
                  onChange={(event) => setField('note', event.target.value)}
                  placeholder="例如：直播间买的，稍微偏大；洗过一次缩水。"
                  maxLength={300}
                  rows={3}
                />
              </label>

              <label className="field">
                <span className="control-label">INSPIRATION / 灵感原帖链接（选填）</span>
                <input
                  type="url"
                  value={form.inspirationUrl}
                  onChange={(event) => setField('inspirationUrl', event.target.value)}
                  placeholder="https://…  仅记录来源，不会自动抓取图片"
                />
              </label>

              <div className="field">
                <span className="control-label">STYLE / 风格（可多选）</span>
                <div className="chip-options">
                  {STYLES.map((style) => (
                    <button
                      type="button"
                      key={style}
                      className={form.style.includes(style) ? 'chip active' : 'chip'}
                      onClick={() => toggleStyle(style)}
                      aria-pressed={form.style.includes(style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn-quiet" onClick={onClose}>取消</button>
            <button type="submit" className="btn-primary">{initial ? '保存修改' : '加入衣橱'}</button>
          </div>
        </form>
    </Modal>
  )
}
