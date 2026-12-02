import { useState } from 'react'
import { PLACEHOLDER_IMAGE, resolveDisplayImage } from '../utils/editorialImages.js'

export default function GarmentVisual({ item, images, className = '', alt, fit = 'cover' }) {
  const [failed, setFailed] = useState(false)
  const src = resolveDisplayImage(item, images)
  const finalSrc = failed ? PLACEHOLDER_IMAGE : src
  const isUpload = Boolean(item?.imageId && images?.[item.imageId])
  const label = alt || (item?.name ? `${item.name}` : '服装图片')

  return (
    <div className={`editorial-image ${className} ${isUpload ? 'is-upload' : ''}`}>
      <img
        key={finalSrc}
        src={finalSrc}
        alt={label}
        loading="lazy"
        style={{ objectFit: fit }}
        onError={() => {
          if (!failed) setFailed(true)
        }}
      />
    </div>
  )
}
