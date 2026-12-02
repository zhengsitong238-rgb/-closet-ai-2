import { useEffect, useState } from 'react'
import { CATEGORIES, CONDITIONS, STYLES } from '../data/constants.js'
import ImagePicker from './ImagePicker.jsx'
import Modal from './Modal.jsx'

const EMPTY = {
  name: '', category: '上装', subCategory: 'T恤', color: '米', style: '简约',
  size: '', condition: '几乎全新', want: '', intent: '换同类单品', description: '',
}

// 发布闲置表单：图片先压缩（ImagePicker），由上层存入 IndexedDB；不涉及真实交易。
export default function ListingForm({ open, onSubmit, onClose, notify }) {
  const [form, setForm] = useState({ ...EMPTY })
  const [photo, setPhoto] = useState('')

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null
  const subs = CATEGORIES.find((item) => item.name === form.category)?.subs || []
  const setField = (key, value) => setForm((current) => ({
    ...current,
    [key]: value,
    ...(key === 'category' ? { subCategory: subs[0] || '其他' } : {}),
  }))

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) { notify('请填写衣物名称。', 'error'); return }
    if (!form.want.trim()) { notify('请填写想换的单品。', 'error'); return }
    onSubmit(
      { ...form, name: form.name.trim(), want: form.want.trim(), description: form.description.trim() },
      photo,
    )
  }

  return (
    <Modal onClose={onClose} labelledBy="listing-form-title" className="listing-form-modal">
        <div className="modal-head">
          <div>
            <span className="overline">REWEAR / NEW LISTING · 演示发布</span>
            <h2 id="listing-form-title">发布闲置衣物</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭">×</button>
        </div>

        <form onSubmit={submit} className="modal-body">
          <div className="form-grid">
            <div className="form-photo-col">
              <span className="control-label">PHOTO / 衣物图片</span>
              <ImagePicker
                value={photo}
                onChange={(dataUrl) => setPhoto(dataUrl)}
                onError={(message) => notify(message, 'error')}
              />
            </div>
            <div className="form-fields-col">
              <label className="field">
                <span className="control-label">NAME / 衣物名称</span>
                <input type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="例如：米色针织开衫" maxLength={40} />
              </label>
              <div className="field-row">
                <label className="field">
                  <span className="control-label">CATEGORY / 类别</span>
                  <select value={form.category} onChange={(e) => setField('category', e.target.value)}>
                    {CATEGORIES.filter((c) => c.name !== '其他').map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span className="control-label">SUBCATEGORY / 细类</span>
                  <select value={form.subCategory} onChange={(e) => setField('subCategory', e.target.value)}>
                    {subs.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span className="control-label">COLOR / 颜色</span>
                  <input type="text" value={form.color} onChange={(e) => setField('color', e.target.value)} maxLength={10} />
                </label>
                <label className="field">
                  <span className="control-label">STYLE / 风格</span>
                  <select value={form.style} onChange={(e) => setField('style', e.target.value)}>
                    {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span className="control-label">SIZE / 尺码</span>
                  <input type="text" value={form.size} onChange={(e) => setField('size', e.target.value)} placeholder="M / 38" maxLength={12} />
                </label>
                <label className="field">
                  <span className="control-label">CONDITION / 成色</span>
                  <select value={form.condition} onChange={(e) => setField('condition', e.target.value)}>
                    {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span className="control-label">WANT / 想换</span>
                  <input type="text" value={form.want} onChange={(e) => setField('want', e.target.value)} placeholder="例如：衬衫" maxLength={30} />
                </label>
                <label className="field">
                  <span className="control-label">INTENT / 交换意向</span>
                  <input type="text" value={form.intent} onChange={(e) => setField('intent', e.target.value)} placeholder="换同类单品" maxLength={30} />
                </label>
              </div>
              <label className="field">
                <span className="control-label">DESCRIPTION / 商品描述</span>
                <textarea value={form.description} onChange={(e) => setField('description', e.target.value)} placeholder="简单描述衣物的状态与交换想法…" rows={3} maxLength={200} />
              </label>
            </div>
          </div>
          <p className="field-hint">这是一个演示功能：发布的内容只保存在你自己的浏览器里，不涉及真实交易、支付或聊天。</p>
          <div className="modal-foot">
            <button type="button" className="btn-quiet" onClick={onClose}>取消</button>
            <button type="submit" className="btn-primary">发布闲置</button>
          </div>
        </form>
    </Modal>
  )
}
