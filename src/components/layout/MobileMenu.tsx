import { XIcon } from '@phosphor-icons/react'
import { useEffect, useRef } from 'react'
import { closedNote, copy, hours, nav } from '../../data/brand'
import { addressLine, whatsappUrl } from '../../lib/links'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { TimeRange } from '../ui/TimeRange'

type MobileMenuProps = {
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled])'

export function MobileMenu({ onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const panel = panelRef.current
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      root.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      ref={panelRef}
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label={copy.header.navLabel}
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-graphite-raised lg:hidden"
    >
      <Container className="flex h-(--header-h) shrink-0 items-center justify-between">
        <a href="#inicio" onClick={onClose} className="text-bone">
          <Logo className="h-11" />
        </a>
        <button
          type="button"
          aria-label={copy.header.menuClose}
          onClick={onClose}
          className="-mr-2 inline-flex size-11 items-center justify-center text-bone"
        >
          <XIcon aria-hidden weight="light" className="size-7" />
        </button>
      </Container>

      <Container className="flex flex-1 flex-col pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <nav aria-label={copy.header.navLabel}>
          <ol className="border-t border-hairline">
            {nav.map((item, index) => (
              <li key={item.href} className="border-b border-hairline">
                <a href={item.href} onClick={onClose} className="flex items-baseline gap-5 py-5 text-bone">
                  <span className="type-mono text-silver">{String(index + 1).padStart(2, '0')}</span>
                  <span className="type-display-md">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Button href={whatsappUrl()} external icon="arrow-up-right" className="mt-10 w-full">
          {copy.hero.primaryCta}
        </Button>

        <div className="type-mono mt-auto space-y-1 pt-12 text-silver">
          <p>{addressLine()}</p>
          {hours.map((slot) => (
            <p key={slot.days}>
              {slot.days} <TimeRange open={slot.open} close={slot.close} />
            </p>
          ))}
          <p>{closedNote}</p>
        </div>
      </Container>
    </div>
  )
}
