import { ListIcon } from '@phosphor-icons/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { copy, nav } from '../../data/brand'
import { cn } from '../../lib/cn'
import { whatsappUrl } from '../../lib/links'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'

/** Sentinela exposto pelo Hero: sai de vista quando o Hero deixa a altura da header. */
const HEADER_SENTINEL = '[data-header-sentinel]'

export function Header() {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const sentinel = document.querySelector(HEADER_SENTINEL)
    if (!sentinel) return
    const observer = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting))
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Camada de fundo: só alterna opacity (fade fica para o GSAP na Etapa 3). */}
      <div
        aria-hidden
        data-header-bg
        className={cn('absolute inset-0 border-b border-hairline bg-carbon', solid ? 'opacity-100' : 'opacity-0')}
      />

      <Container className="relative flex h-(--header-h) items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a href="#inicio" className="justify-self-start text-bone">
          <Logo className="h-11 lg:h-14" />
        </a>

        <nav aria-label={copy.header.navLabel} className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item, index) => (
              <li key={item.href} className="flex items-center">
                {index > 0 ? (
                  <span aria-hidden className="type-label px-5 text-silver">
                    /
                  </span>
                ) : null}
                <a
                  href={item.href}
                  className="type-label py-3 text-bone transition-opacity duration-180 ease-quiet hover:opacity-65"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <div className="hidden lg:block">
            <Button href={whatsappUrl()} external size="sm" icon="arrow-up-right">
              {copy.header.cta}
            </Button>
          </div>
          <div className="lg:hidden">
            <Button href={whatsappUrl()} external size="sm">
              {copy.header.ctaShort}
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={copy.header.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen(true)}
            className="-mr-2 inline-flex size-11 items-center justify-center text-bone lg:hidden"
          >
            <ListIcon aria-hidden weight="light" className="size-7" />
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <MobileMenu onClose={closeMenu} />
      ) : null}
    </header>
  )
}
