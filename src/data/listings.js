// 闲置交换演示数据：全部为概念展示，不接真实支付/交易/物流/即时聊天。
// 图片复用已审核的真实商品单品图（reference-only，仅课堂内部演示）。
// 字段：category 一级分类、style 风格、condition 成色、size 尺码、want 想换、intent 交换意向、description 描述。

export const DEMO_LISTINGS = [
  {
    id: 'ex-01', image: '/images/web-products/top-pink-linen-shirt.jpg',
    name: '粉色亚麻衬衫', category: '上装', subCategory: '衬衫', color: '粉', style: '法式',
    size: 'M', condition: '几乎全新', want: '针织衫', intent: '换同风格上衣', points: 22,
    owner: '演示同学 01', description: '穿过两次，风格不太适合我，想换一件日常能常穿的针织衫。',
  },
  {
    id: 'ex-02', image: '/images/web-products/bottom-gradient-wide-jeans.jpg',
    name: '渐变阔腿牛仔裤', category: '下装', subCategory: '阔腿牛仔裤', color: '蓝', style: '休闲',
    size: '38', condition: '轻微穿着', want: '半身裙', intent: '换下装', points: 18,
    owner: '演示同学 02', description: '版型好看但腰围略大，希望换一条合身的裙子。',
  },
  {
    id: 'ex-03', image: '/images/web-products/coat-camel-wool.jpg',
    name: '驼色羊毛大衣', category: '外套', subCategory: '羊毛大衣', color: '棕', style: '通勤',
    size: 'L', condition: '几乎全新', want: '短款外套', intent: '换轻便外套', points: 40,
    owner: '演示同学 03', description: '买大了尺码，保暖但偏长，想换一件短款更好搭的外套。',
  },
  {
    id: 'ex-04', image: '/images/web-products/dress-white-pleated.jpg',
    name: '白色百褶吊带裙', category: '连衣裙', subCategory: '吊带裙', color: '白', style: '温柔',
    size: 'S', condition: '几乎全新', want: '针织开衫', intent: '换外套', points: 20,
    owner: '演示同学 04', description: '只穿过一次，想要一件能叠穿的针织开衫。',
  },
  {
    id: 'ex-05', image: '/images/web-products/shoes-black-patent-loafers.jpg',
    name: '黑色漆皮乐福鞋', category: '鞋', subCategory: '乐福鞋', color: '黑', style: '学院',
    size: '37', condition: '轻微穿着', want: '运动鞋', intent: '换舒适鞋款', points: 20,
    owner: '演示同学 05', description: '正式场合穿的鞋，日常想换一双更舒服的运动鞋。',
  },
  {
    id: 'ex-06', image: '/images/web-products/bag-camel-tote.jpg',
    name: '驼色托特包', category: '包', subCategory: '托特包', color: '棕', style: '简约',
    size: '均码', condition: '轻微穿着', want: '斜挎包', intent: '换小包', points: 25,
    owner: '演示同学 06', description: '容量大但平时用不到那么大的包，想换一个小巧的斜挎包。',
  },
  {
    id: 'ex-07', image: '/images/web-products/top-black-pleated-shirt.jpg',
    name: '黑色百褶衬衫', category: '上装', subCategory: '衬衫', color: '黑', style: '通勤',
    size: 'M', condition: '几乎全新', want: 'T恤', intent: '换基础款', points: 16,
    owner: '演示同学 07', description: '通勤穿略正式，想换几件简单的日常 T 恤。',
  },
  {
    id: 'ex-08', image: '/images/web-products/bottom-ivory-wide-trousers.jpg',
    name: '米白阔腿西裤', category: '下装', subCategory: '休闲裤', color: '米', style: '简约',
    size: 'M', condition: '轻微穿着', want: '牛仔裤', intent: '换休闲下装', points: 18,
    owner: '演示同学 08', description: '颜色好搭，但想换一条更休闲的牛仔裤。',
  },
  {
    id: 'ex-09', image: '/images/web-products/coat-navy-wool.jpg',
    name: '藏青羊毛大衣', category: '外套', subCategory: '大衣', color: '蓝', style: '复古',
    size: 'M', condition: '几乎全新', want: '风衣', intent: '换春秋外套', points: 35,
    owner: '演示同学 09', description: '大衣偏厚，想换一件春秋能穿的风衣。',
  },
  {
    id: 'ex-10', image: '/images/web-products/shoes-brown-suede-loafers.jpg',
    name: '棕色麂皮乐福鞋', category: '鞋', subCategory: '乐福鞋', color: '棕', style: '复古',
    size: '38', condition: '明显使用痕迹', want: '短靴', intent: '换秋冬鞋款', points: 12,
    owner: '演示同学 10', description: '穿得比较多，鞋面有些旧，想换一双适合秋冬的短靴。',
  },
  {
    id: 'ex-11', image: '/images/web-products/scarf-camel-bandana.jpg',
    name: '驼色印花丝巾', category: '配饰', subCategory: '围巾', color: '棕', style: '法式',
    size: '均码', condition: '几乎全新', want: '项链', intent: '换饰品', points: 10,
    owner: '演示同学 11', description: '不太习惯系丝巾，想换一条简单的项链。',
  },
  {
    id: 'ex-12', image: '/images/web-products/bag-straw-crossbody.jpg',
    name: '编织斜挎包', category: '包', subCategory: '斜挎包', color: '米', style: '休闲',
    size: '均码', condition: '轻微穿着', want: '双肩包', intent: '换实用包款', points: 18,
    owner: '演示同学 12', description: '夏天用得多，想换一个能装书的双肩包。',
  },
]

export const LISTING_CATEGORIES = ['全部', '上装', '下装', '外套', '连衣裙', '鞋', '包', '配饰']
