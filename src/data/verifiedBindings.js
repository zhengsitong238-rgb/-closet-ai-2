// 已核验的「示例衣物 ID → 真实商品图」显式绑定表。
// 每条绑定都由人工依据图片真实元数据（品类/细类/颜色）与衣物名称逐条核对确认，
// 不再使用数组下标、id 哈希或随机顺序匹配，确保刷新后图片稳定且语义一致。
// 未列入本表的示例条目视为「无法确认图片对应服装」，已从 seed.js 删除。

import { REFERENCE_ASSETS } from './assetCatalog.js'
import { WEB_PRODUCTS } from './webProductCatalog.js'

const refPaths = Object.fromEntries(
  Object.entries(REFERENCE_ASSETS).map(([key, asset]) => [key, asset.path]),
)
const webPaths = Object.fromEntries(WEB_PRODUCTS.map((asset) => [asset.key, asset.path]))

// key -> 可直接使用的图片路径
export const IMAGE_BY_KEY = { ...refPaths, ...webPaths }

// 示例衣物 id -> 图片 key
export const DEMO_IMAGE_KEYS = {
  'd-t01': 'top-00-04174666490-e1',
  'd-t02': 'ff-tee-black',
  'd-t03': 'top-09-00858772628-e1',
  'd-t04': 'top-03-08030399800-e1',
  'd-t05': 'uq-shirt-check',
  'd-t06': 'top-05-02893909681-e1',
  'd-t07': 'uq-knit-charcoal',
  'd-t09': 'top-01-04805130031-e1',
  'd-t10': 'uq-tank-green',
  'd-t14': 'uq-tee-pink',
  'd-t15': 'uq-tee-stripe',
  'd-t19': 'top-07-04644131700-e1',
  'd-t20': 'top-08-01528841712-e1',
  'd-t22': 'top-navy-linen-sleeveless',
  'd-t24': 'top-12-03920006711-e1',
  'd-t25': 'top-04-02008104330-e1',
  'd-b01': 'bottom-18-05216259700-e1',
  'd-b02': 'bottom-dark-barrel-jeans',
  'd-b03': 'bottom-25-04088042500-e1',
  'd-b04': 'bottom-ivory-wide-trousers',
  'd-b05': 'bottom-14-08417801401-e1',
  'd-b06': 'uq-pants-khaki',
  'd-b07': 'bottom-16-03253144055-e1',
  'd-b08': 'bottom-21-07829870104-e1',
  'd-b09': 'bottom-23-04387411800-e1',
  'd-b10': 'bottom-19-02678203914-e1',
  'd-b11': 'bottom-20-06390128800-e1',
  'd-b15': 'uq-skirt-gray',
  'd-b16': 'bottom-24-08025636800-e1',
  'd-b20': 'bottom-gradient-wide-jeans',
  'd-o01': 'outer-38-07720636800-e1',
  'd-o02': 'ff-bomber',
  'd-o03': 'uq-sunhoodie',
  'd-o04': 'outer-32-05644152724-e1',
  'd-o05': 'outer-33-05536113401-e1',
  'd-o06': 'coat-camel-wool',
  'd-o07': 'outer-36-02661132207-e1',
  'd-o09': 'outer-30-05755128700-e1',
  'd-o10': 'outer-28-02893198330-e1',
  'd-o11': 'outer-34-04192127737-e1',
  'd-o12': 'outer-29-09598224836-e1',
  'd-o13': 'outer-31-04813863712-e1',
  'd-o14': 'outer-40-03046412505-e1',
  'd-o15': 'outer-39-09598192700-e1',
  'd-d01': 'uq-dress-floral',
  'd-d02': 'dress-42-08557970800-e1',
  'd-d03': 'dress-41-07484158064-e1',
  'd-d04': 'dress-white-pleated',
  'd-d05': 'dress-pink-beaded',
  'd-d06': 'dress-navy-halter',
  'd-d07': 'dress-47-09002766803-e1',
  'd-d08': 'dress-43-06790104922-e1',
  'd-d09': 'dress-46-01758217942-e1',
  'd-d10': 'dress-51-01165140712-e1',
  'd-s01': 'ss-sneaker',
  'd-s03': 'shoes-53-15038710700-000-e1',
  'd-s05': 'shoes-brown-suede-loafers',
  'd-s11': 'shoes-63-15470710001-e1',
  'd-s12': 'shoes-54-15405810202-e1',
  'd-g01': 'ff-tote',
  'd-g03': 'bag-67-16023910800-e1',
  'd-g04': 'bag-68-16129810600-e1',
  'd-g07': 'bag-70-16134910721-e1',
  'd-g09': 'bag-74-16498810700-e1',
  'd-a01': 'ss-scarf',
  'd-a02': 'ss-bracelet',
  'd-a14': 'scarf-camel-bandana',
}

// 示例商品 id -> 图片 key（只收录「名称与图片语义确认一致」的商品）
export const PRODUCT_IMAGE_KEYS = {
  // 上装
  'p02': 'ff-tee-black',
  'p03': 'uq-tee-pink',
  'p05': 'uq-knit-charcoal',
  'p06': 'uq-tank-green',
  'p07': 'uq-tee-stripe',
  'p09': 'top-pink-linen-shirt',
  'p13': 'top-00-04174666490-e1',
  'p17': 'top-01-04805130031-e1',
  // 下装
  'p19': 'bottom-18-05216259700-e1',
  'p24': 'bottom-dark-barrel-jeans',
  'p26': 'bottom-25-04088042500-e1',
  'p28': 'bottom-gradient-wide-jeans',
  'p29': 'bottom-ivory-wide-trousers',
  'p30': 'bottom-14-08417801401-e1',
  'p31': 'uq-pants-khaki',
  'p32': 'bottom-16-03253144055-e1',
  // 外套
  'p33': 'ff-bomber',
  'p34': 'uq-sunhoodie',
  'p35': 'outer-38-07720636800-e1',
  'p36': 'coat-camel-wool',
  'p38': 'outer-32-05644152724-e1',
  'p42': 'outer-28-02893198330-e1',
  'p43': 'outer-34-04192127737-e1',
  'p44': 'outer-40-03046412505-e1',
  // 连衣裙
  'p45': 'uq-dress-floral',
  'p46': 'dress-42-08557970800-e1',
  'p48': 'dress-white-pleated',
  'p49': 'dress-pink-beaded',
  'p50': 'dress-navy-halter',
  // 鞋履
  'p53': 'ss-sneaker',
  'p55': 'shoes-53-15038710700-000-e1',
  'p57': 'shoes-brown-suede-loafers',
  'p59': 'shoes-black-loafer-side',
  'p61': 'shoes-grey-loafers',
  // 包袋
  'p65': 'ff-tote',
  'p67': 'bag-67-16023910800-e1',
  'p68': 'bag-68-16129810600-e1',
  'p70': 'bag-70-16134910721-e1',
  'p71': 'bag-74-16498810700-e1',
  // 配饰
  'p73': 'ss-scarf',
  'p74': 'ss-bracelet',
}

// 名称与图片语义不符、无真实图可对应的商品 ID：这些商品也将从目录中移除。
export const REJECTED_PRODUCT_IDS = new Set([
  'p01','p04','p08','p10','p11','p12','p14','p15','p16','p18',
  'p20','p21','p22','p23','p25','p27',
  'p37','p39','p40','p41','p47','p51','p52',
  'p54','p56','p58','p60','p62','p63','p64',
  'p66','p69','p72','p75','p76','p77','p78','p79','p80',
])

export function imagePathForDemo(id) {
  const key = DEMO_IMAGE_KEYS[id]
  return key ? IMAGE_BY_KEY[key] || '' : ''
}

export function imagePathForProduct(id) {
  const key = PRODUCT_IMAGE_KEYS[id]
  return key ? IMAGE_BY_KEY[key] || '' : ''
}
