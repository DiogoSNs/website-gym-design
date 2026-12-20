import { cn } from '../../lib/cn'

type SectionMarkerProps = {
  index: string
  label: string
  className?: string
}

/**
 * Marcador de seção: índice + nome em mono, apoiados no divisor de 1px que
 * abre a seção. Substitui o rótulo empilhado sobre o título.
 */
export function SectionMarker({ index, label, className }: SectionMarkerProps) {
  return (
    <p className={cn('type-mono flex items-center gap-4 uppercase text-silver', className)}>
      <span className="text-bone">{index}</span>
      <span>{label}</span>
      <span aria-hidden className="h-px flex-1 bg-hairline" />
    </p>
  )
}
