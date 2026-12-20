import type { CSSProperties } from 'react'
import type { MediaImage } from '../../data/brand'
import { cn } from '../../lib/cn'

type MediaFrameProps = {
  image: MediaImage
  /** Classe de proporção, ex.: `aspect-[4/5]`. */
  aspect: string
  caption?: string
  sizes?: string
  className?: string
}

/**
 * Moldura de mídia: 8px de raio, enquadramento só por CSS e cor natural.
 * Nunca aplicar filtros sobre a foto.
 */
export function MediaFrame({ image, aspect, caption, sizes, className }: MediaFrameProps) {
  const style = {
    '--pos': image.position,
    '--pos-lg': image.positionLg ?? image.position,
  } as CSSProperties

  return (
    <figure className={className}>
      <div className={cn('overflow-hidden rounded-frame bg-graphite', aspect)}>
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          style={style}
          className="size-full object-cover object-(--pos) lg:object-(--pos-lg)"
        />
      </div>
      {caption ? <figcaption className="type-mono mt-3 uppercase text-silver">{caption}</figcaption> : null}
    </figure>
  )
}
