import { ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { copy } from '../../data/brand'
import { cn } from '../../lib/cn'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'sm'
  icon?: 'arrow-right' | 'arrow-up-right' | 'none'
  external?: boolean
  className?: string
}

const variants = {
  primary: 'bg-bone text-carbon hover:opacity-85',
  ghost: 'border border-hairline-strong bg-carbon-veil text-bone hover:border-bone',
} as const

const sizes = {
  md: 'h-14 gap-3 px-7',
  sm: 'h-11 gap-2 px-5',
} as const

const icons = {
  'arrow-right': ArrowRightIcon,
  'arrow-up-right': ArrowUpRightIcon,
} as const

export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon = 'none',
  external = false,
  className,
}: ButtonProps) {
  const Icon = icon === 'none' ? null : icons[icon]

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'type-label inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-frame',
        'transition-[opacity,border-color,color] duration-180 ease-quiet',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span>{children}</span>
      {Icon ? <Icon aria-hidden weight="regular" className="size-[1.15em] shrink-0" /> : null}
      {external ? <span className="sr-only"> {copy.a11y.newTab}</span> : null}
    </a>
  )
}
