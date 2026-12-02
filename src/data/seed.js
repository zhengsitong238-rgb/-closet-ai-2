// 演示衣橱：67 件示例衣物，全部标注为演示数据，与用户自己的衣物严格分离。
// 图片绑定：每件示例都由 verifiedBindings.js 的显式 ID→真实图绑定确认，
// 名称/品类/颜色依据真实商品图的元数据生成，不使用动态哈希匹配、随机图或默认图。
// 无法确认图片对应服装的示例条目已删除；用户上传/导入的衣物 origin=user 永远不会被覆盖。

export const WARDROBE_VERSION = 7

function isoDaysAgo(days) {
  const safeDays = Number.isFinite(Number(days)) ? Number(days) : 1
  const date = new Date()
  date.setHours(10, 0, 0, 0)
  date.setDate(date.getDate() - safeDays)
  return date.toISOString()
}

// (id, name, category, subCategory, color, style, season, occasions, assetKey, wearCount, lastWornDays, image)
function item(id, name, category, subCategory, color, style, season, occasions, assetKey, wearCount, lastWornDays, image) {
  return {
    id,
    name,
    category,
    subCategory,
    color,
    style,
    season,
    occasions,
    size: 'M',
    wearCount,
    lastWorn: isoDaysAgo(lastWornDays),
    createdAt: isoDaysAgo(lastWornDays + 40),
    price: null,
    origin: 'demo',
    imageSource: 'reference-crop',
    sourceLabel: '真实商品图 · 课堂演示（reference-only）',
    inspirationUrl: '',
    assetKey,
    image,
    imageId: '',
    noImage: false,
    reviewStatus: 'approved',
    note: '',
  }
}

const DEMO_ROWS = [
  ["d-t01", "白色长袖T恤", "上装", "T恤", "白", ["简约","中性"], "四季", ["上课","日常出行"], "top-00-04174666490-e1", 3, 1, "/images/web-products/top-00-04174666490-e1.jpg"],
  ["d-t02", "黑色印花T恤", "上装", "T恤", "黑", ["街头","休闲"], "四季", ["上课","聚会"], "ff-tee-black", 4, 4, "/images/ff-tee-black.jpg"],
  ["d-t03", "白色半高领T恤", "上装", "T恤", "白", ["简约"], "春秋", ["日常出行","通勤"], "top-09-00858772628-e1", 5, 7, "/images/web-products/top-09-00858772628-e1.jpg"],
  ["d-t04", "丝缎质感衬衫", "上装", "衬衫", "米", ["通勤","简约"], "四季", ["通勤","面试"], "top-03-08030399800-e1", 6, 10, "/images/web-products/top-03-08030399800-e1.jpg"],
  ["d-t05", "粉格纹衬衫", "上装", "衬衫", "粉", ["韩系","学院"], "春秋", ["上课","约会"], "uq-shirt-check", 7, 13, "/images/uq-shirt-check.jpg"],
  ["d-t06", "燕麦色针织背心", "上装", "针织衫", "米", ["温柔","简约"], "秋冬", ["日常出行","约会"], "top-05-02893909681-e1", 8, 16, "/images/web-products/top-05-02893909681-e1.jpg"],
  ["d-t07", "深灰针织衫", "上装", "针织衫", "灰", ["通勤","中性"], "秋冬", ["通勤","上课"], "uq-knit-charcoal", 9, 19, "/images/uq-knit-charcoal.jpg"],
  ["d-t09", "浅灰连帽卫衣", "上装", "连帽卫衣", "灰", ["休闲","运动"], "秋冬", ["上课","运动"], "top-01-04805130031-e1", 4, 25, "/images/web-products/top-01-04805130031-e1.jpg"],
  ["d-t10", "深绿背心", "上装", "背心", "绿", ["运动","中性"], "夏", ["运动","上课"], "uq-tank-green", 5, 28, "/images/uq-tank-green.jpg"],
  ["d-t14", "粉色短袖T恤", "上装", "T恤", "粉", ["韩系","街头"], "春夏", ["聚会","约会"], "uq-tee-pink", 9, 40, "/images/uq-tee-pink.jpg"],
  ["d-t15", "黑白条纹T恤", "上装", "T恤", "白", ["法式","学院"], "四季", ["上课","旅行"], "uq-tee-stripe", 3, 3, "/images/uq-tee-stripe.jpg"],
  ["d-t19", "印花短袖T恤", "上装", "T恤", "米", ["街头","运动"], "夏", ["运动","聚会"], "top-07-04644131700-e1", 7, 15, "/images/web-products/top-07-04644131700-e1.jpg"],
  ["d-t20", "奶白蕾丝叠层上衣", "上装", "上衣", "白", ["法式","温柔"], "春夏", ["约会","聚会"], "top-08-01528841712-e1", 8, 18, "/images/web-products/top-08-01528841712-e1.jpg"],
  ["d-t22", "藏青亚麻背心", "上装", "背心", "海军", ["温柔","韩系"], "春秋", ["约会","通勤"], "top-navy-linen-sleeveless", 3, 24, "/images/web-products/top-navy-linen-sleeveless.jpg"],
  ["d-t24", "米白连帽针织衫", "上装", "针织衫", "白", ["休闲","学院"], "秋冬", ["上课","旅行"], "top-12-03920006711-e1", 5, 30, "/images/web-products/top-12-03920006711-e1.jpg"],
  ["d-t25", "PAISLEY印花衬衫", "上装", "衬衫", "米", ["休闲","街头"], "夏", ["日常出行","聚会"], "top-04-02008104330-e1", 6, 33, "/images/web-products/top-04-02008104330-e1.jpg"],
  ["d-b01", "中腰拼布牛仔裤", "下装", "牛仔裤", "米", ["简约","休闲"], "四季", ["上课","日常出行"], "bottom-18-05216259700-e1", 3, 1, "/images/web-products/bottom-18-05216259700-e1.jpg"],
  ["d-b02", "深蓝弧形牛仔裤", "下装", "弧形牛仔裤", "蓝", ["复古","通勤"], "春秋", ["通勤","约会"], "bottom-dark-barrel-jeans", 4, 4, "/images/web-products/bottom-dark-barrel-jeans.jpg"],
  ["d-b03", "印花中腰直筒牛仔裤", "下装", "牛仔裤", "米", ["法式","复古"], "春秋", ["约会","聚会"], "bottom-25-04088042500-e1", 5, 7, "/images/web-products/bottom-25-04088042500-e1.jpg"],
  ["d-b04", "米白阔腿西裤", "下装", "阔腿西裤", "白", ["通勤","中性"], "四季", ["面试","通勤"], "bottom-ivory-wide-trousers", 6, 10, "/images/web-products/bottom-ivory-wide-trousers.jpg"],
  ["d-b05", "米色直筒休闲裤", "下装", "休闲裤", "米", ["简约","温柔"], "春夏", ["通勤","日常出行"], "bottom-14-08417801401-e1", 7, 13, "/images/web-products/bottom-14-08417801401-e1.jpg"],
  ["d-b06", "卡其休闲长裤", "下装", "休闲裤", "卡其", ["休闲","学院"], "春秋", ["上课","旅行"], "uq-pants-khaki", 8, 16, "/images/uq-pants-khaki.jpg"],
  ["d-b07", "灰色绒布慢跑裤", "下装", "休闲裤", "灰", ["运动","休闲"], "四季", ["运动","上课"], "bottom-16-03253144055-e1", 9, 19, "/images/web-products/bottom-16-03253144055-e1.jpg"],
  ["d-b08", "亮光条纹休闲裤", "下装", "休闲裤", "米", ["街头","中性"], "春秋", ["聚会","旅行"], "bottom-21-07829870104-e1", 3, 22, "/images/web-products/bottom-21-07829870104-e1.jpg"],
  ["d-b09", "皮革效果休闲短裤", "下装", "短裤", "米", ["休闲","运动"], "夏", ["运动","旅行"], "bottom-23-04387411800-e1", 4, 25, "/images/web-products/bottom-23-04387411800-e1.jpg"],
  ["d-b10", "天鹅绒蕾丝半裙", "下装", "半裙", "白", ["学院","韩系"], "春夏", ["上课","约会"], "bottom-19-02678203914-e1", 5, 28, "/images/web-products/bottom-19-02678203914-e1.jpg"],
  ["d-b11", "天鹅绒叠层半裙", "下装", "半裙", "米", ["法式","通勤"], "春秋", ["通勤","约会"], "bottom-20-06390128800-e1", 6, 31, "/images/web-products/bottom-20-06390128800-e1.jpg"],
  ["d-b15", "灰色短裙", "下装", "短裙", "灰", ["学院","韩系"], "秋冬", ["上课","聚会"], "uq-skirt-gray", 3, 3, "/images/uq-skirt-gray.jpg"],
  ["d-b16", "拼接天鹅绒直筒裤", "下装", "休闲裤", "米", ["复古","学院"], "秋冬", ["上课","日常出行"], "bottom-24-08025636800-e1", 4, 6, "/images/web-products/bottom-24-08025636800-e1.jpg"],
  ["d-b20", "渐变阔腿牛仔裤", "下装", "阔腿牛仔裤", "米", ["简约","韩系"], "四季", ["上课","通勤"], "bottom-gradient-wide-jeans", 8, 18, "/images/web-products/bottom-gradient-wide-jeans.jpg"],
  ["d-o01", "搭扣腰带西装外套", "外套", "西装外套", "米", ["通勤","中性"], "四季", ["面试","通勤"], "outer-38-07720636800-e1", 3, 1, "/images/web-products/outer-38-07720636800-e1.jpg"],
  ["d-o02", "军绿色飞行夹克", "外套", "夹克", "绿", ["街头","休闲"], "春秋", ["日常出行","聚会"], "ff-bomber", 4, 4, "/images/ff-bomber.jpg"],
  ["d-o03", "浅蓝连帽防晒衣", "外套", "休闲外套", "蓝", ["运动","休闲"], "春夏", ["运动","旅行"], "uq-sunhoodie", 5, 7, "/images/uq-sunhoodie.jpg"],
  ["d-o04", "拉链夹克", "外套", "夹克", "米", ["复古","学院"], "春秋", ["上课","旅行"], "outer-32-05644152724-e1", 6, 10, "/images/web-products/outer-32-05644152724-e1.jpg"],
  ["d-o05", "排扣针织夹克", "外套", "夹克", "米", ["学院","街头"], "春秋", ["上课","聚会"], "outer-33-05536113401-e1", 7, 13, "/images/web-products/outer-33-05536113401-e1.jpg"],
  ["d-o06", "驼色羊毛大衣", "外套", "羊毛大衣", "棕", ["通勤","法式"], "春秋", ["通勤","旅行"], "coat-camel-wool", 8, 16, "/images/web-products/coat-camel-wool.jpg"],
  ["d-o07", "宽松羊毛大衣", "外套", "羊毛大衣", "米", ["温柔","通勤"], "冬", ["通勤","约会"], "outer-36-02661132207-e1", 9, 19, "/images/web-products/outer-36-02661132207-e1.jpg"],
  ["d-o09", "人造皮草效果外套", "外套", "皮草外套", "米", ["街头","中性"], "秋冬", ["聚会","日常出行"], "outer-30-05755128700-e1", 4, 25, "/images/web-products/outer-30-05755128700-e1.jpg"],
  ["d-o10", "花卉提花大衣", "外套", "羊毛大衣", "米", ["休闲","简约"], "冬", ["日常出行","旅行"], "outer-28-02893198330-e1", 5, 28, "/images/web-products/outer-28-02893198330-e1.jpg"],
  ["d-o11", "系腰带针织大衣", "外套", "羊毛大衣", "米", ["休闲","中性"], "冬", ["上课","旅行"], "outer-34-04192127737-e1", 6, 31, "/images/web-products/outer-34-04192127737-e1.jpg"],
  ["d-o12", "珠片针织外套", "外套", "夹克", "米", ["韩系","学院"], "春秋", ["上课","约会"], "outer-29-09598224836-e1", 7, 34, "/images/web-products/outer-29-09598224836-e1.jpg"],
  ["d-o13", "拼接人造皮草外套", "外套", "皮草外套", "米", ["复古","法式"], "春秋", ["约会","聚会"], "outer-31-04813863712-e1", 8, 37, "/images/web-products/outer-31-04813863712-e1.jpg"],
  ["d-o14", "刺绣绳结扣西装外套", "外套", "西装外套", "米", ["法式","通勤"], "春秋", ["面试","通勤"], "outer-40-03046412505-e1", 9, 40, "/images/web-products/outer-40-03046412505-e1.jpg"],
  ["d-o15", "花卉提花针织外套", "外套", "夹克", "米", ["运动","中性"], "秋冬", ["运动","日常出行"], "outer-39-09598192700-e1", 3, 3, "/images/web-products/outer-39-09598192700-e1.jpg"],
  ["d-d01", "米色碎花连衣裙", "连衣裙", "碎花裙", "米", ["法式","温柔"], "春夏", ["约会","旅行"], "uq-dress-floral", 3, 1, "/images/uq-dress-floral.jpg"],
  ["d-d02", "珠片迷笛裙", "连衣裙", "连衣裙", "米", ["简约","通勤"], "秋冬", ["通勤","约会"], "dress-42-08557970800-e1", 4, 4, "/images/web-products/dress-42-08557970800-e1.jpg"],
  ["d-d03", "条纹挂脖迷笛裙", "连衣裙", "连衣裙", "米", ["学院","通勤"], "春夏", ["上课","通勤"], "dress-41-07484158064-e1", 5, 7, "/images/web-products/dress-41-07484158064-e1.jpg"],
  ["d-d04", "白色百褶吊带裙", "连衣裙", "百褶吊带裙", "白", ["法式","中性"], "夏", ["约会","聚会"], "dress-white-pleated", 6, 10, "/images/web-products/dress-white-pleated.jpg"],
  ["d-d05", "粉色珠饰吊带裙", "连衣裙", "珠饰吊带裙", "粉", ["法式","温柔"], "春夏", ["约会","聚会"], "dress-pink-beaded", 7, 13, "/images/web-products/dress-pink-beaded.jpg"],
  ["d-d06", "藏青挂脖长裙", "连衣裙", "挂脖长裙", "海军", ["法式","简约"], "春夏", ["约会","旅行"], "dress-navy-halter", 8, 16, "/images/web-products/dress-navy-halter.jpg"],
  ["d-d07", "腰带直筒迷笛裙", "连衣裙", "连衣裙", "米", ["中性","简约"], "四季", ["通勤","上课"], "dress-47-09002766803-e1", 9, 19, "/images/web-products/dress-47-09002766803-e1.jpg"],
  ["d-d08", "丝缎质感迷笛裙", "连衣裙", "连衣裙", "米", ["休闲","街头"], "春夏", ["日常出行","旅行"], "dress-43-06790104922-e1", 3, 22, "/images/web-products/dress-43-06790104922-e1.jpg"],
  ["d-d09", "珠片蕾丝迷笛裙", "连衣裙", "连衣裙", "白", ["温柔","韩系"], "秋冬", ["约会","日常出行"], "dress-46-01758217942-e1", 4, 25, "/images/web-products/dress-46-01758217942-e1.jpg"],
  ["d-d10", "蕾丝拼接裙裤", "连衣裙", "连衣裙", "白", ["学院","通勤"], "春秋", ["上课","面试"], "dress-51-01165140712-e1", 5, 28, "/images/web-products/dress-51-01165140712-e1.jpg"],
  ["d-s01", "灰白德训运动鞋", "鞋", "德训鞋", "白", ["简约","学院"], "四季", ["上课","日常出行"], "ss-sneaker", 3, 1, "/images/ss-sneaker.jpg"],
  ["d-s03", "拼接运动鞋", "鞋", "运动鞋", "米", ["运动","休闲"], "四季", ["运动","上课"], "shoes-53-15038710700-000-e1", 5, 7, "/images/web-products/shoes-53-15038710700-000-e1.jpg"],
  ["d-s05", "棕色麂皮乐福鞋", "鞋", "麂皮乐福鞋", "棕", ["复古","通勤"], "春秋", ["通勤","面试"], "shoes-brown-suede-loafers", 7, 13, "/images/web-products/shoes-brown-suede-loafers.jpg"],
  ["d-s11", "德比轻便鞋", "鞋", "休闲鞋", "米", ["复古","通勤"], "四季", ["通勤","日常出行"], "shoes-63-15470710001-e1", 6, 31, "/images/web-products/shoes-63-15470710001-e1.jpg"],
  ["d-s12", "撞色运动鞋", "鞋", "运动鞋", "米", ["街头","运动"], "四季", ["运动","聚会"], "shoes-54-15405810202-e1", 7, 34, "/images/web-products/shoes-54-15405810202-e1.jpg"],
  ["d-g01", "印花托特包", "包", "托特包", "米", ["复古","学院"], "四季", ["上课","日常出行"], "ff-tote", 3, 1, "/images/ff-tote.jpg"],
  ["d-g03", "亮光单肩包", "包", "单肩包", "米", ["温柔","简约"], "四季", ["通勤","日常出行"], "bag-67-16023910800-e1", 5, 7, "/images/web-products/bag-67-16023910800-e1.jpg"],
  ["d-g04", "尼龙斜挎包", "包", "斜挎包", "米", ["街头","中性"], "四季", ["上课","旅行"], "bag-68-16129810600-e1", 6, 10, "/images/web-products/bag-68-16129810600-e1.jpg"],
  ["d-g07", "翻盖迷你手提包", "包", "手提包", "米", ["通勤","法式"], "四季", ["通勤","面试"], "bag-70-16134910721-e1", 9, 19, "/images/web-products/bag-70-16134910721-e1.jpg"],
  ["d-g09", "褶皱超大购物包", "包", "托特包", "米", ["简约","学院"], "春夏", ["上课","旅行"], "bag-74-16498810700-e1", 4, 25, "/images/web-products/bag-74-16498810700-e1.jpg"],
  ["d-a01", "米色印花围巾", "配饰", "围巾", "米", ["法式","温柔"], "秋冬", ["通勤","旅行"], "ss-scarf", 3, 1, "/images/ss-scarf.jpg"],
  ["d-a02", "银色手链", "配饰", "手链", "银", ["简约","中性"], "四季", ["约会","日常出行"], "ss-bracelet", 4, 4, "/images/ss-bracelet.jpg"],
  ["d-a14", "驼色印花丝巾", "配饰", "印花丝巾", "棕", ["复古","学院"], "冬", ["上课","旅行"], "scarf-camel-bandana", 9, 40, "/images/web-products/scarf-camel-bandana.jpg"],
]
export function createWardrobe() {
  return DEMO_ROWS.map((row) => item(...row))
}

export function createModel() {
  return {
    version: WARDROBE_VERSION,
    profile: {
      nickname: '',
      height: '',
      weight: '',
      city: '',
      styles: [],
      size: '',
      avatarId: '',
      createdAt: '',
    },
    wardrobe: createWardrobe(),
    outfits: [],
    activeBatchId: '',
    favoriteProductIds: [],
    exchangePosts: [],
    redeemedIds: [],
    points: 30,
    importedImageIds: [],
  }
}
