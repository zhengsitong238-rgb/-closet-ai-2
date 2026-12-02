import { useEffect, useState } from 'react'
import { STYLES } from '../data/constants.js'
import Modal from './Modal.jsx'

export default function ProfileForm({ open, profile, onSubmit, onClose, notify }) {
  const [form, setForm] = useState(profile || {})

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const toggleStyle = (style) =>
    setForm((current) => ({
      ...current,
      styles: (current.styles || []).includes(style)
        ? current.styles.filter((item) => item !== style)
        : [...(current.styles || []), style],
    }))

  function submit(event) {
    event.preventDefault()
    if (!String(form.height || '').trim() && !String(form.weight || '').trim()) {
      notify('至少填写身高或体重，方便后续参考。', 'error')
      return
    }
    onSubmit({
      height: String(form.height || ''),
      weight: String(form.weight || ''),
      city: String(form.city || ''),
      size: String(form.size || ''),
      styles: Array.isArray(form.styles) ? form.styles : [],
    })
  }

  return (
    <Modal onClose={onClose} labelledBy="profile-title">
        <div className="modal-head">
          <div>
            <span className="overline">PROFILE / 个人档案</span>
            <h2 id="profile-title">完善我的资料</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭弹窗">×</button>
        </div>
        <form onSubmit={submit}>
          <div className="form-fields" style={{ padding: '28px 32px' }}>
            <div className="field-row">
              <label className="field">
                <span className="control-label">HEIGHT / 身高（cm）</span>
                <input type="number" value={form.height || ''} onChange={(event) => setField('height', event.target.value)} />
              </label>
              <label className="field">
                <span className="control-label">WEIGHT / 体重（kg）</span>
                <input type="number" value={form.weight || ''} onChange={(event) => setField('weight', event.target.value)} />
              </label>
            </div>
            <div className="field-row">
              <label className="field">
                <span className="control-label">CITY / 城市</span>
                <input type="text" value={form.city || ''} onChange={(event) => setField('city', event.target.value)} placeholder="例如：杭州" />
              </label>
              <label className="field">
                <span className="control-label">SIZE / 常用尺码</span>
                <input type="text" value={form.size || ''} onChange={(event) => setField('size', event.target.value)} placeholder="例如：M" />
              </label>
            </div>
            <div className="field">
              <span className="control-label">STYLE / 风格偏好（可多选）</span>
              <div className="chip-options">
                {STYLES.map((style) => (
                  <button
                    type="button"
                    key={style}
                    className={(form.styles || []).includes(style) ? 'chip active' : 'chip'}
                    onClick={() => toggleStyle(style)}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-foot">
            <button type="button" className="btn-quiet" onClick={onClose}>取消</button>
            <button type="submit" className="btn-primary">保存档案</button>
          </div>
        </form>
    </Modal>
  )
}
