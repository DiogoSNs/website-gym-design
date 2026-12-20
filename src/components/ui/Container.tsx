import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** Largura máxima do site (1280px de conteúdo) + gutters fluidos. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[calc(var(--container-site)+2*var(--gutter))] px-(--gutter)', className)}>
      {children}
    </div>
  )
}
