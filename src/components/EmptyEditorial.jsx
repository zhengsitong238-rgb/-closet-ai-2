import { EDITORIAL_IMAGES } from '../utils/editorialImages.js'

// 空状态里的真实商品图点缀：只用已审核的无人物单品图，纯装饰、不参与业务逻辑。
const IMAGES = [
  EDITORIAL_IMAGES.hero,
  EDITORIAL_IMAGES.dress,
  EDITORIAL_IMAGES.rack,
  EDITORIAL_IMAGES.denim,
]

export default function EmptyEditorial() {
  return (
    <div className="empty-editorial" aria-hidden="true">
      {IMAGES.map((src) => (
        <img key={src} src={src} alt="" loading="lazy" />
      ))}
    </div>
  )
}
