import { useRef, useState } from 'react'
import { CATEGORIES, COLORS } from '../data/constants.js'
import Modal from './Modal.jsx'

// 批量导入本地图片：用户把自己从电商/内容平台保存的单品图导入衣橱。
// 每张图片都由用户指定名称与分类，来源标记为 user-import，审核状态为待审核。
export default function BatchImport({ open, onClose, onImport, notify }) {
  const inputRef = useRef(null)
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)

  if (!open) return null

  function pickFiles(event) {
    const files = Array.from(event.target.files || [])
    const next = files.map((file, index) => ({
      key: `${Date.now()}-${index}`,
      file,
      preview: URL.createObjectURL(file),
      name: file.name.replace(/\.[^.]+$/, ''),
      category: '上装',
      subCategory: 'T恤',
      color: '米',
    }))
    setRows((current) => [...current, ...next])
    event.target.value = ''
  }

  function updateRow(key, field, value) {
    setRows((current) =>
      current.map((row) => {
        if (row.key !== key) return row
        if (field === 'category') {
          const cat = CATEGORIES.find((item) => item.name === value)
          return { ...row, category: value, subCategory: cat?.subs?.[0] || '其他' }
        }
        return { ...row, [field]: value }
      }),
    )
  }

  function removeRow(key) {
    setRows((current) => current.filter((row) => row.key !== key))
  }

  async function submit() {
    if (!rows.length) return
    setBusy(true)
    try {
      await onImport(rows)
      setRows([])
      onClose()
    } catch (error) {
      notify(error.message || '导入失败，请重试。', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal onClose={onClose} className="modal-panel import-panel" closeOnBackdrop={true}>
        <div className="modal-head">
          <div>
            <span className="overline">BATCH IMPORT / 批量导入</span>
            <h2>导入我的商品图片</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭">×</button>
        </div>
        <p className="modal-note">
          选择你从淘宝、天猫、小红书或品牌官网自行保存的<strong>单品图片</strong>。
          图片只保存在当前浏览器，来源标记为「我导入的素材 · 待审核」，不会覆盖任何示例衣物或你已上传的照片。
        </p>

        <button type="button" className="btn-primary" onClick={() => inputRef.current?.click()}>
          选择本地图片（可多选）
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={pickFiles}
        />

        {rows.length > 0 && (
          <div className="import-list">
            {rows.map((row) => (
              <div className="import-row" key={row.key}>
                <img src={row.preview} alt={row.name} />
                <div className="import-fields">
                  <label>
                    名称
                    <input value={row.name} onChange={(e) => updateRow(row.key, 'name', e.target.value)} />
                  </label>
                  <label>
                    分类
                    <select value={row.category} onChange={(e) => updateRow(row.key, 'category', e.target.value)}>
                      {CATEGORIES.map((cat) => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                    </select>
                  </label>
                  <label>
                    细类
                    <select value={row.subCategory} onChange={(e) => updateRow(row.key, 'subCategory', e.target.value)}>
                      {CATEGORIES.find((c) => c.name === row.category)?.subs?.map((sub) => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    颜色
                    <select value={row.color} onChange={(e) => updateRow(row.key, 'color', e.target.value)}>
                      {COLORS.map((color) => <option key={color} value={color}>{color}</option>)}
                    </select>
                  </label>
                </div>
                <button type="button" className="link-btn danger" onClick={() => removeRow(row.key)}>移除</button>
              </div>
            ))}
          </div>
        )}

        <div className="modal-actions">
          <button type="button" className="btn-quiet" onClick={onClose}>取消</button>
          <button type="button" className="btn-primary" disabled={!rows.length || busy} onClick={submit}>
            {busy ? '导入中…' : `导入 ${rows.length} 件`}
          </button>
        </div>
    </Modal>
  )
}
