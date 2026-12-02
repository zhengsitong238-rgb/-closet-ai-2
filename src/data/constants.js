export const CATEGORIES = [
  {
    name: '上装',
    subs: ['T恤', '印花T恤', '长袖T恤', '衬衫', '条纹衬衫', '针织衫', '毛衣', '卫衣', '连帽卫衣', '背心', '吊带', 'Polo衫', '打底衫', '短款上衣', '设计感上衣'],
  },
  {
    name: '下装',
    subs: ['直筒牛仔裤', '阔腿牛仔裤', '微喇牛仔裤', '西装裤', '休闲裤', '运动裤', '工装裤', '短裤', '百褶裙', 'A字裙', '直筒裙', '牛仔裙', '半身长裙', '短裙'],
  },
  {
    name: '外套',
    subs: ['西装外套', '牛仔外套', '棒球服', '夹克', '风衣', '大衣', '针织开衫', '皮衣', '羽绒服', '棉服', '短款外套', '休闲外套'],
  },
  {
    name: '连衣裙',
    subs: ['碎花裙', '针织裙', '衬衫裙', '吊带裙', 'A字裙', '法式连衣裙', '纯色连衣裙', '休闲连衣裙'],
  },
  {
    name: '鞋',
    subs: ['运动鞋', '帆布鞋', '德训鞋', '乐福鞋', '玛丽珍鞋', '芭蕾平底鞋', '短靴', '长靴', '凉鞋', '高跟鞋', '休闲皮鞋'],
  },
  {
    name: '包',
    subs: ['托特包', '腋下包', '单肩包', '斜挎包', '双肩包', '水桶包', '手提包', '小型通勤包'],
  },
  {
    name: '配饰',
    subs: ['棒球帽', '贝雷帽', '渔夫帽', '围巾', '腰带', '项链', '耳环', '戒指', '眼镜', '发夹', '发箍', '手表', '手链'],
  },
  { name: '其他', subs: ['其他'] },
]

export const CATEGORY_NAMES = CATEGORIES.map((item) => item.name)

export const STYLES = ['简约', '韩系', '复古', '休闲', '通勤', '温柔', '法式', '中性', '运动', '学院', '街头']

export const OCCASIONS = ['上课', '日常出行', '通勤', '面试', '约会', '聚会', '运动', '旅行']

export const WEATHERS = ['晴', '阴', '雨', '冷', '热']

// 搭配偏好：影响生成时的取舍，而不是简单换颜色。
export const PREFERENCES = [
  { id: 'balanced', label: '均衡日常', note: '颜色、版型、层次都取稳妥方案。' },
  { id: 'relaxed', label: '宽松舒适', note: '优先宽松版型与好走的鞋。' },
  { id: 'sharp', label: '利落合身', note: '优先合身线条与干净颜色。' },
  { id: 'layers', label: '层次叠穿', note: '优先外套与可叠穿单品。' },
  { id: 'monochrome', label: '同色系', note: '整套颜色尽量收敛到同一色系。' },
]

export const COLORS = ['白', '黑', '蓝', '米', '棕', '灰', '卡其', '海军', '橄榄', '红', '粉', '绿', '黄', '紫', '银']

export const SEASONS = ['四季', '春', '夏', '秋', '冬']

// 搭配位：穿搭功能中的所有选择都来自用户自己的衣橱。
export const OUTFIT_SLOTS = [
  { key: 'top', label: '上装', categories: ['上装'], required: true },
  { key: 'dress', label: '连衣裙', categories: ['连衣裙'], required: false },
  { key: 'bottom', label: '下装', categories: ['下装'], required: true },
  { key: 'outer', label: '外套', categories: ['外套'], required: false },
  { key: 'shoes', label: '鞋', categories: ['鞋'], required: true },
  { key: 'bag', label: '包', categories: ['包'], required: false },
  { key: 'accessory', label: '配饰', categories: ['配饰'], required: false },
]

export const COLOR_HEX = {
  白: '#f4f0e8',
  黑: '#2b2926',
  蓝: '#3f5d7a',
  米: '#e6d3b4',
  棕: '#8d684c',
  灰: '#b7b1a8',
  卡其: '#cbb892',
  海军: '#2d3c4e',
  橄榄: '#6d7358',
  红: '#8f4f48',
  粉: '#d9b8b1',
  绿: '#5f7358',
  黄: '#d2c07a',
  紫: '#7d6b86',
  银: '#c5c8c8',
}

export const CONDITIONS = ['几乎全新', '轻微穿着', '明显使用痕迹']

export const BUDGETS = [
  { id: 'all', label: '不限预算' },
  { id: 'lt100', label: '100元以下' },
  { id: '100-200', label: '100—200元' },
  { id: '200-300', label: '200—300元' },
  { id: 'gt300', label: '300元以上' },
]

// 品牌导航统一使用英文栏目名；id 保持稳定，不影响 hash 路由与原有链接。
export const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'wardrobe', label: 'My Wardrobe' },
  { id: 'outfit', label: 'Outfit Studio' },
  { id: 'shop', label: 'Discover' },
  { id: 'exchange', label: 'Rewear' },
]

export const PAGE_TITLES = {
  home: '今日穿搭',
  wardrobe: '我的衣橱',
  outfit: '每日穿搭',
  shop: '平价购衣',
  exchange: '闲置交换',
}
