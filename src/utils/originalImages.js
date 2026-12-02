// 原创图片资源解析入口。
// 只有状态为 generated/reviewed 的款式才会返回图片路径；
// 仍为 planned 的款式一律不返回路径，交由上层用矢量示意图兜底。
// 这样在图片真正生成并落盘之前，页面不会出现空图或错配图。

import { IMAGE_STATUS, ORIGINAL_BY_ID, ORIGINAL_IMAGES } from '../data/originalImageLibrary.js'

export function isOriginalReady(id) {
  const entry = ORIGINAL_BY_ID[id]
  return Boolean(entry && (entry.status === IMAGE_STATUS.GENERATED || entry.status === IMAGE_STATUS.REVIEWED))
}

export function originalPath(id) {
  return isOriginalReady(id) ? ORIGINAL_BY_ID[id].path : ''
}

export function originalPathForName(category, subCategory, color) {
  const match = ORIGINAL_IMAGES.find(
    (image) =>
      image.category === category &&
      image.subCategory === subCategory &&
      (!color || image.color === color) &&
      isOriginalReady(image.id),
  )
  return match ? match.path : ''
}

export function pendingOriginals() {
  return ORIGINAL_IMAGES.filter((image) => image.status === IMAGE_STATUS.PLANNED)
}
