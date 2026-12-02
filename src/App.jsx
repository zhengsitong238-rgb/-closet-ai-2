import { useCallback, useEffect, useState } from 'react'
import Layout from './components/Layout.jsx'
import OpeningAnimation from './components/OpeningAnimation.jsx'
import ProfileForm from './components/ProfileForm.jsx'
import ProfileGate from './components/ProfileGate.jsx'
import HomePage from './pages/HomePage.jsx'
import WardrobePage from './pages/WardrobePage.jsx'
import OutfitPage from './pages/OutfitPage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import ExchangePage from './pages/ExchangePage.jsx'
import { parseHash } from './utils/route.js'
import { loadPack, persistModel, QUOTA_MSG } from './utils/storage.js'
import { uid } from './utils/format.js'
import { compressImage } from './utils/image.js'
import { readAllImages, saveImage, removeImages } from './utils/imageStore.js'
import './App.css'
import './styles/editorial.css'

export default function App() {
  const [pack, setPack] = useState(() => loadPack())
  const [images, setImages] = useState({})
  const [ready, setReady] = useState(false)
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  const [toast, setToast] = useState({ text: pack.error || '', kind: pack.error ? 'error' : 'info', key: 0 })
  const [showProfile, setShowProfile] = useState(false)
  // 流程状态：开场动画 → 个人档案入口 → 主站。
  // 开场动画仅在本次会话首次播放（由 OpeningAnimation 内部 sessionStorage 控制）；
  // 档案入口在开场后始终进入判断（首次创建 / 已有档案确认）。
  const [stage, setStage] = useState('intro')
  const finishIntro = useCallback(() => setStage('gate'), [])
  const enterSite = useCallback(() => setStage('app'), [])

  useEffect(() => {
    let mounted = true
    readAllImages()
      .then((map) => {
        if (mounted) setImages(map)
      })
      .finally(() => {
        if (mounted) setReady(true)
      })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!toast.text) return undefined
    const timer = window.setTimeout(() => setToast((current) => ({ ...current, text: '' })), 3600)
    return () => window.clearTimeout(timer)
  }, [toast.key, toast.text])

  const model = pack.model

  function notify(text, kind = 'info') {
    setToast({ text, kind, key: Date.now() + Math.random() })
  }

  function commit(nextModel, message, kind = 'success') {
    try {
      const safeModel = persistModel(nextModel)
      setPack({ model: safeModel, error: '' })
      if (message) notify(message, kind)
      return true
    } catch {
      notify(QUOTA_MSG, 'error')
      return false
    }
  }

  // ImagePicker 已经完成压缩，这里收到的是 data URL 字符串，直接存入 IndexedDB。
  // 绝不把整张图片写进 localStorage，只保存 imageId 引用。
  async function storePhoto(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return { image: '', imageId: '' }
    const imageId = uid('img')
    const saved = await saveImage(imageId, dataUrl)
    if (!saved) throw new Error('图片没能保存到本机，请检查浏览器存储权限。')
    setImages((current) => ({ ...current, [imageId]: dataUrl }))
    return { image: '', imageId }
  }

  function forgetImage(imageId) {
    if (!imageId) return
    removeImages([imageId])
    setImages((current) => {
      if (!current[imageId]) return current
      const next = { ...current }
      delete next[imageId]
      return next
    })
  }

  async function handleBatchImport(rows) {
    const importedIds = [...(model.importedImageIds || [])]
    const newItems = []
    for (const row of rows) {
      try {
        const dataUrl = await compressImage(row.file)
        const imageId = uid('img')
        const saved = await saveImage(imageId, dataUrl)
        if (!saved) throw new Error('图片保存到本机失败')
        setImages((current) => ({ ...current, [imageId]: dataUrl }))
        importedIds.push(imageId)
        newItems.push({
          id: uid('w'),
          name: row.name || '导入单品',
          category: row.category,
          subCategory: row.subCategory,
          color: row.color,
          style: [],
          season: '四季',
          occasions: [],
          size: '',
          image: '',
          imageId,
          noImage: false,
          wearCount: 0,
          lastWorn: null,
          createdAt: new Date().toISOString(),
          price: null,
          origin: 'user',
          imageSource: 'user-import',
          sourceLabel: '我导入的素材 · 待审核',
          inspirationUrl: '',
          assetKey: '',
          reviewStatus: 'pending',
          productId: '',
        })
      } catch (error) {
        notify(`「${row.name}」导入失败：${error.message}`, 'error')
      }
    }
    if (newItems.length) {
      commit(
        { ...model, wardrobe: [...newItems, ...model.wardrobe], importedImageIds: importedIds },
        `已导入 ${newItems.length} 件图片，来源标记为「我导入的素材」`,
      )
    }
  }

  async function handleAddItem(form, file) {
    try {
      const photo = await storePhoto(file)
      const item = {
        id: uid('w'),
        ...form,
        ...photo,
        noImage: !photo.imageId,
        wearCount: 0,
        lastWorn: null,
        createdAt: new Date().toISOString(),
        origin: 'user',
        imageSource: photo.imageId ? 'user' : 'none',
        sourceLabel: photo.imageId ? '我的照片' : '暂无图片',
        occasions: Array.isArray(form.occasions) ? form.occasions : [],
        note: typeof form.note === 'string' ? form.note : '',
        price: Number.isFinite(Number(form.price)) && form.price !== null && form.price !== '' ? Number(form.price) : null,
        productId: '',
      }
      commit({ ...model, wardrobe: [item, ...model.wardrobe] }, `「${item.name}」已加入衣橱`)
    } catch (error) {
      notify(error.message || '图片处理失败。', 'error')
    }
  }

  async function handleUpdateItem(id, form, file, removePhoto) {
    const old = model.wardrobe.find((item) => item.id === id)
    if (!old) return
    try {
      let photo = { image: old.image, imageId: old.imageId, noImage: Boolean(old.noImage) }
      if (file) {
        photo = { ...(await storePhoto(file)), noImage: false }
        forgetImage(old.imageId)
      } else if (removePhoto) {
        photo = { image: '', imageId: '', noImage: true }
        forgetImage(old.imageId)
      }
      const wardrobe = model.wardrobe.map((item) =>
        item.id === id ? { ...item, ...form, ...photo, userEdited: true } : item,
      )
      commit({ ...model, wardrobe }, `「${form.name}」已更新`)
    } catch (error) {
      notify(error.message || '图片处理失败。', 'error')
    }
  }

  function handleDeleteItem(id) {
    const item = model.wardrobe.find((entry) => entry.id === id)
    if (!item) return
    forgetImage(item.imageId)
    const wardrobe = model.wardrobe.filter((entry) => entry.id !== id)
    const outfits = model.outfits
      .map((outfit) => ({
        ...outfit,
        pieces: outfit.pieces?.map((piece) =>
          piece.item?.id === id ? { ...piece, item: null } : piece,
        ),
        items: outfit.items?.filter((entry) => entry.id !== id),
      }))
      .filter((outfit) => outfit.items?.length)
    commit({ ...model, wardrobe, outfits }, `「${item.name}」已从衣橱删除`)
  }

  function handleAddProduct(product) {
    if (model.wardrobe.some((item) => item.productId === product.id)) {
      notify('这件演示商品已经在你的衣橱里了。')
      return
    }
    const item = {
      id: uid('w'),
      name: product.name,
      image: product.image,
      imageId: '',
      noImage: false,
      category: product.category,
      subCategory: product.subCategory,
      color: product.color,
      style: product.style ? [product.style] : [],
      season: '四季',
      size: product.size || '',
      price: Number(product.price) || null,
      wearCount: 0,
      lastWorn: null,
      createdAt: new Date().toISOString(),
      origin: 'product',
      imageSource: 'product-demo',
      sourceLabel: product.source || '模拟商品',
      inspirationUrl: product.productUrl || '',
      productId: product.id,
    }
    commit({ ...model, wardrobe: [item, ...model.wardrobe] }, `「${product.name}」已加入衣橱，可继续编辑`)
  }

  function toggleFavorite(productId) {
    const ids = model.favoriteProductIds
    const isFavorite = ids.includes(productId)
    const next = isFavorite ? ids.filter((id) => id !== productId) : [...ids, productId]
    commit({ ...model, favoriteProductIds: next }, isFavorite ? '已从心愿单移除' : '已加入心愿单')
  }

  function saveOutfit(plan) {
    if (model.outfits.some((outfit) => outfit.id === plan.id)) return
    commit(
      { ...model, outfits: [plan, ...model.outfits] },
      '这套搭配已收藏，可在页面下方找到',
    )
  }

  function deleteOutfit(id) {
    commit({ ...model, outfits: model.outfits.filter((outfit) => outfit.id !== id) }, '已取消收藏')
  }

  function updateOutfit(plan) {
    commit(
      { ...model, outfits: model.outfits.map((outfit) => (outfit.id === plan.id ? plan : outfit)) },
      '已收藏搭配更新',
    )
  }

  function confirmOutfit(plan) {
    const ids = new Set((plan.items || []).map((item) => item.id))
    if (!ids.size) {
      notify('这套搭配还没有可选单品。', 'error')
      return
    }
    const now = new Date().toISOString()
    const wardrobe = model.wardrobe.map((item) =>
      ids.has(item.id)
        ? { ...item, wearCount: (Number(item.wearCount) || 0) + 1, lastWorn: now }
        : item,
    )
    commit({ ...model, wardrobe }, '已记录今天穿着，衣橱数据已更新')
  }

  function handleUpdateProfile(profile) {
    commit({ ...model, profile }, '个人档案已保存')
  }

  // 档案头像：直接存 IndexedDB，返回 imageId 引用（不写进 localStorage）。
  async function handleAvatar(dataUrl) {
    const imageId = uid('img')
    const saved = await saveImage(imageId, dataUrl)
    if (!saved) throw new Error('头像保存失败')
    setImages((current) => ({ ...current, [imageId]: dataUrl }))
    return imageId
  }

  function handleExchange(listing) {
    notify(`「${listing.name}」为概念展示，暂不支持真实交换。`)
  }

  // 发布闲置：图片存 IndexedDB，只把 imageId 引用写进 localStorage，不进衣橱数据。
  async function handleAddListing(form, photo) {
    try {
      const stored = await storePhoto(photo)
      const listing = {
        id: uid('ex'),
        ...form,
        ...stored,
        noImage: !stored.imageId,
        points: 15,
        owner: '我',
        isMine: true,
        createdAt: new Date().toISOString(),
      }
      commit({ ...model, exchangePosts: [listing, ...(model.exchangePosts || [])] }, `「${listing.name}」已发布（演示）`)
    } catch (error) {
      notify(error.message || '发布失败，请重试。', 'error')
    }
  }

  function handleDeleteListing(listing) {
    if (!listing || !listing.isMine) return
    forgetImage(listing.imageId)
    const next = (model.exchangePosts || []).filter((item) => item.id !== listing.id)
    commit({ ...model, exchangePosts: next }, `已撤回「${listing.name}」`)
  }

  const pages = {
    home: (
      <HomePage model={model} images={images} onUpdateProfile={handleUpdateProfile} notify={notify} />
    ),
    wardrobe: (
      <WardrobePage
        model={model}
        images={images}
        onAddItem={handleAddItem}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
        onBatchImport={handleBatchImport}
        notify={notify}
      />
    ),
    outfit: (
      <OutfitPage
        model={model}
        images={images}
        onSaveOutfit={saveOutfit}
        onDeleteOutfit={deleteOutfit}
        onUpdateOutfit={updateOutfit}
        onConfirmOutfit={confirmOutfit}
        notify={notify}
      />
    ),
    shop: (
      <ShopPage
        model={model}
        images={images}
        onToggleFavorite={toggleFavorite}
        onAddToWardrobe={handleAddProduct}
      />
    ),
    exchange: (
      <ExchangePage
        model={model}
        images={images}
        onExchange={handleExchange}
        onAddListing={handleAddListing}
        onDeleteListing={handleDeleteListing}
        notify={notify}
      />
    ),
  }
  const currentPage = pages[route.page] || pages.home

  // 开场动画：全屏覆盖，独立于主站渲染，确保一定可见。
  if (stage === 'intro') {
    return <OpeningAnimation onDone={finishIntro} />
  }

  // 个人档案入口：开场之后的独立全屏品牌欢迎页。
  if (stage === 'gate') {
    return (
      <ProfileGate
        profile={model.profile}
        images={images}
        onSave={handleUpdateProfile}
        onChangeAvatar={handleAvatar}
        onEnter={enterSite}
        notify={notify}
      />
    )
  }

  return (
    <Layout page={route.page} points={model.points} onOpenProfile={() => setShowProfile(true)}>
      {!ready && <div className="app-loading">正在读取本地衣橱…</div>}
      {currentPage}
      {toast.text && (
        <div className={`toast ${toast.kind}`} role="status" key={toast.key}>
          {toast.text}
        </div>
      )}
      {showProfile && (
        <ProfileForm
          open
          profile={model.profile}
          onClose={() => setShowProfile(false)}
          onSubmit={(profile) => {
            handleUpdateProfile(profile)
            setShowProfile(false)
          }}
          notify={notify}
        />
      )}
    </Layout>
  )
}
