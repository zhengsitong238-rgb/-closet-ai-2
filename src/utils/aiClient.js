// 前端只调用本机后端，不直接接触 API Key。
// 后端未启用 AI 时，这里统一返回 source: 'rules'，界面必须明确标注这是规则算法。

const API_BASE = import.meta.env.VITE_AI_API_BASE || 'http://localhost:8787'

async function post(path, body) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`后端返回 ${response.status}`)
  return response.json()
}

export async function getAiStatus() {
  try {
    const response = await fetch(`${API_BASE}/api/health`)
    if (!response.ok) throw new Error('后端不可用')
    return await response.json()
  } catch {
    return { ok: false, aiEnabled: false, mode: 'rules', message: '后端未启动，使用本地规则算法。' }
  }
}

export async function recognizeGarment(dataUrl) {
  try {
    return await post('/api/ai/recognize', { imageBase64: dataUrl })
  } catch (error) {
    return { source: 'rules', available: false, message: `识别暂不可用：${error.message}` }
  }
}

export async function recommendOutfit(payload) {
  try {
    return await post('/api/ai/outfit', payload)
  } catch (error) {
    return { source: 'rules', available: false, plans: [], message: `AI 推荐暂不可用：${error.message}` }
  }
}

export async function recommendProducts(gaps, maxPrice) {
  try {
    return await post('/api/products/recommend', { gaps, maxPrice })
  } catch (error) {
    return { source: 'catalog-mock', products: [], message: `商品接口暂不可用：${error.message}` }
  }
}
