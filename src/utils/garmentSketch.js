// 品类矢量示意图生成器
// 用途：当某件衣物没有真实商品图时，展示按品类绘制的简洁线稿，并在角落标注“示意图”。
// 重要：这是系统绘制的示意，不冒充真实照片，也不会随机拿别的图片替代。

import { COLOR_HEX } from '../data/constants.js'

const STROKE = '#6b6258'

function fillOf(item) {
  return COLOR_HEX[item?.color] || '#e9e3d8'
}

function wrap(inner, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
    <rect width="400" height="500" fill="#f6f3ec"/>
    <g stroke="${STROKE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${inner}</g>
    <text x="200" y="474" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#8c8378">${label} · 示意图</text>
  </svg>`
}

function topShape(sub, fill) {
  const long = ['长袖', '打底衫'].includes(sub)
  const vest = ['背心', '吊带'].includes(sub)
  const sleeve = long
    ? 'M120 95 L58 190 L88 215 L112 170 L112 400 L288 400 L288 170 L312 215 L342 190 L280 95 Z'
    : vest
      ? 'M132 100 L150 92 Q200 120 250 92 L268 100 L292 150 L262 170 L268 400 L132 400 L138 170 L108 150 Z'
      : 'M120 95 L64 150 L100 210 L116 180 L116 400 L284 400 L284 180 L300 210 L336 150 L280 95 Q200 130 120 95 Z'
  const neck = sub === 'Polo衫'
    ? '<path d="M168 92 L200 130 L232 92 L232 118 L200 148 L168 118 Z" fill="#f6f3ec"/>'
    : '<path d="M168 92 Q200 128 232 92" fill="none"/>'
  return `<path d="${sleeve}" fill="${fill}"/>${neck}<path d="M120 300 L284 300" fill="none" opacity="0.25"/>`
}

function bottomShape(sub, fill) {
  if (['百褶裙', 'A字裙', '直筒裙', '半身裙', '短裙'].includes(sub)) {
    const flare = sub === 'A字裙' || sub === '百褶裙' ? 250 : 205
    const d = `M130 110 L270 110 L${200 + flare / 2} 410 L${200 - flare / 2} 410 Z`
    const pleats = sub === '百褶裙'
      ? '<path d="M160 120 L140 405 M200 120 L200 405 M240 120 L260 405" fill="none" opacity="0.4"/>'
      : ''
    return `<path d="${d}" fill="${fill}"/>${pleats}<path d="M130 130 L270 130" fill="none" opacity="0.3"/>`
  }
  const wide = ['阔腿裤', '微喇裤'].includes(sub)
  const hem = wide ? 42 : 12
  return `<path d="M126 100 L274 100 L286 410 L${200 + hem} 410 L200 230 L${200 - hem} 410 L114 410 Z" fill="${fill}"/>
    <path d="M200 230 L200 118" fill="none" opacity="0.35"/>
    <path d="M126 128 L274 128" fill="none" opacity="0.3"/>`
}

function outerShape(sub, fill) {
  const long = ['风衣', '大衣', '羽绒服', '棉服'].includes(sub)
  const hem = long ? 440 : 360
  return `<path d="M118 88 L60 150 L98 220 L112 186 L112 ${hem} L288 ${hem} L288 186 L302 220 L340 150 L282 88 L200 128 Z" fill="${fill}"/>
    <path d="M200 128 L200 ${hem}" fill="none"/>
    <path d="M168 96 L200 132 L232 96" fill="none"/>
    <circle cx="214" cy="220" r="5" fill="${STROKE}" stroke="none"/>
    <circle cx="214" cy="272" r="5" fill="${STROKE}" stroke="none"/>`
}

function dressShape(fill) {
  return `<path d="M134 80 L104 128 L128 168 L118 200 L116 250 L284 250 L282 200 L272 168 L296 128 L266 80 Q200 118 134 80 Z" fill="${fill}"/>
    <path d="M116 250 L88 420 L312 420 L284 250 Z" fill="${fill}"/>
    <path d="M168 88 Q200 122 232 88" fill="none"/>
    <path d="M116 250 L284 250" fill="none" opacity="0.3"/>`
}

function shoeShape(sub, fill) {
  if (['短靴', '长靴', '靴子'].includes(sub)) {
    const h = sub === '长靴' ? 250 : 150
    return `<path d="M140 ${420 - h} L226 ${420 - h} L226 340 L300 372 L320 410 L320 428 L128 428 L128 ${420 - h} Z" fill="${fill}"/>
      <path d="M128 412 L320 412" fill="none" opacity="0.4"/>`
  }
  return `<path d="M96 350 L150 350 L176 300 L214 300 L250 348 L312 366 L320 410 L96 410 Z" fill="${fill}"/>
    <path d="M96 410 L320 410" fill="none" opacity="0.5"/>
    <path d="M176 320 L214 320" fill="none" opacity="0.4"/>`
}

function bagShape(sub, fill) {
  if (sub === '双肩包') {
    return `<rect x="126" y="180" width="148" height="180" rx="24" fill="${fill}"/>
      <path d="M152 190 Q152 110 200 110 Q248 110 248 190" fill="none"/>
      <path d="M126 250 L274 250" fill="none" opacity="0.4"/>`
  }
  const handle = ['托特包', '手提包'].includes(sub)
    ? '<path d="M148 190 Q148 100 200 100 Q252 100 252 190" fill="none"/>'
    : '<path d="M150 190 Q200 60 250 190" fill="none"/>'
  return `${handle}<path d="M112 190 L288 190 L272 400 L128 400 Z" fill="${fill}"/>
    <path d="M112 220 L288 220" fill="none" opacity="0.35"/>`
}

function accessoryShape(sub, fill) {
  if (['项链', '手链', '戒指', '耳环'].includes(sub)) {
    return `<circle cx="200" cy="230" r="86" fill="none" stroke-width="10"/>
      <path d="M200 316 L200 360" fill="none" stroke-width="8"/>
      <circle cx="200" cy="360" r="14" fill="${fill}"/>`
  }
  if (['棒球帽', '贝雷帽', '渔夫帽', '帽子'].includes(sub)) {
    return `<path d="M120 280 Q120 160 200 160 Q280 160 280 280 Z" fill="${fill}"/>
      <path d="M120 280 Q200 300 320 286 L300 306 Q200 322 118 300 Z" fill="${fill}"/>`
  }
  if (sub === '围巾') {
    return `<path d="M150 130 Q200 180 250 130 L280 380 L238 380 L220 200 L202 380 L160 380 Z" fill="${fill}"/>`
  }
  if (sub === '腰带') {
    return `<path d="M80 240 L320 240 L320 288 L80 288 Z" fill="${fill}"/>
      <rect x="180" y="232" width="44" height="64" rx="6" fill="none"/>`
  }
  return `<circle cx="200" cy="250" r="90" fill="none" stroke-width="12"/>
    <circle cx="200" cy="250" r="58" fill="none" stroke-width="6"/>`
}

export function garmentSketchSvg(item) {
  const category = item?.category || '其他'
  const sub = item?.subCategory || ''
  const fill = fillOf(item)
  let inner
  let label
  if (category === '上装') {
    inner = topShape(sub, fill)
    label = sub || '上装'
  } else if (category === '下装') {
    inner = bottomShape(sub, fill)
    label = sub || '下装'
  } else if (category === '外套') {
    inner = outerShape(sub, fill)
    label = sub || '外套'
  } else if (category === '连衣裙') {
    inner = dressShape(fill)
    label = '连衣裙'
  } else if (category === '鞋') {
    inner = shoeShape(sub, fill)
    label = sub || '鞋'
  } else if (category === '包') {
    inner = bagShape(sub, fill)
    label = sub || '包'
  } else {
    inner = accessoryShape(sub, fill)
    label = sub || '配饰'
  }
  return wrap(inner, label)
}

export function garmentSketchDataUrl(item) {
  const svg = garmentSketchSvg(item)
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
