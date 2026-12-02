// ============================================================
// Closet AI 2.0 — 原创服装图片资源库（生成清单 + 元数据）
// ------------------------------------------------------------
// 状态说明：
//   'planned'  = 已规划、尚未生成（当前全部为此状态）
//   'generated'= 已生成并落盘到 public/images/originals/
//   'reviewed' = 已人工审核，可用于演示
// 重要：
//   - 本文件只描述「应当生成什么」，不包含任何网络图片链接。
//   - 未生成的款式一律由 garmentSketch 矢量示意图兜底，绝不随机取图。
//   - prompt 为英文商品摄影描述，统一无人体/无文字/奶油白背景/3:4。
// ============================================================

export const IMAGE_STATUS = {
  PLANNED: 'planned',
  GENERATED: 'generated',
  REVIEWED: 'reviewed',
}

export const GENERATION_SPEC = {
  aspectRatio: '3:4',
  size: '1024x1365',
  background: 'warm cream / light beige / natural light grey seamless backdrop',
  lighting: 'soft diffused natural daylight, gentle shadows, even illumination',
  style: 'real e-commerce product photography, flat-lay or neatly arranged ghost-mannequin-free display',
  forbidden: [
    'no human model', 'no body', 'no hands', 'no feet', 'no mannequin body',
    'no text', 'no watermark', 'no logo', 'no price tag', 'no UI',
    'no cartoon', 'no 3D render', 'no illustration', 'no collage',
  ],
}

// 统一前缀，保证每张图描述都含完整规范。
const base = (subject, detail) =>
  `Professional fashion e-commerce product photograph of ${subject}. ${detail} ` +
  'Single garment only, displayed flat-lay or neatly folded, fully visible and not cropped. ' +
  'Warm cream / light beige seamless background, soft diffused natural daylight, subtle natural shadows, ' +
  'true-to-life color and fabric texture, sharp focus, refined editorial product photography. ' +
  'No human, no model, no body, no hands, no feet, no mannequin, no text, no watermark, no logo, ' +
  'no price tag, no cartoon, no 3D render, no illustration. Vertical 3:4 composition with even margins.'

// 菜单：每款 = [文件名, 一级分类, 细类, 颜色, 风格, 季节, 差异化描述]
const MENU = {
  tops: [
    ['tee-white-crew', '上装', 'T恤', '白', '简约', '四季', 'a classic white crew-neck short sleeve cotton t-shirt, regular fit, visible knit texture, neatly laid flat'],
    ['tee-black-oversize', '上装', 'T恤', '黑', '街头', '四季', 'an oversized black drop-shoulder heavyweight cotton t-shirt, boxy silhouette, ribbed neckline'],
    ['tee-stripe-blue', '上装', '长袖T恤', '蓝', '法式', '春秋', 'a navy and white horizontal striped long sleeve breton t-shirt, slim fit, soft jersey fabric'],
    ['tee-graphic-cream', '上装', '印花T恤', '米', '休闲', '四季', 'a cream relaxed t-shirt with a subtle abstract printed graphic, short sleeves, soft washed cotton'],
    ['shirt-white-point', '上装', '衬衫', '白', '通勤', '四季', 'a crisp white pointed-collar poplin button-down shirt, tailored fit, crisp cotton, neat placket'],
    ['shirt-blue-oxford', '上装', '衬衫', '蓝', '学院', '春秋', 'a light blue oxford cloth button-down shirt, button-down collar, relaxed fit, woven texture'],
    ['shirt-check-red', '上装', '条纹衬衫', '红', '复古', '秋冬', 'a red and black buffalo check flannel shirt, relaxed fit, brushed flannel texture, chest pocket'],
    ['shirt-stripe-pink', '上装', '条纹衬衫', '粉', '韩系', '春秋', 'a pale pink fine vertical striped blouse, soft collar, loose fit, lightweight chiffon-like fabric'],
    ['shirt-linen-beige', '上装', '衬衫', '米', '简约', '春夏', 'a beige linen open-collar shirt, relaxed oversized fit, natural linen slub texture, rolled sleeves'],
    ['knit-oat-crew', '上装', '针织衫', '米', '温柔', '秋冬', 'an oatmeal fine-gauge crew neck knit sweater, regular fit, smooth ribbed cuffs and hem'],
    ['knit-burgundy-cable', '上装', '毛衣', '红', '复古', '冬', 'a burgundy chunky cable-knit sweater, thick wool texture, raised braided patterns, crew neck'],
    ['knit-moss-turtleneck', '上装', '毛衣', '绿', '简约', '秋冬', 'a moss green fine wool turtleneck sweater, slim fit, soft drape, foldover high neck'],
    ['hoodie-grey', '上装', '卫衣', '灰', '休闲', '秋冬', 'a heather grey pullover hoodie with drawstrings and front pocket, medium weight fleece'],
    ['hoodie-cream-zip', '上装', '连帽卫衣', '米', '运动', '春秋', 'a cream zip-up hooded sweatshirt, laid flat open, ribbed cuffs, brushed interior'],
    ['tank-white-rib', '上装', '背心', '白', '基础', '夏', 'a white ribbed cotton tank top, scoop neckline, slim fit, visible vertical rib texture'],
    ['camisole-black', '上装', '吊带', '黑', '法式', '夏', 'a black satin camisole with delicate adjustable straps, soft sheen, relaxed drape'],
    ['polo-khaki', '上装', 'Polo衫', '卡其', '学院', '春夏', 'a khaki short sleeve polo shirt, flat knit collar, three buttons, pique cotton texture'],
    ['crop-white-tee', '上装', '短款上衣', '白', '韩系', '夏', 'a white cropped short sleeve t-shirt, high crew neck, boxy cut, ends above the waist'],
    ['top-asymmetric-grey', '上装', '设计感上衣', '灰', '中性', '四季', 'a grey asymmetric one-shoulder design top, clean lines, structured drape, modern minimalist'],
    ['blouse-cream-puff', '上装', '设计感上衣', '米', '温柔', '春秋', 'a cream blouse with softly puffed sleeves and a rounded neckline, lightweight fabric, romantic detail'],
    ['cardigan-brick', '上装', '针织开衫', '棕', '复古', '春秋', 'a brick brown button-front knitted cardigan, V-neck, ribbed hem, medium gauge wool'],
    ['top-silk-champagne', '上装', '吊带', '米', '通勤', '春夏', 'a champagne silk sleeveless blouse, subtle sheen, fluid drape, refined minimalist cut'],
  ],
  bottoms: [
    ['jeans-straight-light', '下装', '直筒牛仔裤', '蓝', '休闲', '四季', 'light wash straight-leg denim jeans, classic five-pocket, clean hem, laid flat straight'],
    ['jeans-wide-dark', '下装', '阔腿牛仔裤', '蓝', '复古', '四季', 'dark indigo wide-leg denim trousers, high waist, flowing wide legs, subtle fading'],
    ['jeans-flare-black', '下装', '微喇牛仔裤', '黑', '法式', '秋冬', 'black slightly flared denim jeans, mid-rise, hem flares gently, smooth dark wash'],
    ['trousers-beige-suit', '下装', '西装裤', '米', '通勤', '四季', 'beige tailored suit trousers, sharp crease, straight leg, smooth wool-blend fabric'],
    ['pants-khaki-wide', '下装', '阔腿裤', '卡其', '简约', '春秋', 'khaki wide-leg casual trousers, high waist, relaxed drape, cotton twill texture'],
    ['pants-grey-sweat', '下装', '运动裤', '灰', '运动', '秋冬', 'heather grey elastic waist sweatpants, tapered legs, soft fleece, ribbed cuffs'],
    ['pants-olive-cargo', '下装', '工装裤', '绿', '街头', '春秋', 'olive green cargo pants, side utility pockets, straight legs, durable cotton fabric'],
    ['shorts-denim-blue', '下装', '短裤', '蓝', '休闲', '夏', 'medium blue denim shorts, high waist, clean cut-off hem, five-pocket styling'],
    ['skirt-pleated-grey', '下装', '百褶裙', '灰', '学院', '春秋', 'grey accordion pleated midi skirt, evenly pressed pleats, fluid fall, neatly arranged'],
    ['skirt-a-black', '下装', 'A字裙', '黑', '简约', '四季', 'black A-line mini skirt, clean structured silhouette, smooth matte fabric'],
    ['skirt-straight-beige', '下装', '直筒裙', '米', '通勤', '四季', 'beige straight midi pencil skirt, knee length, clean seam, subtle stretch fabric'],
    ['skirt-denim-blue', '下装', '牛仔裙', '蓝', '复古', '夏', 'light blue denim A-line skirt, front button placket, classic denim stitching'],
    ['skirt-floral-long', '下装', '半身长裙', '粉', '温柔', '春夏', 'soft floral printed long chiffon skirt, delicate small-scale pattern, flowing drape'],
    ['skirt-mini-black', '下装', '短裙', '黑', '法式', '秋冬', 'black mini skirt with subtle front slit, clean tailored finish, smooth fabric'],
    ['pants-white-linen', '下装', '阔腿裤', '白', '简约', '夏', 'white linen wide-leg trousers, airy drape, natural slub texture, relaxed fit'],
    ['pants-brown-cord', '下装', '休闲裤', '棕', '复古', '秋冬', 'brown corduroy straight trousers, visible corduroy ridges, high waist, warm tone'],
    ['skirt-check-pleat', '下装', '百褶裙', '蓝', '学院', '秋冬', 'navy and beige checked pleated skirt, classic school-inspired pattern, pressed pleats'],
    ['pants-black-skinny', '下装', '西装裤', '黑', '中性', '四季', 'black slim-fit tailored trousers, clean tapered leg, smooth matte finish'],
  ],
  outers: [
    ['blazer-beige', '外套', '西装外套', '米', '通勤', '春秋', 'beige single-breasted tailored blazer, notched lapel, structured shoulder, two buttons'],
    ['blazer-black-oversize', '外套', '西装外套', '黑', '中性', '秋冬', 'oversized black blazer, relaxed drop shoulder, clean lapel, fluid drape'],
    ['denim-jacket-light', '外套', '牛仔外套', '蓝', '休闲', '春秋', 'light wash denim jacket, classic collar, button front, chest pockets, laid flat'],
    ['trench-camel', '外套', '风衣', '卡其', '法式', '春秋', 'camel classic double-breasted trench coat, belted waist, long length, smooth gabardine'],
    ['leather-jacket-black', '外套', '皮衣', '黑', '街头', '秋冬', 'black leather biker jacket, asymmetric zip, notched lapel, subtle leather sheen'],
    ['bomber-olive', '外套', '夹克', '绿', '中性', '春秋', 'olive green bomber jacket, ribbed cuffs and hem, front zip, compact clean shape'],
    ['cardigan-oat-long', '外套', '针织开衫', '米', '温柔', '秋冬', 'oatmeal long knitted cardigan, open front, dropped shoulders, soft chunky knit'],
    ['coat-grey-wool', '外套', '大衣', '灰', '简约', '冬', 'heather grey wool long coat, clean notched lapel, straight cut, refined minimalism'],
    ['puffer-white', '外套', '羽绒服', '白', '运动', '冬', 'white lightweight puffer jacket, horizontal quilting, high collar, clean shape'],
    ['padded-khaki', '外套', '棉服', '卡其', '休闲', '冬', 'khaki padded jacket, subtle quilting, stand collar, matte cotton shell'],
    ['jacket-crop-denim', '外套', '短款外套', '蓝', '韩系', '春秋', 'cropped blue denim jacket, short boxy cut, button front, vintage wash'],
    ['varsity-navy', '外套', '棒球服', '海军', '学院', '春秋', 'navy varsity jacket with contrasting sleeves, snap buttons, ribbed trim'],
    ['suede-brown-jacket', '外套', '夹克', '棕', '复古', '秋冬', 'brown suede trucker jacket, pointed collar, button front, matte suede texture'],
    ['coat-cream-wool', '外套', '大衣', '米', '温柔', '冬', 'cream wool blend coat, softly structured, wide lapel, knee length'],
    ['parka-olive', '外套', '休闲外套', '绿', '中性', '冬', 'olive green utility parka, drawstring waist, multiple pockets, matte finish'],
  ],
  dresses: [
    ['dress-floral-tea', '连衣裙', '茶歇裙', '粉', '法式', '春夏', 'floral printed tea dress, V-neck, button front, soft flowing skirt, delicate small flowers'],
    ['dress-knit-black', '连衣裙', '针织裙', '黑', '简约', '秋冬', 'black ribbed knit midi dress, body-skimming silhouette, long sleeves, fine knit texture'],
    ['dress-shirt-white', '连衣裙', '衬衫裙', '白', '通勤', '春夏', 'white cotton shirt dress, pointed collar, button front, belted waist, knee length'],
    ['dress-slip-satin', '连衣裙', '吊带裙', '米', '法式', '夏', 'champagne satin slip dress, thin straps, cowl neckline, fluid drape and soft sheen'],
    ['dress-a-beige', '连衣裙', 'A字连衣裙', '米', '简约', '四季', 'beige A-line midi dress, clean fitted bodice, flared skirt, smooth fabric'],
    ['dress-polka-navy', '连衣裙', '法式连衣裙', '海军', '法式', '春夏', 'navy polka dot midi dress, square neckline, puff sleeves, retro print'],
    ['dress-solid-grey', '连衣裙', '简约纯色连衣裙', '灰', '中性', '四季', 'solid heather grey minimalist shift dress, clean seams, straight cut, knee length'],
    ['dress-denim-blue', '连衣裙', '休闲连衣裙', '蓝', '休闲', '夏', 'blue denim shirt dress, short sleeves, front buttons, casual washed denim'],
    ['dress-rib-cream', '连衣裙', '针织裙', '米', '温柔', '秋冬', 'cream ribbed knit sweater dress, turtleneck, long sleeves, soft thick knit'],
    ['dress-square-green', '连衣裙', 'A字连衣裙', '绿', '法式', '春夏', 'sage green square-neck midi dress, short puff sleeves, structured bodice'],
    ['dress-pink-tulle', '连衣裙', '吊带裙', '粉', '温柔', '夏', 'soft pink layered midi dress, lightweight fabric, gentle volume, romantic feel'],
    ['dress-check-wool', '连衣裙', '简约纯色连衣裙', '棕', '复古', '秋冬', 'brown checked wool midi dress, long sleeves, tailored fit, subtle plaid pattern'],
  ],
  shoes: [
    ['sneaker-white-clean', '鞋', '运动鞋', '白', '简约', '四季', 'a pair of clean white leather low-top sneakers, side profile, minimal branding-free design'],
    ['sneaker-black-canvas', '鞋', '帆布鞋', '黑', '休闲', '四季', 'a pair of black canvas low-top sneakers, rubber sole, classic lace-up, laid side by side'],
    ['sneaker-grey-retro', '鞋', '德训鞋', '灰', '复古', '春秋', 'a pair of grey retro training sneakers, suede and leather panels, slim sole'],
    ['loafer-brown-leather', '鞋', '乐福鞋', '棕', '学院', '四季', 'a pair of brown leather penny loafers, polished finish, low profile, arranged neatly'],
    ['shoe-black-derby', '鞋', '休闲皮鞋', '黑', '通勤', '四季', 'a pair of black leather derby shoes, clean cap toe, smooth polished leather'],
    ['boot-black-ankle', '鞋', '短靴', '黑', '中性', '秋冬', 'a pair of black leather ankle boots, block heel, side zip, sleek silhouette'],
    ['boot-brown-tall', '鞋', '长靴', '棕', '法式', '冬', 'a pair of brown knee-high leather boots, flat sole, smooth finish, standing upright'],
    ['sandal-beige', '鞋', '凉鞋', '米', '简约', '夏', 'a pair of beige minimalist flat sandals, thin straps, neutral tone, laid flat'],
    ['flat-pink-ballet', '鞋', '芭蕾平底鞋', '粉', '温柔', '春夏', 'a pair of soft pink ballet flats, rounded toe, slender fit, delicate bow detail'],
    ['shoe-maryjane-black', '鞋', '玛丽珍鞋', '黑', '法式', '春秋', 'a pair of black Mary Jane shoes with a single strap, rounded toe, low heel'],
    ['boot-chestnut-chelsea', '鞋', '短靴', '棕', '复古', '秋冬', 'a pair of chestnut Chelsea boots, elastic side panels, low block heel'],
    ['sneaker-white-chunky', '鞋', '运动鞋', '白', '街头', '四季', 'a pair of white chunky-soled sneakers, modern silhouette, thick sole, clean design'],
    ['heel-black-stiletto', '鞋', '高跟鞋', '黑', '通勤', '四季', 'a pair of black pointed-toe stiletto heels, sleek profile, matte finish'],
    ['sandal-brown-slide', '鞋', '凉鞋', '棕', '休闲', '夏', 'a pair of brown leather slide sandals, wide strap, flat sole, relaxed style'],
    ['flats-cream-point', '鞋', '芭蕾平底鞋', '米', '温柔', '春夏', 'a pair of cream pointed-toe flat shoes, soft leather, minimal elegant shape'],
  ],
  bags: [
    ['bag-tote-canvas', '包', '托特包', '米', '简约', '四季', 'a natural canvas tote bag, open top, two handles, upright, clean minimal shape'],
    ['bag-shoulder-black', '包', '腋下包', '黑', '法式', '四季', 'a small black shoulder bag, structured rectangular shape, short strap, smooth leather'],
    ['bag-crossbody-beige', '包', '斜挎包', '米', '通勤', '四季', 'a beige leather crossbody bag, flap closure, long strap, compact size'],
    ['bag-bucket-brown', '包', '水桶包', '棕', '复古', '秋冬', 'a brown leather bucket bag, drawstring top, curved silhouette, matte finish'],
    ['bag-backpack-navy', '包', '双肩包', '海军', '学院', '四季', 'a navy canvas backpack, clean rectangular shape, padded straps, front pocket'],
    ['bag-handle-red', '包', '手提包', '红', '法式', '秋冬', 'a burgundy structured top-handle handbag, short handle, polished leather, refined shape'],
    ['bag-mini-black', '包', '小型通勤包', '黑', '中性', '四季', 'a black mini box bag, crisp structured silhouette, short strap, glossy finish'],
    ['bag-chain-cream', '包', '单肩包', '米', '温柔', '春夏', 'a cream chain-strap shoulder bag, soft rounded shape, gentle leather sheen'],
    ['bag-canvas-olive', '包', '帆布包', '绿', '休闲', '四季', 'an olive green canvas shoulder tote, sturdy fabric, simple open design'],
    ['bag-tote-leather', '包', '托特包', '棕', '通勤', '四季', 'a brown leather tote bag, large rectangular shape, double handles, smooth grain'],
    ['bag-crossbody-black', '包', '斜挎包', '黑', '街头', '四季', 'a black nylon crossbody bag, compact sporty shape, adjustable strap, matte finish'],
    ['bag-handle-cream', '包', '手提包', '米', '简约', '春夏', 'a cream structured top-handle bag, clean trapezoid shape, subtle texture'],
  ],
  accessories: [
    ['belt-brown-leather', '配饰', '腰带', '棕', '复古', '四季', 'a brown leather belt, coiled neatly, simple metal buckle, visible grain texture'],
    ['cap-beige-baseball', '配饰', '棒球帽', '米', '休闲', '四季', 'a beige cotton baseball cap, curved brim, six-panel structure, clean front'],
    ['beret-black', '配饰', '贝雷帽', '黑', '法式', '秋冬', 'a black wool beret, soft round shape, matte texture, laid flat'],
    ['bucket-hat-khaki', '配饰', '渔夫帽', '卡其', '休闲', '春夏', 'a khaki cotton bucket hat, wide downward brim, soft structure'],
    ['scarf-grey-wool', '配饰', '围巾', '灰', '简约', '冬', 'a grey wool scarf, softly folded, fine woven texture, clean edges'],
    ['scarf-silk-print', '配饰', '围巾', '粉', '法式', '春秋', 'a silk twill scarf with delicate tiny print, softly arranged, light sheen'],
    ['necklace-pearl', '配饰', '项链', '白', '温柔', '四季', 'a single strand pearl necklace, evenly sized pearls, laid in a soft curve'],
    ['earrings-gold-hoop', '配饰', '耳环', '黄', '法式', '四季', 'a pair of small gold hoop earrings, polished finish, simple circular shape'],
    ['ring-silver-minimal', '配饰', '戒指', '银', '中性', '四季', 'a minimal silver band ring, smooth polished surface, clean circle'],
    ['sunglasses-black', '配饰', '眼镜', '黑', '法式', '夏', 'a pair of classic black cat-eye sunglasses, dark lenses, glossy frame'],
    ['hairclip-tortoise', '配饰', '发夹', '棕', '复古', '四季', 'a tortoiseshell acetate hair claw clip, glossy pattern, simple shape'],
    ['headband-cream', '配饰', '发箍', '米', '温柔', '四季', 'a cream fabric padded headband, soft texture, simple arched shape'],
    ['watch-silver', '配饰', '手表', '银', '通勤', '四季', 'a silver minimalist wristwatch, thin strap, clean round dial'],
    ['bracelet-gold-chain', '配饰', '手链', '黄', '简约', '四季', 'a delicate gold chain bracelet, fine links, laid in a gentle curve'],
    ['socks-white-rib', '配饰', '袜子', '白', '学院', '四季', 'a pair of white ribbed crew socks, neatly folded, soft cotton knit'],
    ['beanie-olive', '配饰', '贝雷帽', '绿', '中性', '冬', 'an olive ribbed knit beanie, soft fold, fine knit texture'],
  ],
}

// 展平为带完整元数据的清单
export const ORIGINAL_IMAGES = Object.values(MENU).flat().map(
  ([slug, category, subCategory, color, style, season, description]) => ({
    id: `orig-${slug}`,
    file: `${slug}.jpg`,
    path: `/images/originals/${slug}.jpg`,
    category,
    subCategory,
    color,
    style,
    season,
    aspectRatio: GENERATION_SPEC.aspectRatio,
    source: 'original-generation',
    license: 'Closet AI 原创生成 · 课堂原型演示使用',
    status: IMAGE_STATUS.PLANNED,
    prompt: base(`${subCategory} (${color})`, description),
  }),
)

export const ORIGINAL_BY_ID = Object.fromEntries(ORIGINAL_IMAGES.map((image) => [image.id, image]))

export function originalStatusSummary() {
  const byCategory = {}
  const byStatus = {}
  ORIGINAL_IMAGES.forEach((image) => {
    byCategory[image.category] = (byCategory[image.category] || 0) + 1
    byStatus[image.status] = (byStatus[image.status] || 0) + 1
  })
  return { total: ORIGINAL_IMAGES.length, byCategory, byStatus }
}

// 建议关联：清单中的款式可对应到衣橱/商品中的哪些条目。
// 仅在对应图片状态变为 generated/reviewed 后才生效，当前不会影响任何已有衣物。
export const SUGGESTED_LINKS = {
  'orig-tee-white-crew': ['d-t01', 'p01'],
  'orig-tee-black-oversize': ['d-t02', 'p02'],
  'orig-shirt-white-point': ['d-t04', 'p05'],
  'orig-knit-oat-crew': ['uq-knit-charcoal', 'p10'],
  'orig-jeans-straight-light': ['d-b01', 'p20'],
  'orig-trousers-beige-suit': ['d-b04', 'p23'],
  'orig-blazer-beige': ['d-o01', 'p40'],
  'orig-trench-camel': ['d-o04', 'p43'],
  'orig-dress-floral-tea': ['d-d01', 'p55'],
  'orig-sneaker-white-clean': ['d-s01', 'p65'],
  'orig-loafer-brown-leather': ['d-s04', 'p68'],
  'orig-bag-tote-canvas': ['d-g01', 'p72'],
  'orig-scarf-grey-wool': ['d-a04', 'p78'],
  'orig-necklace-pearl': ['d-a06', 'p80'],
}
