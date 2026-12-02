// 图片素材统一注册中心
// 目标：所有图片来源、授权状态、审核状态集中管理，不再散落在页面里写死。
// 来源说明：
//   reference-crop = 从用户本人提供的电商参考截图中裁切出的真实商品单品图，仅供课堂原型演示。
//   user-upload    = 用户在衣橱里自己上传的照片（存 IndexedDB）。
//   user-import    = 用户通过批量导入功能放入的图片（存 IndexedDB）。
//   sketch         = 系统按品类绘制的矢量示意图，明确标注"示意"，不冒充真实照片。
// 说明：本项目已停止使用 Unsplash / Pexels 等通用图库作为衣物图片来源。

export const IMAGE_SOURCE = {
  USER_UPLOAD: 'user-upload',
  USER_IMPORT: 'user-import',
  REFERENCE_CROP: 'reference-crop',
  SKETCH: 'sketch',
  MISSING: 'missing',
}

export const REVIEW_STATUS = {
  APPROVED: 'approved', // 已审核，可用于演示
  PENDING: 'pending', // 待审核，仅内部参考
  MISSING: 'missing', // 图片缺失，需要补充
  REJECTED: 'rejected', // 图片不合格，需要替换
}

const ref = (path, meta) => ({
  path,
  source: IMAGE_SOURCE.REFERENCE_CROP,
  review: REVIEW_STATUS.APPROVED,
  license: '用户提供的参考截图裁切 · 仅课堂原型演示',
  ...meta,
})

// 16 张真实商品单品图：全部来自用户上传的 FARFETCH / 优衣库 / SSENSE 参考截图。
// 已去除网页界面、文字、价格、人物；每张只含一件单品。
export const REFERENCE_ASSETS = {
  'ff-bomber': ref('/images/ff-bomber.jpg', {
    name: '军绿色飞行夹克',
    category: '外套',
    subCategory: '夹克',
    color: '橄榄',
  }),
  'ff-tote': ref('/images/ff-tote.jpg', {
    name: '印花托特包',
    category: '包',
    subCategory: '托特包',
    color: '棕',
  }),
  'ff-tee-black': ref('/images/ff-tee-black.jpg', {
    name: '黑色印花T恤',
    category: '上装',
    subCategory: 'T恤',
    color: '黑',
  }),
  'ff-boots': ref('/images/ff-boots.jpg', {
    name: '黑色短靴',
    category: '鞋',
    subCategory: '短靴',
    color: '黑',
  }),
  'uq-sunhoodie': ref('/images/uq-sunhoodie.jpg', {
    name: '浅蓝连帽防晒衣',
    category: '外套',
    subCategory: '休闲外套',
    color: '蓝',
  }),
  'uq-shirt-check': ref('/images/uq-shirt-check.jpg', {
    name: '粉格纹衬衫',
    category: '上装',
    subCategory: '衬衫',
    color: '粉',
  }),
  'uq-tee-pink': ref('/images/uq-tee-pink.jpg', {
    name: '粉色短袖T恤',
    category: '上装',
    subCategory: 'T恤',
    color: '粉',
  }),
  'uq-pants-khaki': ref('/images/uq-pants-khaki.jpg', {
    name: '卡其休闲长裤',
    category: '下装',
    subCategory: '休闲裤',
    color: '卡其',
  }),
  'uq-tank-green': ref('/images/uq-tank-green.jpg', {
    name: '深绿背心',
    category: '上装',
    subCategory: '背心',
    color: '绿',
  }),
  'uq-tee-stripe': ref('/images/uq-tee-stripe.jpg', {
    name: '黑白条纹T恤',
    category: '上装',
    subCategory: 'T恤',
    color: '黑',
  }),
  'uq-dress-floral': ref('/images/uq-dress-floral.jpg', {
    name: '米色碎花连衣裙',
    category: '连衣裙',
    subCategory: '碎花裙',
    color: '米',
  }),
  'uq-skirt-gray': ref('/images/uq-skirt-gray.jpg', {
    name: '灰色短裙',
    category: '下装',
    subCategory: '短裙',
    color: '灰',
  }),
  'uq-knit-charcoal': ref('/images/uq-knit-charcoal.jpg', {
    name: '深灰针织衫',
    category: '上装',
    subCategory: '针织衫',
    color: '灰',
  }),
  'ss-scarf': ref('/images/ss-scarf.jpg', {
    name: '米色印花围巾',
    category: '配饰',
    subCategory: '围巾',
    color: '米',
  }),
  'ss-sneaker': ref('/images/ss-sneaker.jpg', {
    name: '灰白德训运动鞋',
    category: '鞋',
    subCategory: '德训鞋',
    color: '灰',
  }),
  'ss-bracelet': ref('/images/ss-bracelet.jpg', {
    name: '银色手链',
    category: '配饰',
    subCategory: '手链',
    color: '银',
  }),
}

export const PLACEHOLDER_IMAGE = '/images/placeholder-garment.svg'

export function assetByKey(key) {
  return REFERENCE_ASSETS[key] || null
}

export function describeSource(item) {
  if (!item) return { label: '暂无图片', status: REVIEW_STATUS.MISSING }
  if (item.imageId) {
    return { label: '我的照片', status: REVIEW_STATUS.APPROVED, source: IMAGE_SOURCE.USER_UPLOAD }
  }
  if (item.assetKey && REFERENCE_ASSETS[item.assetKey]) {
    const asset = REFERENCE_ASSETS[item.assetKey]
    return { label: asset.license, status: asset.review, source: asset.source }
  }
  if (item.image && Object.values(REFERENCE_ASSETS).some((asset) => asset.path === item.image)) {
    const asset = Object.values(REFERENCE_ASSETS).find((entry) => entry.path === item.image)
    return { label: asset.license, status: asset.review, source: asset.source }
  }
  if (item.imageSource === 'user-import') {
    return { label: '我导入的素材', status: REVIEW_STATUS.PENDING, source: IMAGE_SOURCE.USER_IMPORT }
  }
  return { label: '品类示意图 · 待补充实拍', status: REVIEW_STATUS.MISSING, source: IMAGE_SOURCE.SKETCH }
}
