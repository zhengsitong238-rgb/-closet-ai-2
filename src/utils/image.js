// 把用户选择的本地图片压缩成较小的 JPEG data URL。
// 原图不进入 localStorage：压缩结果交给 imageStore.js 存入 IndexedDB。
export function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('请选择图片文件（JPG / PNG / WebP 等）。'))
      return
    }
    if (file.size > 12 * 1024 * 1024) {
      reject(new Error('图片超过 12MB，请换一张小一些的。'))
      return
    }

    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      try {
        const maxSide = 900
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(url)
          reject(new Error('这张图片暂时无法处理，请换一张试试。'))
          return
        }
        // 透明背景统一铺成暖白，避免压缩后变成黑块。
        ctx.fillStyle = '#f8f5ef'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        URL.revokeObjectURL(url)

        let quality = 0.72
        let data = canvas.toDataURL('image/jpeg', quality)
        while (data.length > 260000 && quality > 0.38) {
          quality -= 0.1
          data = canvas.toDataURL('image/jpeg', quality)
        }
        if (data.length > 360000) {
          reject(new Error('这张图片压缩后仍然过大，请换一张更简单的图片。'))
          return
        }
        resolve(data)
      } catch {
        URL.revokeObjectURL(url)
        reject(new Error('图片处理失败，请重新选择。'))
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('图片读取失败，请确认文件没有损坏。'))
    }
    img.src = url
  })
}
