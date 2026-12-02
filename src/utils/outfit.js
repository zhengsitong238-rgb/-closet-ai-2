import { OUTFIT_SLOTS } from '../data/constants.js'

// 规则算法（不是真实 AI）：所有单品只来自用户衣橱，绝不虚构。
// 目标：每次生成 3-5 套在品类、颜色、风格、版型、层次上都明显不同的方案。
// 评分维度：场景/风格/季节/天气匹配 + 色彩协调 + 版型呼应 + 材质季节 + 层次完整 + 穿着新鲜度。

const NEUTRAL_COLORS = ['白', '米', '灰', '黑', '卡其', '棕', '海军', '橄榄']
const WARM_COLORS = ['驼', '棕', '橄榄', '卡其', '红', '黄', '米']
const COOL_COLORS = ['蓝', '海军', '灰', '绿', '紫', '银']

const OCCASION_NOTES = {
  上课: '方便从教室走到食堂，不需要中途换衣服。',
  日常出行: '轻松好走，适合一天的随机安排。',
  通勤: '线条干净，颜色收住，路上和室内都合适。',
  面试: '把重点放在合身与整洁上，整体颜色尽量不超过三种。',
  约会: '在基础款里留一点柔和感，看起来舒服不刻意。',
  聚会: '基础单品里挑一件有记忆点的就够了。',
  运动: '优先保证活动方便，鞋子承重，其余从简。',
  旅行: '考虑走路与温差，层叠单品比单件更实用。',
}

const STYLE_NOTES = {
  简约: '用基础版型和中性色把整体收干净。',
  韩系: '浅色与宽松线条叠加，留一点呼吸感。',
  复古: '用棕色、卡其、牛仔质感带出旧照片的氛围。',
  休闲: '穿起来放松，单品之间不强调正式感。',
  通勤: '衬衫、直筒裤和外套是最稳的组合。',
  温柔: '米白与浅色针织能让线条变柔和。',
  法式: '用简单的基础款配一个有细节的重点单品。',
  中性: '减少装饰，用黑白灰与利落剪裁完成搭配。',
  运动: '把舒适度放在第一位，鞋和上衣互相呼应。',
  学院: '衬衫、百褶裙与乐福鞋带出清爽书卷气。',
  街头: '用一件宽松单品和球鞋定下松弛的调子。',
}

const WEATHER_NOTES = {
  晴: '',
  阴: '天气偏阴，层次可以稍微多一点，',
  雨: '下雨天优先好走的鞋，',
  冷: '天气冷，外套和保暖单品更合适，',
  热: '天气热，尽量穿得轻薄透气，',
}

const PREFERENCE_NOTES = {
  balanced: '',
  relaxed: '按宽松舒适的偏好选了版型和好走的鞋，',
  sharp: '按利落合身的偏好收了线条，',
  layers: '按层次叠穿的偏好加了外套，',
  monochrome: '按同色系偏好把颜色收拢，',
}

const SEASON_HINT = {
  春: '适合春天',
  夏: '适合夏天',
  秋: '适合秋天',
  冬: '适合冬天',
  四季: '',
}

const PLAN_TITLES = ['清爽日常', '稳妥首选', '柔和一点', '层次感', '一点态度']

function tagsOf(item) {
  if (Array.isArray(item?.style)) return item.style
  if (typeof item?.style === 'string') return [item.style]
  return []
}

function occasionsOf(item) {
  if (Array.isArray(item?.occasions)) return item.occasions
  if (Array.isArray(item?.scene)) return item.scene
  return []
}

function seasonsOf(item) {
  if (Array.isArray(item?.season)) return item.season
  return item?.season ? [item.season] : ['四季']
}

function seasonIncludes(item, season) {
  if (!season || season === '四季') return true
  return seasonsOf(item).some((value) => value === season || value === '四季' || value.includes(season))
}

function daysSinceWorn(item) {
  if (!item?.lastWorn) return 0
  const time = new Date(item.lastWorn).getTime()
  if (Number.isNaN(time)) return 0
  return Math.max(0, Math.floor((Date.now() - time) / 86400000))
}

// 版型：用于上下装比例与偏好匹配。
function fitOf(item) {
  const text = `${item?.subCategory || ''}${item?.name || ''}${item?.note || ''}`
  if (/宽松|oversize|Oversize|阔腿|落肩|廓形|bf风|直筒/.test(text)) return 'loose'
  if (/修身|紧身|包臀|铅笔|收腰/.test(text)) return 'slim'
  return 'regular'
}

// 材质/厚度：用于季节与天气判断。
function materialOf(item) {
  const text = `${item?.subCategory || ''}${item?.name || ''}${item?.note || ''}`
  if (/羽绒|棉服|皮草|羊羔绒|羊毛|羊绒|大衣/.test(text)) return 'warm'
  if (/针织|毛衣/.test(text)) return 'knit'
  if (/亚麻|雪纺|真丝|吊带|短裤/.test(text)) return 'light'
  if (/麂皮|翻毛|帆布|canvas/.test(text)) return 'delicate'
  if (/牛仔|denim/.test(text)) return 'denim'
  if (/皮革|皮衣|漆皮/.test(text)) return 'leather'
  return 'regular'
}

function colorFamily(color) {
  if (!color) return ''
  if (NEUTRAL_COLORS.includes(color)) return 'neutral'
  if (WARM_COLORS.includes(color)) return 'warm'
  if (COOL_COLORS.includes(color)) return 'cool'
  return 'accent'
}

// 天气/季节/场景的硬约束：明显不匹配的直接排除，而不是只扣一点分。
function hardReject(item, ctx = {}) {
  const sub = item?.subCategory || ''
  const name = item?.name || ''
  const material = materialOf(item)
  const { weather = '', season = '', occasion = '' } = ctx

  if (!seasonIncludes(item, season)) return true

  if (weather === '冷' && /凉鞋|拖鞋|短裤|吊带|背心/.test(sub + name)) return true
  if (weather === '热' && (material === 'warm' || /羽绒服|棉服|皮草|厚大衣/.test(sub + name))) return true
  if (weather === '雨' && (material === 'delicate' || /高跟鞋|帆布鞋|芭蕾/.test(sub))) return true

  if (occasion === '面试' && /运动鞋|短裤|卫衣|棒球帽|拖鞋|凉鞋/.test(sub)) return true
  if (occasion === '运动' && /高跟鞋|皮鞋|西装外套|皮草/.test(sub + name)) return true
  if (occasion === '通勤' && /拖鞋|睡衣|运动短裤/.test(sub)) return true
  return false
}

function seasonScore(item, ctx = {}) {
  const { weather = '', season = '' } = ctx
  const seasons = seasonsOf(item)
  let score = 0
  if (season && season !== '四季') {
    if (seasons.includes(season)) score += 2.5
    else if (seasons.includes('四季')) score += 1
  }
  if (weather === '冷' || weather === '冬') {
    const material = materialOf(item)
    if (material === 'warm' || material === 'knit') score += 2.5
    else if (material === 'light') score -= 3
  } else if (weather === '热' || weather === '夏') {
    const material = materialOf(item)
    if (material === 'light') score += 2.5
    else if (material === 'warm') score -= 3
  } else if (seasons.includes('四季')) {
    score += 0.5
  }
  return score
}

export function scoreItem(item, occasion, style, opts = {}) {
  if (!item) return -999
  if (hardReject(item, opts)) return -999
  const tags = tagsOf(item)
  const sub = item.subCategory || ''
  let score = 0

  if (tags.includes(style)) score += 5
  if (occasionsOf(item).includes(occasion)) score += 2.5
  if (tags.includes('简约')) score += 0.5

  if (occasion === '面试' || occasion === '通勤') {
    if (['衬衫', '西装裤', '西装外套', '皮鞋', '乐福鞋', '半身裙', '手表'].includes(sub)) score += 3
    if (['卫衣', '运动鞋', '短裤', '棒球帽'].includes(sub)) score -= 2.5
  } else if (occasion === '运动') {
    if (['运动鞋', '卫衣', 'T恤', '短裤', '背心', '运动裤'].includes(sub)) score += 3
    if (['皮鞋', '西装外套', '乐福鞋', '高跟鞋'].includes(sub)) score -= 2.5
  } else if (occasion === '约会' || occasion === '聚会') {
    if (['针织衫', '半身裙', '项链', '连衣裙', '靴子', '耳环'].includes(sub)) score += 2.5
  } else if (occasion === '上课') {
    if (['T恤', '牛仔裤', '运动鞋', '卫衣', '双肩包', '百褶裙'].includes(sub)) score += 2
  } else if (occasion === '旅行') {
    if (['休闲裤', '运动鞋', '帆布鞋', '双肩包', '棒球帽', '衬衫'].includes(sub)) score += 2
  }

  if (NEUTRAL_COLORS.includes(item.color)) score += 1
  score += seasonScore(item, opts)

  const preference = opts.preference || 'balanced'
  if (preference === 'relaxed') {
    if (fitOf(item) === 'loose') score += 2
    if (['运动鞋', '帆布鞋', '德训鞋', '休闲裤'].includes(sub)) score += 1.5
  } else if (preference === 'sharp') {
    if (fitOf(item) === 'slim') score += 2
    if (['衬衫', '西装外套', '西装裤', '乐福鞋', '直筒裙'].includes(sub)) score += 1.5
    if (fitOf(item) === 'loose') score -= 1
  } else if (preference === 'layers') {
    if (['西装外套', '针织开衫', '风衣', '大衣', '夹克', '牛仔外套'].includes(sub)) score += 2
    if (['围巾', '项链', '腰带'].includes(sub)) score += 1
  } else if (preference === 'monochrome') {
    if (colorFamily(item.color) === 'neutral') score += 1.5
  }

  score += Math.min(1.2, daysSinceWorn(item) / 40)
  if (opts.avoidId === item.id) score -= 100
  // 跨套重复惩罚：同一单品在已生成的方案里出现越多，越不容易再被选中。
  if (opts.usedCounts && opts.usedCounts[item.id]) score -= opts.usedCounts[item.id] * 2.5
  return score
}

export function itemsForSlot(wardrobe, slotKey) {
  const slot = OUTFIT_SLOTS.find((entry) => entry.key === slotKey)
  if (!slot) return []
  return (Array.isArray(wardrobe) ? wardrobe : []).filter((item) =>
    slot.categories.includes(item.category),
  )
}

function sortedForSlot(wardrobe, slot, ctx = {}) {
  return [...itemsForSlot(wardrobe, slot.key)]
    .filter((item) => !hardReject(item, ctx))
    .sort((a, b) => scoreItem(b, ctx.occasion, ctx.style, ctx) - scoreItem(a, ctx.occasion, ctx.style, ctx))
}

function pickVariant(sorted, offset, avoidIds) {
  if (!sorted.length) return null
  for (let step = 0; step < sorted.length; step += 1) {
    const candidate = sorted[(offset + step) % sorted.length]
    if (!avoidIds.has(candidate.id)) return candidate
  }
  return sorted[offset % sorted.length]
}

function describeColors(pieces) {
  const named = pieces.filter((piece) => piece.item).slice(0, 3).map((piece) => piece.item)
  if (named.length < 2) return '先用现有单品搭出基础轮廓，'
  const colors = [...new Set(named.map((item) => item.color).filter(Boolean))]
  if (colors.length === 1) return `以${colors[0]}色贯穿整体，`
  if (colors.every((color) => NEUTRAL_COLORS.includes(color))) {
    return `${colors.slice(0, 3).join('、')}都是低饱和的中性色，放在一起很稳，`
  }
  if (colors.length >= 3 && !colors.every((color) => NEUTRAL_COLORS.includes(color))) {
    return `${colors.slice(0, 3).join('、')}颜色偏多，用一件中性色单品压住了，`
  }
  return `${colors.slice(0, 3).join('与')}形成层次，`
}

function colorHarmony(pieces) {
  const items = pieces.filter((piece) => piece.item).map((piece) => piece.item)
  if (items.length < 2) return 0
  const colors = items.map((item) => item.color).filter(Boolean)
  const families = colors.map(colorFamily)
  let score = 0
  const neutralCount = families.filter((f) => f === 'neutral').length
  if (neutralCount >= Math.ceil(items.length / 2)) score += 3 // 中性色主导，稳
  if (new Set(families).size === 1) score += 2 // 同色系
  if (new Set(colors).size > 3) score -= 2 // 颜色过多
  const accentCount = families.filter((f) => f === 'accent').length
  if (accentCount >= 2) score -= 2 // 两个以上抢眼色
  return score
}

function fitHarmony(pieces) {
  const top = pieces.find((piece) => piece.key === 'top' && piece.item)?.item
  const bottom = pieces.find((piece) => piece.key === 'bottom' && piece.item)?.item
  const dress = pieces.find((piece) => piece.key === 'dress' && piece.item)?.item
  if (dress) return 1 // 连衣裙自带比例
  if (!top || !bottom) return 0
  const topFit = fitOf(top)
  const bottomFit = fitOf(bottom)
  if (topFit === 'loose' && bottomFit === 'slim') return 2.5 // 上宽下窄
  if (topFit === 'slim' && bottomFit === 'loose') return 2.5 // 上窄下宽
  if (topFit === bottomFit) return 0.5 // 同版型略平
  return 1.5
}

function layerScore(pieces, preference) {
  const hasOuter = pieces.some((piece) => piece.key === 'outer' && piece.item)
  const hasMain = pieces.some((piece) => ['top', 'dress'].includes(piece.key) && piece.item)
  const hasBottom = pieces.some((piece) => piece.key === 'bottom' && piece.item)
  let score = hasMain && hasBottom ? 1.5 : 0
  if (hasOuter) score += preference === 'layers' ? 3 : 1.5
  return score
}

function makeReason(pieces, occasion, style, incomplete, ctx = {}) {
  const named = pieces.filter((piece) => piece.item)
  if (!named.length) return '衣橱里还没有可以搭配的单品，先去添加几件吧。'
  const main = named.slice(0, 2).map((piece) => piece.item.name).join('和')
  const hasDress = pieces.some((piece) => piece.key === 'dress' && piece.item)
  const structure = hasDress ? '连衣裙作为主体，' : `${main}作为主体，`
  const harmony = colorHarmony(pieces) >= 3 ? '颜色收得很干净，' : ''
  const fit = fitHarmony(pieces) >= 2 ? '上下装松紧错开有比例，' : ''
  const tail = `${fit}${harmony}${describeColors(pieces)}${WEATHER_NOTES[ctx.weather] || ''}${OCCASION_NOTES[occasion] || '适合日常。'}${STYLE_NOTES[style] || ''}${PREFERENCE_NOTES[ctx.preference] || ''}`
  return incomplete ? `${structure}${tail}补齐缺口后，这套会更完整。` : `${structure}${tail}`
}

function makePlan(pieces, occasion, style, index, ctx = {}) {
  const idPrefix = ctx.idPrefix || 'plan'
  const gaps = pieces
    .filter((piece) => !piece.item && piece.key !== 'dress')
    .map((piece) => ({ key: piece.key, label: piece.label, required: piece.required }))
  const picked = pieces.filter((piece) => piece.item)
  const dress = pieces.find((piece) => piece.key === 'dress' && piece.item)
  const seasons = [...new Set(picked.map((piece) => seasonsOf(piece.item)[0]).filter(Boolean))]
  const ctxForReason = { weather: ctx.weather, preference: ctx.preference }
  return {
    id: `${idPrefix}-${occasion}-${style}-${index}`,
    title: PLAN_TITLES[index % PLAN_TITLES.length],
    occasion,
    style,
    weather: ctx.weather || '',
    season: ctx.season || '四季',
    preference: ctx.preference || 'balanced',
    reason: makeReason(pieces, occasion, style, gaps.length > 0, ctxForReason),
    gaps,
    pieces,
    items: picked.map((piece) => piece.item),
    baseType: dress ? 'dress' : 'separates',
    itemSeason: seasons[0] || '四季',
    seasonNote: seasons.map((s) => SEASON_HINT[s]).filter(Boolean).join('、'),
    harmony: colorHarmony(pieces) + fitHarmony(pieces) + layerScore(pieces, ctx.preference || 'balanced'),
    score: picked.reduce(
      (sum, piece) => sum + scoreItem(piece.item, occasion, style, ctx),
      0,
    ),
    incomplete: gaps.length > 0,
  }
}

function signatureOf(pieces) {
  return pieces.map((piece) => (piece.item ? `${piece.key}:${piece.item.id}` : `${piece.key}:-`)).join('|')
}

export function checkWardrobeReadiness(wardrobe, ctx = {}) {
  const missing = OUTFIT_SLOTS.filter(
    (slot) => slot.required && sortedForSlot(wardrobe, slot, ctx).length === 0,
  )
  return { ready: missing.length === 0, missing }
}

// 兼容旧签名：buildOutfitPlans(wardrobe, occasion, style, count, seed, weather, season, preference)
export function buildOutfitPlans(
  wardrobe,
  occasion = '上课',
  style = '简约',
  count = 4,
  seed = 0,
  weather = '',
  season = '四季',
  preference = 'balanced',
) {
  const items = Array.isArray(wardrobe) ? wardrobe : []
  const ctx = { occasion, style, weather, season, preference }
  const readiness = checkWardrobeReadiness(items, ctx)
  if (!readiness.ready) return { plans: [], missing: readiness.missing, ready: false }

  const tops = sortedForSlot(items, OUTFIT_SLOTS[0], ctx)
  const dresses = sortedForSlot(items, OUTFIT_SLOTS[1], ctx)
  const bottoms = sortedForSlot(items, OUTFIT_SLOTS[2], ctx)
  const outer = sortedForSlot(items, OUTFIT_SLOTS[3], ctx)
  const shoes = sortedForSlot(items, OUTFIT_SLOTS[4], ctx)
  const bag = sortedForSlot(items, OUTFIT_SLOTS[5], ctx)
  const accessory = sortedForSlot(items, OUTFIT_SLOTS[6], ctx)

  const plans = []
  const signatures = new Set()
  const usedCounts = {}
  const wanted = Math.max(3, Math.min(5, Number(count) || 4))
  const total = wanted * 16

  for (let index = 0; index < total && plans.length < wanted; index += 1) {
    // 连衣裙主体、上装下装主体交替；同时错开外套/配饰是否出现，避免只是一套换颜色。
    const useDress = dresses.length > 0 && index % 3 === 2
    const withOuter = outer.length > 0 && (index % 2 === 0 || preference === 'layers')
    const withAccessory = accessory.length > 0 && index % 2 === 1
    const avoid = new Set()
    const slotItem = (key, label, list, required, offset) => {
      const chosen = pickVariant(list, offset, avoid)
      if (chosen) {
        avoid.add(chosen.id)
        usedCounts[chosen.id] = (usedCounts[chosen.id] || 0) + 1
      }
      return { key, label, required, item: chosen }
    }
    const skip = (key, label, required) => ({ key, label, required, item: null })

    const pieces = useDress
      ? [
          skip('top', '上装', false),
          slotItem('dress', '连衣裙', dresses, false, seed + index),
          skip('bottom', '下装', false),
          withOuter ? slotItem('outer', '外套', outer, false, seed + index + 1) : skip('outer', '外套', false),
          slotItem('shoes', '鞋', shoes, true, seed + index + 2),
          slotItem('bag', '包', bag, false, seed + index + 3),
          withAccessory ? slotItem('accessory', '配饰', accessory, false, seed + index + 4) : skip('accessory', '配饰', false),
        ]
      : [
          slotItem('top', '上装', tops, true, seed + index),
          skip('dress', '连衣裙', false),
          slotItem('bottom', '下装', bottoms, true, seed + index + 1),
          withOuter ? slotItem('outer', '外套', outer, false, seed + index + 2) : skip('outer', '外套', false),
          slotItem('shoes', '鞋', shoes, true, seed + index + 3),
          slotItem('bag', '包', bag, false, seed + index + 4),
          withAccessory ? slotItem('accessory', '配饰', accessory, false, seed + index + 6) : skip('accessory', '配饰', false),
        ]

    const signature = signatureOf(pieces)
    if (signatures.has(signature)) continue
    signatures.add(signature)
    plans.push(makePlan(pieces, occasion, style, plans.length, { ...ctx, idPrefix: `plan-${seed}` }))
  }

  return { plans, missing: [], ready: true }
}

export function buildManualPlan(selections, wardrobe, occasion = '上课', style = '简约', planId = '', weather = '', season = '四季', preference = 'balanced') {
  const items = Array.isArray(wardrobe) ? wardrobe : []
  const pieces = OUTFIT_SLOTS.map((slot) => {
    const id = selections?.[slot.key]
    const item = id ? items.find((entry) => entry.id === id) : null
    return { key: slot.key, label: slot.label, required: slot.required, item: item || null }
  })
  const chosen = pieces.filter((piece) => piece.item)
  if (!chosen.length) return null
  const plan = makePlan(pieces, occasion, style, 0, { idPrefix: planId || 'manual', weather, season, preference })
  return { ...plan, id: planId || plan.id, title: '我自己的搭配' }
}

export function rebuildPlan(plan, pieces, occasion = plan?.occasion, style = plan?.style) {
  if (!plan) return null
  const next = makePlan(pieces, occasion, style, 0, {
    idPrefix: plan.id,
    weather: plan.weather,
    season: plan.season,
    preference: plan.preference,
  })
  return { ...next, title: plan.title, baseType: plan.baseType }
}

export function alternativesFor(wardrobe, slotKey, currentId, occasion, style, limit = 5, weather = '', season = '四季', preference = 'balanced') {
  const slot = OUTFIT_SLOTS.find((entry) => entry.key === slotKey) || { key: slotKey }
  const ctx = { occasion, style, weather, season, preference }
  const sorted = sortedForSlot(wardrobe, slot, ctx)
  return sorted
    .filter((item) => item.id !== currentId)
    .slice(0, limit)
    .map((item) => ({ item, score: scoreItem(item, occasion, style, ctx) }))
}

export function slotLabel(slotKey) {
  return OUTFIT_SLOTS.find((slot) => slot.key === slotKey)?.label || slotKey
}

// 供测试/调试：暴露内部维度函数。
export const __internals = { fitOf, materialOf, colorFamily, hardReject, colorHarmony, fitHarmony, layerScore }
