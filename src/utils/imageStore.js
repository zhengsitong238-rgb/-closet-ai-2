// 用户上传图片的本地仓库。
// 图片体积远大于文字数据，使用 IndexedDB 保存压缩后的 data URL，
// 衣橱的文字信息仍留在 localStorage，避免把整张图片塞进 localStorage 导致容量溢出。

const DB_NAME = 'closet-ai-images'
const STORE_NAME = 'images'
const DB_VERSION = 1

let dbPromise = null

function supported() {
  return typeof indexedDB !== 'undefined'
}

function openDatabase() {
  if (!supported()) return Promise.resolve(null)
  if (dbPromise) return dbPromise

  dbPromise = new Promise((resolve) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => resolve(null)
    request.onblocked = () => resolve(null)
  })
  return dbPromise
}

function withStore(mode, action) {
  return openDatabase().then((db) => {
    if (!db) return mode === 'read' ? null : false
    return new Promise((resolve) => {
      let transaction
      try {
        transaction = db.transaction(STORE_NAME, mode)
      } catch {
        resolve(mode === 'read' ? null : false)
        return
      }
      const store = transaction.objectStore(STORE_NAME)
      let result = mode === 'read' ? null : true
      const request = action(store)
      if (request) {
        request.onsuccess = () => {
          result = request.result === undefined ? result : request.result
        }
      }
      transaction.oncomplete = () => resolve(result)
      transaction.onerror = () => resolve(mode === 'read' ? null : false)
      transaction.onabort = () => resolve(mode === 'read' ? null : false)
    })
  })
}

export function saveImage(id, dataUrl) {
  if (!id || typeof dataUrl !== 'string') return Promise.resolve(false)
  return withStore('write', (store) => store.put(dataUrl, id)).then(Boolean)
}

export function readImage(id) {
  if (!id) return Promise.resolve('')
  return withStore('read', (store) => store.get(id)).then((value) =>
    typeof value === 'string' ? value : '',
  )
}

export function readAllImages() {
  return new Promise((resolve) => {
    const map = {}
    if (!supported()) {
      resolve(map)
      return
    }
    openDatabase().then((db) => {
      if (!db) {
        resolve(map)
        return
      }
      try {
        const transaction = db.transaction(STORE_NAME, 'readonly')
        const store = transaction.objectStore(STORE_NAME)
        const cursorRequest = store.openCursor()
        cursorRequest.onsuccess = () => {
          const cursor = cursorRequest.result
          if (cursor) {
            if (typeof cursor.value === 'string') map[cursor.key] = cursor.value
            cursor.continue()
          }
        }
        transaction.oncomplete = () => resolve(map)
        transaction.onerror = () => resolve(map)
        transaction.onabort = () => resolve(map)
      } catch {
        resolve(map)
      }
    })
  })
}

export function removeImage(id) {
  if (!id) return Promise.resolve(false)
  return withStore('write', (store) => store.delete(id)).then(Boolean)
}

export function removeImages(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return Promise.resolve(true)
  return withStore('write', (store) => {
    ids.forEach((id) => store.delete(id))
    return null
  }).then(Boolean)
}

export function imagesAvailable() {
  if (supported()) return Promise.resolve(true)
  return Promise.resolve(false)
}

export function resolveImage(item, imageMap = {}) {
  if (!item) return ''
  if (item.imageId && imageMap[item.imageId]) return imageMap[item.imageId]
  if (typeof item.image === 'string' && item.image) return item.image
  return ''
}
