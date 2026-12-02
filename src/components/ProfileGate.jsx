import { useEffect, useRef, useState } from 'react'
import { STYLES } from '../data/constants.js'
import { compressImage } from '../utils/image.js'

// 个人档案入口页：开场动画之后、首页之前的全屏品牌欢迎页。
// 首次进入为创建模式；本地已有档案时为确认模式（展示头像/昵称/风格，进入衣橱）。
// 本地档案体验，不伪装成云端账号登录；档案与衣物数据都保存在同一份本地模型里，
// 编辑资料 / 切换档案都不会清空衣橱。
export default function ProfileGate({ profile, images, onSave, onChangeAvatar, onEnter, notify }) {
  const hasProfile = Boolean(profile?.nickname)
  const [mode, setMode] = useState(hasProfile ? 'confirm' : 'create')
  const [form, setForm] = useState(() => ({
    nickname: profile?.nickname || '',
    height: profile?.height || '',
    weight: profile?.weight || '',
    city: profile?.city || '',
    size: profile?.size || '',
    styles: Array.isArray(profile?.styles) ? [...profile.styles] : [],
    avatarId: profile?.avatarId || '',
  }))
  const [avatarPreview, setAvatarPreview] = useState(() =>
    profile?.avatarId && images?.[profile.avatarId] ? images[profile.avatarId] : '',
  )
  const [saving, setSaving] = useState(false)
  const fileRef = useRef(null)

  useEffect(() => {
    if (profile?.avatarId && images?.[profile.avatarId]) {
      setAvatarPreview(images[profile.avatarId])
    }
  }, [profile?.avatarId, images])

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const toggleStyle = (style) =>
    setForm((current) => ({
      ...current,
      styles: current.styles.includes(style)
        ? current.styles.filter((item) => item !== style)
        : [...current.styles, style],
    }))

  async function pickAvatar(event) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await compressImage(file)
      const avatarId = await onChangeAvatar(dataUrl)
      setForm((current) => ({ ...current, avatarId }))
      setAvatarPreview(dataUrl)
    } catch {
      notify('头像保存失败，请重试或用默认头像。', 'error')
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (!String(form.nickname || '').trim()) {
      notify('请先填写昵称，这是进入衣橱的称呼。', 'error')
      return
    }
    setSaving(true)
    try {
      onSave({
        nickname: String(form.nickname).trim(),
        height: String(form.height || ''),
        weight: String(form.weight || ''),
        city: String(form.city || ''),
        size: String(form.size || ''),
        styles: form.styles,
        avatarId: form.avatarId || '',
        createdAt: profile?.createdAt || new Date().toISOString(),
      })
      onEnter()
    } finally {
      setSaving(false)
    }
  }

  // 切换档案：清空档案展示信息让用户重新创建，但绝不触碰衣橱数据。
  function switchProfile() {
    onSave({
      nickname: '', height: '', weight: '', city: '', size: '', styles: [], avatarId: '', createdAt: '',
    })
    setForm({ nickname: '', height: '', weight: '', city: '', size: '', styles: [], avatarId: '' })
    setAvatarPreview('')
    setMode('create')
  }

  const avatar = avatarPreview

  return (
    <div className="gate-screen" role="main">
      <div className="gate-inner">
        <div className="gate-mark">CLOSET AI</div>

        {mode === 'confirm' ? (
          <div className="gate-confirm">
            <div className="gate-avatar gate-avatar-lg">
              {avatar ? <img src={avatar} alt="我的头像" /> : <span>{(profile.nickname || 'C').slice(0, 1)}</span>}
            </div>
            <p className="gate-overline">WELCOME BACK</p>
            <h1 className="gate-title">YOUR PERSONAL WARDROBE</h1>
            <p className="gate-subtitle">Let's make your wardrobe yours.</p>
            <p className="gate-hello">欢迎回来,{profile.nickname}</p>
            <div className="gate-profile-meta">
              {profile.city && <span>{profile.city}</span>}
              {profile.height && <span>{profile.height} cm</span>}
              {profile.weight && <span>{profile.weight} kg</span>}
            </div>
            {profile.styles?.length > 0 && (
              <div className="gate-style-tags">
                {profile.styles.map((style) => <span key={style} className="gate-tag">{style}</span>)}
              </div>
            )}
            <div className="gate-actions">
              <button type="button" className="gate-btn primary" onClick={onEnter}>进入我的衣橱</button>
              <button type="button" className="gate-btn ghost" onClick={() => setMode('edit')}>编辑个人资料</button>
              <button type="button" className="gate-btn text" onClick={switchProfile}>切换档案</button>
            </div>
            <p className="gate-note">本地档案 · 数据仅保存在这台设备，不涉及云端账号</p>
          </div>
        ) : (
          <form className="gate-create" onSubmit={submit}>
            <p className="gate-overline">A WARDROBE THAT'S YOURS</p>
            <h1 className="gate-title">YOUR PERSONAL WARDROBE</h1>
            <p className="gate-subtitle">Let's make your wardrobe yours.</p>

            <button
              type="button"
              className="gate-avatar gate-avatar-lg editable"
              onClick={() => fileRef.current?.click()}
              aria-label="设置头像"
            >
              {avatar ? <img src={avatar} alt="头像预览" /> : <span>＋</span>}
            </button>
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickAvatar} />
            <p className="gate-avatar-hint">点击添加头像（可选）</p>

            <div className="gate-fields">
              <label className="gate-field">
                <span>Nickname / 昵称 *</span>
                <input
                  type="text"
                  value={form.nickname}
                  onChange={(e) => setField('nickname', e.target.value)}
                  placeholder="怎么称呼你"
                  required
                />
              </label>
              <div className="gate-field-row">
                <label className="gate-field">
                  <span>Height / 身高（cm）</span>
                  <input type="number" value={form.height} onChange={(e) => setField('height', e.target.value)} placeholder="选填" />
                </label>
                <label className="gate-field">
                  <span>Weight / 体重（kg）</span>
                  <input type="number" value={form.weight} onChange={(e) => setField('weight', e.target.value)} placeholder="选填" />
                </label>
              </div>
              <div className="gate-field-row">
                <label className="gate-field">
                  <span>City / 城市</span>
                  <input type="text" value={form.city} onChange={(e) => setField('city', e.target.value)} placeholder="例如：杭州" />
                </label>
                <label className="gate-field">
                  <span>Size / 常用尺码</span>
                  <input type="text" value={form.size} onChange={(e) => setField('size', e.target.value)} placeholder="例如 M" />
                </label>
              </div>
              <div className="gate-field">
                <span>Style / 喜欢的穿搭风格（可多选）</span>
                <div className="gate-styles">
                  {STYLES.map((style) => (
                    <button
                      type="button"
                      key={style}
                      className={form.styles.includes(style) ? 'gate-style-chip active' : 'gate-style-chip'}
                      onClick={() => toggleStyle(style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="gate-actions">
              <button type="submit" className="gate-btn primary" disabled={saving}>
                {saving ? '创建中…' : 'CREATE MY WARDROBE'}
              </button>
              {mode === 'edit' && (
                <button type="button" className="gate-btn text" onClick={() => setMode('confirm')}>取消编辑</button>
              )}
            </div>
            <p className="gate-note">本地档案 · 不涉及真实手机号、验证码或收费登录</p>
          </form>
        )}
      </div>
    </div>
  )
}
