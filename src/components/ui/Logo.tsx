import type { CSSProperties } from 'react'
import { brand } from '../../data/brand'
import { cn } from '../../lib/cn'

type LogoProps = {
  className?: string
  /** Marca d'água e usos decorativos: some para leitores de tela. */
  decorative?: boolean
}

/**
 * Logo oficial via CSS mask: o SVG usa `fill="currentColor"`, então um <img>
 * renderizaria preto sobre o carbon. A cor vem de `color` (padrão: bone).
 * O arquivo em public/media nunca é alterado.
 */
export function Logo({ className, decorative = false }: LogoProps) {
  const style = { '--logo-src': `url(${brand.logo.src})` } as CSSProperties

  return (
    <span
      className={cn('logo-mask', className)}
      style={style}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': brand.name })}
    />
  )
}
