import { useRef, useState } from 'react'
import { compressImage } from '../utils/image.js'

export default function ImagePicker({ value = '', onChange, onError, compact = false }) {
  const fileRef = useRef(null)
  const [busy, setBusy] = useState(false)

  async function handleFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setBusy(true)
    try {
      const dataUrl = await compressImage(file)
      onChange(dataUrl)
    } catch (error) {
      onError(error.message || '图片处理失败。')
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  return (
    <div className={`image-picker ${compact ? 'compact' : ''}`}>
      <div className="image-picker-preview">
        {value ? (
          <img src={value} alt="待保存的衣物图片预览" />
        ) : (
          <span className="image-picker-empty">尚未选择图片</span>
        )}
      </div>
      <div className="image-picker-actions">
        <button type="button" className="btn-quiet" onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? '正在压缩…' : value ? '更换图片' : '选择本地图片'}
        </button>
        {value && (
          <button
            type="button"
            className="btn-quiet danger"
            onClick={() => onChange('')}
            disabled={busy}
          >
            删除图片
          </button>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="visually-hidden"
        onChange={handleFile}
      />
      <p className="field-hint">图片会先压缩，再保存到这台设备的浏览器里。</p>
    </div>
  )
}
