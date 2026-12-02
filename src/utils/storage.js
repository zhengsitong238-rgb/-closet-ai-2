import { createModel, createWardrobe, WARDROBE_VERSION } from '../data/seed.js'

export const STORAGE_KEY = 'closet-ai-v1'
export const DEMO_IDS = new Set(createWardrobe().map((item) => item.id))
export const QUOTA_MSG = '本地文字数据保存失败，请检查浏览器存储设置。'

function normalizeItem(item) {
  if (!item || !item.id || !item.name) return null
  const rawImage = typeof item.image === 'string' ? item.image : ''
  return {
    id: String(item.id),
    name: String(item.name),
    // 以 data: 开头的旧图片不写进 localStorage，留给 IndexedDB 迁移。
    image: rawImage.startsWith('data:') ? '' : rawImage,
    imageId: typeof item.imageId === 'string' ? item.imageId : '',
    noImage: Boolean(item.noImage),
    category: item.category || '其他',
    subCategory: item.subCategory || '其他',
    color: item.color || '米',
    style: Array.isArray(item.style) ? item.style.map(String) : item.style ? [String(item.style)] : [],
    occasions: Array.isArray(item.occasions)
      ? item.occasions.map(String)
      : item.occasions ? [String(item.occasions)] : [],
    season: item.season || '四季',
    size: item.size || '',
    wearCount: Number.isFinite(Number(item.wearCount)) ? Number(item.wearCount) : 0,
    lastWorn: item.lastWorn || null,
    createdAt: item.createdAt || new Date().toISOString(),
    price: Number.isFinite(Number(item.price)) ? Number(item.price) : null,
    origin: item.origin || 'manual',
    imageSource: item.imageSource || (item.imageId ? 'user' : 'demo'),
    sourceLabel: item.sourceLabel || (item.imageId ? '我的照片' : '演示摄影'),
    inspirationUrl: typeof item.inspirationUrl === 'string' ? item.inspirationUrl : '',
    productId: typeof item.productId === 'string' ? item.productId : '',
    // 图片来源字段：阶段0审查发现版本迁移时会丢失，这里补齐。
    assetKey: typeof item.assetKey === 'string' ? item.assetKey : '',
    originalId: typeof item.originalId === 'string' ? item.originalId : '',
    reviewStatus: typeof item.reviewStatus === 'string' ? item.reviewStatus : '',
    note: typeof item.note === 'string' ? item.note : '',
    userEdited: Boolean(item.userEdited),
  }
}

function migrateWardrobe(parsedWardrobe) {
  const fresh = createWardrobe()
  const freshById = new Map(fresh.map((item) => [item.id, item]))
  const userItems = []
  const demoItems = []

  parsedWardrobe.forEach((item) => {
    const id = String(item?.id || '')
    const normalized = normalizeItem(item)
    if (!normalized) return
    // 保护用户数据：凡是被用户编辑过、上传过照片、或从商品加入的衣物，一律保留原样。
    const touchedByUser =
      item.origin === 'user' ||
      item.origin === 'product' ||
      Boolean(item.imageId) ||
      Boolean(item.userEdited)
    if (freshById.has(id) && !touchedByUser) {
      // 未被用户改过的旧示例：用最新示例数据替换（图片/名称已逐条核验）。
      demoItems.push({
        ...freshById.get(id),
        wearCount: normalized.wearCount,
        lastWorn: normalized.lastWorn,
      })
    } else if (
      !freshById.has(id) &&
      (item.origin === 'demo' || item.origin === 'manual') &&
      !item.imageId
    ) {
      // 已从示例库删除的旧条目，且不是用户上传/改名的数据：丢弃，避免残留错配图片。
      return
    } else {
      userItems.push(normalized)
    }
  })

  // 补齐当前版本新增的示例衣物；已存在（含被用户改过）的 ID 不再重复添加。
  const keptIds = new Set([...demoItems, ...userItems].map((item) => item.id))
  const addedDemo = fresh.filter((item) => !keptIds.has(item.id))
  return [...demoItems, ...addedDemo, ...userItems]
}

export function normalizeModel(parsed) {
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.wardrobe)) return null
  const profile = parsed.profile || {}
  const needsImageFix = parsed.version !== WARDROBE_VERSION
  return {
    version: WARDROBE_VERSION,
    profile: {
      nickname: profile.nickname ? String(profile.nickname) : '',
      height: profile.height != null ? String(profile.height) : '',
      weight: profile.weight != null ? String(profile.weight) : '',
      city: profile.city ? String(profile.city) : '',
      styles: Array.isArray(profile.styles) ? profile.styles.map(String) : [],
      size: profile.size ? String(profile.size) : '',
      avatarId: typeof profile.avatarId === 'string' ? profile.avatarId : '',
      createdAt: profile.createdAt ? String(profile.createdAt) : '',
    },
    wardrobe: needsImageFix
      ? migrateWardrobe(parsed.wardrobe)
      : parsed.wardrobe.map(normalizeItem).filter(Boolean),
    outfits: Array.isArray(parsed.outfits) ? parsed.outfits : [],
    activeBatchId: parsed.activeBatchId || '',
    favoriteProductIds: Array.isArray(parsed.favoriteProductIds) ? parsed.favoriteProductIds : [],
    exchangePosts: Array.isArray(parsed.exchangePosts) ? parsed.exchangePosts : [],
    redeemedIds: Array.isArray(parsed.redeemedIds) ? parsed.redeemedIds : [],
    points: Number.isFinite(Number(parsed.points)) ? Number(parsed.points) : 30,
    importedImageIds: Array.isArray(parsed.importedImageIds) ? parsed.importedImageIds : [],
  }
}

export function loadPack() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const model = createModel()
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(model))
        return { model, error: '' }
      } catch {
        return { model, error: QUOTA_MSG }
      }
    }
    const model = normalizeModel(JSON.parse(raw))
    if (!model) {
      return {
        model: createModel(),
        error: '本地数据不完整，已先显示演示衣橱。下一次修改会写入新的数据。',
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(model))
    } catch {
      return { model, error: QUOTA_MSG }
    }
    return { model, error: '' }
  } catch {
    return {
      model: createModel(),
      error: '读不到这台浏览器里的旧数据，已先显示演示衣橱。',
    }
  }
}

export function persistModel(model) {
  const safeModel = {
    ...model,
    wardrobe: model.wardrobe.map((item) => ({
      ...item,
      image: typeof item.image === 'string' && item.image.startsWith('data:') ? '' : item.image,
    })),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(safeModel))
  return safeModel
}
