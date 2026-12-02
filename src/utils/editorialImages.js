// 图片展示统一入口
// 优先级：用户上传图（IndexedDB）> 用户导入图 > 已审核的真实商品图 > 原创生成图 > 品类矢量示意图。
// 不再使用 Unsplash / Pexels，不再按品类随机兜底，不允许图片错配。

import { IMAGE_SOURCE, PLACEHOLDER_IMAGE, REFERENCE_ASSETS } from '../data/assetCatalog.js'
import { WEB_PRODUCTS } from '../data/webProductCatalog.js'
import { originalPath } from './originalImages.js'
import { garmentSketchDataUrl } from './garmentSketch.js'

export { PLACEHOLDER_IMAGE }

const REFERENCE_PATHS = new Set(Object.values(REFERENCE_ASSETS).map((asset) => asset.path))
const WEB_PRODUCT_PATHS = new Set(WEB_PRODUCTS.map((asset) => asset.path))

export function isReferenceImage(src) {
  return REFERENCE_PATHS.has(src) || WEB_PRODUCT_PATHS.has(src)
}

// 优先级：用户上传图（IndexedDB）> 用户导入图 > 已审核的真实商品图 >
//         原创生成图 > 品类矢量示意图。
// noImage 只在用户主动删除图片时才成立；演示示例与模拟商品用真实商品图兜底，
// 绝不用随机图，绝不把示意图冒充真实照片。
export function imageFor(item) {
  if (!item) return garmentSketchDataUrl(item)
  if (item.imageId) return '' // 由 resolveDisplayImage 从 IndexedDB 取
  if (typeof item.image === 'string' && item.image) return item.image
  if (item.assetKey && REFERENCE_ASSETS[item.assetKey]) return REFERENCE_ASSETS[item.assetKey].path
  if (item.assetKey && WEB_PRODUCT_PATHS.has(item.assetKey)) return item.assetKey
  // 原创生成图：仅当状态为 generated/reviewed 时才返回路径，未生成则继续走真实图/示意图。
  if (item.originalId) {
    const path = originalPath(item.originalId)
    if (path) return path
  }
  // 用户主动删除了图片：尊重选择，只给示意图，不自动补真实商品图。
  if (item.noImage && (item.origin === 'user' || item.origin === 'product')) return garmentSketchDataUrl(item)
  // 明确标记为示意图的商品（无对应真实单品图的细类），不用动态匹配冒充真实图。
  if (item.isSketchOnly) return garmentSketchDataUrl(item)
  // 不再对示例/商品数据做动态哈希匹配：那会把错误的真实图配给名称不符的衣物。
  // 所有示例数据都已通过 verifiedBindings 显式绑定并写入 item.image；
  // 走到这里说明是用户新增但未上传图片的数据，给明确的品类示意图，不用真实图冒充。
  return garmentSketchDataUrl(item)
}

export function resolveDisplayImage(item, images = {}) {
  if (!item) return PLACEHOLDER_IMAGE
  if (item.imageId && images?.[item.imageId]) return images[item.imageId]
  const base = imageFor(item)
  return base || garmentSketchDataUrl(item)
}

export function isSketch(item, images = {}) {
  if (!item) return false
  if (item.imageId && images?.[item.imageId]) return false
  const src = imageFor(item)
  return typeof src === 'string' && src.startsWith('data:image/svg+xml')
}

// 首页氛围图只用已审核的真实商品单品图，不再使用含人物/场景的通用摄影。
// 主图取自新接入的 100 张 ZARA 真实商品图，备选保留用户参考截图裁切图。
const editorialPath = (key, fallbackKey) => {
  const product = WEB_PRODUCTS.find((asset) => asset.key === key)
  return product ? product.path : REFERENCE_ASSETS[fallbackKey].path
}

export const EDITORIAL_IMAGES = {
  hero: editorialPath('outer-36-02661132207-e1', 'ff-bomber'),
  rack: editorialPath('bag-67-16023910800-e1', 'ff-tote'),
  rackLight: editorialPath('top-03-08030399800-e1', 'uq-shirt-check'),
  denim: editorialPath('bottom-18-05216259700-e1', 'ss-sneaker'),
  flatlay: editorialPath('top-00-04174666490-e1', 'uq-tee-stripe'),
  scarf: REFERENCE_ASSETS['ss-scarf'].path,
  necklace: REFERENCE_ASSETS['ss-bracelet'].path,
  dress: editorialPath('dress-41-07484158064-e1', 'uq-dress-floral'),
  white: editorialPath('top-09-00858772628-e1', 'ff-tee-black'),
}

// 供素材管理页展示：所有已审核的真实商品图来源清单（100 张新图 + 16 张参考裁切图）。
export function approvedAssetList() {
  const web = WEB_PRODUCTS.map((asset) => ({
    key: asset.key,
    path: asset.path,
    name: asset.name,
    category: asset.category,
    subCategory: asset.subCategory,
    color: asset.color,
    license: asset.license,
    review: 'approved',
    source: 'zara-cn-product',
  }))
  const reference = Object.entries(REFERENCE_ASSETS).map(([key, asset]) => ({
    key,
    ...asset,
    source: IMAGE_SOURCE.REFERENCE_CROP,
  }))
  return [...web, ...reference]
}
