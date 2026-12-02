// 模拟商品目录：41 件，全部为演示数据，图片与名称经逐条核验一致。
// productUrl 使用 example.com 保留域名，不能真实购买。
// 图片来自已审核的 ZARA 真实单品图与用户参考截图裁切；每件商品由 verifiedBindings.js
// 的显式 ID→图片 key 绑定，不随机匹配、不伪造链接；图片与名称不符的商品已删除。
// 推广字段：全部为自然/演示标注，未配置真实品牌合作或联盟。

import { REVIEW_STATUS } from './assetCatalog.js'
import { IMAGE_BY_KEY } from './verifiedBindings.js'

const MERCHANTS = ['模拟店铺 · 日常集', '模拟店铺 · Campus', '模拟店铺 · 素色研究所', '模拟店铺 · 周末市集']

// (id, name, category, subCategory, color, price, season, occasion, reason, imageKey)
function p(id, name, category, subCategory, color, price, season, occasion, reason, imageKey) {
  const image = IMAGE_BY_KEY[imageKey] || ''
  return {
    id,
    productId: id,
    name,
    category,
    subCategory,
    color,
    style: reason.includes('法式') ? '法式' : reason.includes('街头') ? '街头' : '简约',
    price,
    season,
    occasion,
    brand: '模拟品牌 · Closet Lab',
    merchant: MERCHANTS[price % MERCHANTS.length],
    image,
    assetKey: imageKey,
    noImage: !image,
    baseReason: reason,
    source: '真实商品图 · 课堂演示（reference-only）',
    reviewStatus: REVIEW_STATUS.APPROVED,
    isMock: true,
    productUrl: `https://example.com/mock-product/${id}`,
    promotionType: 'demo',
    promotionLabel: '演示商品 · 无真实链接',
    brandDeal: null,
    affiliate: null,
  }
}

export const PRODUCTS = [
  p("p02", "黑色印花T恤", "上装", "T恤", "黑", 89, "四季", "聚会", "一件就能带出街头感，其余保持干净。", "ff-tee-black"),
  p("p03", "粉色短袖T恤", "上装", "T恤", "粉", 69, "夏", "约会", "柔和粉色适合搭米白下装。", "uq-tee-pink"),
  p("p05", "深灰针织衫", "上装", "针织衫", "灰", 139, "秋冬", "通勤", "针织质感让通勤穿搭更柔和。", "uq-knit-charcoal"),
  p("p06", "深绿背心", "上装", "背心", "绿", 49, "夏", "运动", "轻薄透气，适合叠穿或单穿。", "uq-tank-green"),
  p("p07", "黑白条纹T恤", "上装", "T恤", "白", 79, "四季", "旅行", "条纹是法式穿搭的稳妥选择。", "uq-tee-stripe"),
  p("p09", "粉色亚麻衬衫", "上装", "衬衫", "粉", 119, "四季", "面试", "干净的衬衫领让面试更利落。", "top-pink-linen-shirt"),
  p("p13", "白色长袖T恤", "上装", "T恤", "白", 69, "春秋", "日常出行", "四季都能用的基础层。", "top-00-04174666490-e1"),
  p("p17", "浅灰连帽卫衣", "上装", "连帽卫衣", "灰", 149, "秋冬", "上课", "宽松好穿，校园场景适配。", "top-01-04805130031-e1"),
  p("p19", "中腰拼布牛仔裤", "下装", "牛仔裤", "米", 149, "四季", "上课", "直筒版型修饰腿型，日常首选。", "bottom-18-05216259700-e1"),
  p("p24", "深蓝弧形牛仔裤", "下装", "弧形牛仔裤", "蓝", 189, "春秋", "日常出行", "复古蓝配白衬衫很干净。", "bottom-dark-barrel-jeans"),
  p("p26", "印花中腰直筒牛仔裤", "下装", "牛仔裤", "米", 179, "春秋", "聚会", "口袋细节带来街头感。", "bottom-25-04088042500-e1"),
  p("p28", "渐变阔腿牛仔裤", "下装", "阔腿牛仔裤", "米", 159, "春夏", "约会", "长裙线条柔和，适合约会。", "bottom-gradient-wide-jeans"),
  p("p29", "米白阔腿西裤", "下装", "阔腿西裤", "白", 199, "春秋", "通勤", "微喇修饰比例，通勤也时髦。", "bottom-ivory-wide-trousers"),
  p("p30", "米色直筒休闲裤", "下装", "休闲裤", "米", 89, "夏", "旅行", "夏天出行轻便。", "bottom-14-08417801401-e1"),
  p("p31", "卡其休闲长裤", "下装", "休闲裤", "卡其", 169, "秋冬", "日常出行", "灯芯绒质感适合秋冬。", "uq-pants-khaki"),
  p("p32", "灰色绒布慢跑裤", "下装", "休闲裤", "灰", 129, "春夏", "上课", "比裤装更轻盈的选择。", "bottom-16-03253144055-e1"),
  p("p33", "军绿色飞行夹克", "外套", "夹克", "绿", 259, "春秋", "日常出行", "一件外套就能定调整体风格。", "ff-bomber"),
  p("p34", "浅蓝连帽防晒衣", "外套", "休闲外套", "蓝", 129, "春夏", "运动", "轻薄防晒，户外活动必备。", "uq-sunhoodie"),
  p("p35", "搭扣腰带西装外套", "外套", "西装外套", "米", 299, "四季", "面试", "面试与正式场合的核心单品。", "outer-38-07720636800-e1"),
  p("p36", "驼色羊毛大衣", "外套", "羊毛大衣", "棕", 329, "春秋", "通勤", "风衣是春秋最实用的外搭。", "coat-camel-wool"),
  p("p38", "拉链夹克", "外套", "夹克", "米", 219, "春秋", "上课", "牛仔外套适合校园日常。", "outer-32-05644152724-e1"),
  p("p42", "花卉提花大衣", "外套", "羊毛大衣", "米", 399, "冬", "旅行", "保暖又不显笨重。", "outer-28-02893198330-e1"),
  p("p43", "系腰带针织大衣", "外套", "羊毛大衣", "米", 289, "冬", "上课", "冬天上课实用款。", "outer-34-04192127737-e1"),
  p("p44", "刺绣绳结扣西装外套", "外套", "西装外套", "米", 279, "春秋", "通勤", "比黑色西装更松弛。", "outer-40-03046412505-e1"),
  p("p45", "米色碎花连衣裙", "连衣裙", "碎花裙", "米", 219, "春夏", "约会", "一条就能完成整套搭配。", "uq-dress-floral"),
  p("p46", "珠片迷笛裙", "连衣裙", "连衣裙", "米", 199, "秋冬", "通勤", "针织裙配外套很省心。", "dress-42-08557970800-e1"),
  p("p48", "白色百褶吊带裙", "连衣裙", "百褶吊带裙", "白", 179, "夏", "聚会", "叠穿外套可应对空调房。", "dress-white-pleated"),
  p("p49", "粉色珠饰吊带裙", "连衣裙", "珠饰吊带裙", "粉", 249, "春夏", "约会", "适合正式一点的约会。", "dress-pink-beaded"),
  p("p50", "藏青挂脖长裙", "连衣裙", "挂脖长裙", "海军", 169, "四季", "通勤", "简单耐看，容易搭外套。", "dress-navy-halter"),
  p("p53", "灰白德训运动鞋", "鞋", "德训鞋", "白", 219, "四季", "上课", "德训鞋兼顾复古与舒适。", "ss-sneaker"),
  p("p55", "拼接运动鞋", "鞋", "运动鞋", "米", 199, "四季", "运动", "基础运动鞋，百搭。", "shoes-53-15038710700-000-e1"),
  p("p57", "棕色麂皮乐福鞋", "鞋", "麂皮乐福鞋", "棕", 239, "春秋", "通勤", "乐福鞋适合面试与通勤。", "shoes-brown-suede-loafers"),
  p("p59", "黑色乐福鞋", "鞋", "乐福鞋侧视", "黑", 189, "春夏", "约会", "柔和又轻便。", "shoes-black-loafer-side"),
  p("p61", "灰色休闲乐福鞋", "鞋", "休闲乐福鞋", "灰", 129, "夏", "旅行", "夏天清爽选择。", "shoes-grey-loafers"),
  p("p65", "印花托特包", "包", "托特包", "米", 189, "四季", "上课", "容量大，适合上课带书。", "ff-tote"),
  p("p67", "亮光单肩包", "包", "单肩包", "米", 199, "四季", "通勤", "颜色柔和，搭什么都稳。", "bag-67-16023910800-e1"),
  p("p68", "尼龙斜挎包", "包", "斜挎包", "米", 159, "四季", "上课", "双肩包解放双手。", "bag-68-16129810600-e1"),
  p("p70", "翻盖迷你手提包", "包", "手提包", "米", 279, "四季", "面试", "手提包更显正式。", "bag-70-16134910721-e1"),
  p("p71", "褶皱超大购物包", "包", "托特包", "米", 89, "春夏", "旅行", "轻便大容量。", "bag-74-16498810700-e1"),
  p("p73", "米色印花围巾", "配饰", "围巾", "米", 129, "秋冬", "旅行", "围巾能快速增加层次。", "ss-scarf"),
  p("p74", "银色手链", "配饰", "手链", "银", 89, "四季", "日常出行", "小配饰点缀细节。", "ss-bracelet"),
]

export function matchesBudget(price, budget) {
  const value = Number(price) || 0
  if (budget === 'lt100') return value < 100
  if (budget === '100-200') return value >= 100 && value <= 200
  if (budget === '200-300') return value > 200 && value <= 300
  if (budget === 'gt300') return value > 300
  return true
}

export function productMatches(product, filters = {}) {
  const { category = '全部', subCategory = '全部', style = '全部', color = '全部', budget = 'all', occasion = '全部' } = filters
  if (category !== '全部' && product.category !== category) return false
  if (subCategory !== '全部' && product.subCategory !== subCategory) return false
  if (style !== '全部' && product.style !== style) return false
  if (color !== '全部' && product.color !== color) return false
  if (occasion !== '全部' && product.occasion !== occasion) return false
  return matchesBudget(product.price, budget)
}
