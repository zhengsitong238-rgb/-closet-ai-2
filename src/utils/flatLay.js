// 真实单品平铺图合成。
// 设计原则：
// - 只使用衣橱中已存在的真实照片，不生成、不替换、不裁切衣物主体。
// - 按「上装 / 外套 / 下装 / 鞋 / 包 / 配饰」的真实穿搭关系动态排版，
//   未选择的品类完全不出现，不为填满画面而补图。
// - 尽量去除干净背景；无法可靠去除时保留原图，绝不硬抠。
// - 成品只在内存中缓存，不写入 localStorage / IndexedDB。

import { PLACEHOLDER_IMAGE, resolveDisplayImage } from './editorialImages.js'

export const FLATLAY_WIDTH = 900
export const FLATLAY_HEIGHT = 960
const LAYOUT_VERSION = 'v5'

// 同一品类使用统一视觉尺寸，保持原始比例，不做裁切。
const BASE = {
  top: { w: 330, h: 380, rotate: -2, z: 2 },
  dress: { w: 320, h: 440, rotate: 0, z: 2 },
  outer: { w: 350, h: 420, rotate: 4, z: 1 },
  bottom: { w: 300, h: 390, rotate: 1, z: 3 },
  shoes: { w: 260, h: 155, rotate: -4, z: 6 },
  bag: { w: 210, h: 210, rotate: 5, z: 4 },
  accessory: { w: 150, h: 140, rotate: -7, z: 5 },
}

const cache = new Map()
const CACHE_LIMIT = 16

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('图片加载失败'))
    image.src = src
  })
}

function channelMedian(values) {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)] || 0
}

// 从四边向内搜索接近背景色的连通区域，转为透明。
// 只处理背景干净的照片；主体占比异常时放弃，返回原图。
function cutoutNearUniformBackground(image) {
  const sourceWidth = image.width || image.naturalWidth
  const sourceHeight = image.height || image.naturalHeight
  const maxSide = 420
  const scale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight))
  const width = Math.max(1, Math.round(sourceWidth * scale))
  const height = Math.max(1, Math.round(sourceHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return { canvas: image, cutout: false }
  ctx.drawImage(image, 0, 0, width, height)

  let pixels
  try {
    pixels = ctx.getImageData(0, 0, width, height)
  } catch {
    return { canvas: image, cutout: false }
  }
  const data = pixels.data
  const total = width * height
  const sampleR = []
  const sampleG = []
  const sampleB = []
  const edge = Math.min(8, width, height)
  const pushSample = (x, y) => {
    const i = (y * width + x) * 4
    sampleR.push(data[i])
    sampleG.push(data[i + 1])
    sampleB.push(data[i + 2])
  }
  for (let y = 0; y < edge; y += 1) {
    for (let x = 0; x < edge; x += 1) {
      pushSample(x, y)
      pushSample(width - 1 - x, y)
      pushSample(x, height - 1 - y)
      pushSample(width - 1 - x, height - 1 - y)
    }
  }
  const bg = [channelMedian(sampleR), channelMedian(sampleG), channelMedian(sampleB)]
  // 背景颜色本身不统一（渐变、阴影、复杂场景）时不抠图，避免留下难看的半透明残影。
  const spread = (values) => {
    const sorted = [...values].sort((a, b) => a - b)
    return sorted[Math.floor(sorted.length * 0.9)] - sorted[Math.floor(sorted.length * 0.1)]
  }
  const backgroundSpread = Math.max(spread(sampleR), spread(sampleG), spread(sampleB))
  if (backgroundSpread > 26) return { canvas: image, cutout: false }
  const tolerance = 30

  const removed = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0
  const isBackground = (index) => {
    const i = index * 4
    return (
      Math.abs(data[i] - bg[0]) <= tolerance &&
      Math.abs(data[i + 1] - bg[1]) <= tolerance &&
      Math.abs(data[i + 2] - bg[2]) <= tolerance
    )
  }
  const enqueue = (index) => {
    if (removed[index]) return
    removed[index] = 1
    queue[tail] = index
    tail += 1
  }
  for (let x = 0; x < width; x += 1) {
    if (isBackground(x)) enqueue(x)
    if (isBackground((height - 1) * width + x)) enqueue((height - 1) * width + x)
  }
  for (let y = 0; y < height; y += 1) {
    if (isBackground(y * width)) enqueue(y * width)
    if (isBackground(y * width + width - 1)) enqueue(y * width + width - 1)
  }
  while (head < tail) {
    const index = queue[head]
    head += 1
    const x = index % width
    const y = Math.floor(index / width)
    if (x > 0 && !removed[index - 1] && isBackground(index - 1)) enqueue(index - 1)
    if (x < width - 1 && !removed[index + 1] && isBackground(index + 1)) enqueue(index + 1)
    if (y > 0 && !removed[index - width] && isBackground(index - width)) enqueue(index - width)
    if (y < height - 1 && !removed[index + width] && isBackground(index + width)) enqueue(index + width)
  }

  const ratio = tail / total
  if (ratio < 0.04 || ratio > 0.78) return { canvas: image, cutout: false }

  for (let index = 0; index < total; index += 1) {
    if (removed[index]) data[index * 4 + 3] = 0
  }
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const index = y * width + x
      if (removed[index]) continue
      if (
        removed[index - 1] ||
        removed[index + 1] ||
        removed[index - width] ||
        removed[index + width]
      ) {
        data[index * 4 + 3] = Math.min(data[index * 4 + 3], 150)
      }
    }
  }
  ctx.putImageData(pixels, 0, 0)

  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1
  const rgba = ctx.getImageData(0, 0, width, height).data
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (rgba[(y * width + x) * 4 + 3] > 24) {
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
  }
  if (maxX < 0 || maxY < 0) return { canvas: image, cutout: false }
  const cropWidth = maxX - minX + 1
  const cropHeight = maxY - minY + 1
  if (cropWidth < width * 0.2 || cropHeight < height * 0.2) {
    return { canvas: image, cutout: false }
  }
  const cropped = document.createElement('canvas')
  cropped.width = cropWidth
  cropped.height = cropHeight
  cropped
    .getContext('2d')
    .drawImage(canvas, minX, minY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight)
  return { canvas: cropped, cutout: true }
}

// 根据实际选中的品类计算相对位置；未选品类不参与，也不占位。
// 结构：上装居中偏左，外套在其右侧轻微叠放，下装在下，鞋在最下，包在右侧，配饰补左侧空白。
function layoutFor(keys) {
  const has = (key) => keys.includes(key)
  const base = (key) => BASE[key] || BASE.accessory
  const positions = {}
  const set = (key, x, y) => {
    positions[key] = { ...base(key), x, y }
  }

  const mainKey = ['top', 'dress', 'outer', 'bottom', 'shoes'].find(has)
  if (!mainKey) return positions

  if (mainKey === 'bottom') {
    set('bottom', 0, -110)
  } else if (mainKey === 'shoes') {
    set('shoes', 0, -40)
  } else {
    set(mainKey, -60, -160)
  }

  if (has('top') && has('outer')) {
    set('outer', 210, -150)
  }

  const lowerRef = positions.bottom || positions[mainKey]
  if (has('bottom') && !positions.bottom) {
    set('bottom', lowerRef.x + 40, lowerRef.y + lowerRef.h / 2 + base('bottom').h / 2 - 100)
  }
  const shoesRef = positions.bottom || positions[mainKey]
  if (has('shoes') && !positions.shoes) {
    set('shoes', shoesRef.x + 80, shoesRef.y + shoesRef.h / 2 + base('shoes').h / 2 - 40)
  }

  if (has('bag')) {
    const ref = positions.outer || positions.top || positions.dress || positions[mainKey]
    set('bag', ref.x + ref.w / 2 + base('bag').w / 2 + 26, ref.y + 84)
  }
  if (has('accessory')) {
    const ref = positions.bottom || positions.top || positions.dress || positions.outer || positions[mainKey]
    set('accessory', ref.x - ref.w / 2 - base('accessory').w / 2 - 26, ref.y + 26)
  }
  keys.forEach((key, index) => {
    if (!positions[key]) set(key, -200 + index * 110, -180 + index * 70)
  })
  return positions
}

function fitInside(sourceWidth, sourceHeight, boxWidth, boxHeight) {
  const scale = Math.min(boxWidth / sourceWidth, boxHeight / sourceHeight)
  return { width: sourceWidth * scale, height: sourceHeight * scale }
}

export function flatLaySignature(pieces = [], images = {}, extra = '') {
  const itemKeys = pieces.map((piece) => {
    const item = piece?.item
    if (!item) return `${piece?.key || '-'}:none`
    return [piece.key, item.id, item.imageId || '', item.image || '', item.noImage ? 1 : 0].join(':')
  })
  const active = itemKeys.filter((key) => !key.endsWith(':none'))
  const uploaded = pieces
    .map((piece) => piece?.item?.imageId)
    .filter((id) => id && typeof images?.[id] === 'string')
    .join(',')
  return `${LAYOUT_VERSION}|${active.join('|')}|${uploaded}|${extra}`
}

export async function renderFlatLay(pieces = [], images = {}, options = {}) {
  const activePieces = pieces.filter((piece) => piece?.item)
  const signature = flatLaySignature(activePieces, images, options.title || '')
  if (cache.has(signature)) return cache.get(signature)

  const canvas = document.createElement('canvas')
  canvas.width = FLATLAY_WIDTH
  canvas.height = FLATLAY_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('当前浏览器不支持图片合成。')
  ctx.fillStyle = '#FBF8F2'
  ctx.fillRect(0, 0, FLATLAY_WIDTH, FLATLAY_HEIGHT)

  const positions = layoutFor(activePieces.map((piece) => piece.key))
  const margin = 64
  const bounds = activePieces.map((piece) => {
    const box = positions[piece.key]
    return {
      minX: box.x - box.w / 2 - 18,
      maxX: box.x + box.w / 2 + 18,
      minY: box.y - box.h / 2 - 18,
      maxY: box.y + box.h / 2 + 18,
    }
  })
  const minX = Math.min(...bounds.map((box) => box.minX))
  const maxX = Math.max(...bounds.map((box) => box.maxX))
  const minY = Math.min(...bounds.map((box) => box.minY))
  const maxY = Math.max(...bounds.map((box) => box.maxY))
  const compositionWidth = Math.max(1, maxX - minX)
  const compositionHeight = Math.max(1, maxY - minY)
  const scale = Math.min(
    (FLATLAY_WIDTH - margin * 2) / compositionWidth,
    (FLATLAY_HEIGHT - margin * 2) / compositionHeight,
    1.16,
  )
  const centerX = FLATLAY_WIDTH / 2 - ((minX + maxX) / 2) * scale
  const centerY = FLATLAY_HEIGHT / 2 - ((minY + maxY) / 2) * scale

  let cutouts = 0
  let missing = 0
  const ordered = [...activePieces].sort((a, b) => (BASE[a.key]?.z || 0) - (BASE[b.key]?.z || 0))

  for (const piece of ordered) {
    const box = positions[piece.key]
    if (!box) continue
    const src = resolveDisplayImage(piece.item, images)
    const isPlaceholder = src === PLACEHOLDER_IMAGE
    if (isPlaceholder) missing += 1
    let source
    try {
      const image = await loadImage(src)
      if (isPlaceholder) {
        source = image
      } else {
        const result = cutoutNearUniformBackground(image)
        if (result.cutout) cutouts += 1
        source = result.canvas
      }
    } catch {
      continue
    }
    const width = source.naturalWidth || source.width
    const height = source.naturalHeight || source.height
    const size = fitInside(width, height, box.w * scale, box.h * scale)
    ctx.save()
    ctx.translate(centerX + box.x * scale, centerY + box.y * scale)
    ctx.rotate((box.rotate * Math.PI) / 180)
    ctx.shadowColor = 'rgba(72, 62, 52, 0.13)'
    ctx.shadowBlur = 14
    ctx.shadowOffsetY = 6
    ctx.drawImage(source, -size.width / 2, -size.height / 2, size.width, size.height)
    ctx.restore()
  }

  const result = { src: canvas.toDataURL('image/jpeg', 0.9), cutouts, missing }
  if (cache.size >= CACHE_LIMIT) cache.delete(cache.keys().next().value)
  cache.set(signature, result)
  return result
}
