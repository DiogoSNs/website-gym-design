import { ArrowDownIcon, ClockIcon, MapPinIcon } from '@phosphor-icons/react'
import type { CSSProperties } from 'react'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Eyebrow } from '../components/ui/Eyebrow'
import { TimeRange } from '../components/ui/TimeRange'
import { copy, hours, media } from '../data/brand'
import { addressLine, whatsappUrl } from '../lib/links'

const hero = copy.hero

export function Hero() {
  const imageStyle = {
    '--pos': media.hero.position,
    '--pos-lg': media.hero.positionLg,
  } as CSSProperties

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-carbon lg:h-svh lg:min-h-[640px]"
    >
      {/* Sentinela da header: ao rolar ~1,5× a altura da header (antes do conteúdo chegar à nav), ela ganha fundo. */}
      <div aria-hidden data-header-sentinel className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--header-h)*1.5)]" />

      {/* Foto: full-bleed no mobile; ancorada à direita no desktop (asset quadrado). */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[clamp(60vw,115svh,100vw)]">
        <img
          src={media.hero.src}
          width={media.hero.width}
          height={media.hero.height}
          alt={media.hero.alt}
          fetchPriority="high"
          style={imageStyle}
          className="size-full object-cover object-(--pos) lg:object-(--pos-lg)"
        />
        <div aria-hidden className="vignette-mobile absolute inset-0 lg:hidden" />
        <div aria-hidden className="vignette-left absolute inset-0 hidden lg:block" />
        <div aria-hidden className="vignette-top absolute inset-0 hidden lg:block" />
        <div aria-hidden className="vignette-bottom absolute inset-0 hidden lg:block" />
      </div>

      <Container className="flex flex-1 flex-col pt-[calc(var(--header-h)+2rem)]">
        <div className="mt-auto lg:my-auto lg:pt-6">
          <Eyebrow>{hero.eyebrow}</Eyebrow>

          <h1 id="hero-title" className="type-display-xl mt-5 text-bone lg:mt-7">
            {hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="type-label mt-7 border-l-2 border-bone py-1 pl-4 text-[1rem] leading-[1.4] text-bone lg:mt-9 lg:text-[1.125rem]">
            {hero.tagline.join(' · ')}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-11">
            <Button href={whatsappUrl()} external icon="arrow-right">
              {hero.primaryCta}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* Faixa inferior aberta, flutuando sobre a vinheta. */}
        <div className="type-mono mt-12 grid gap-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-bone/85 lg:mt-10 lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-8 lg:pb-10">
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <MapPinIcon aria-hidden weight="light" className="mt-[0.15em] size-[1.15rem] shrink-0" />
              <span>{addressLine()}</span>
            </li>
            <li className="flex items-start gap-3">
              <ClockIcon aria-hidden weight="light" className="mt-[0.15em] size-[1.15rem] shrink-0" />
              <span>
                {hours.map((slot, index) => (
                  <span key={slot.days} className="block lg:inline">
                    {index > 0 ? <span className="hidden lg:inline"> · </span> : null}
                    {slot.days} <TimeRange open={slot.open} close={slot.close} />
                  </span>
                ))}
              </span>
            </li>
          </ul>

          <a
            href={hero.scrollCue.href}
            className="type-label hidden items-center gap-2 justify-self-center py-2 text-bone transition-opacity duration-180 ease-quiet hover:opacity-65 lg:inline-flex"
          >
            <ArrowDownIcon aria-hidden weight="light" className="size-[1.15rem]" />
            {hero.scrollCue.label}
          </a>

          <p className="hidden justify-self-end text-right lg:block">{hero.stripRight.join(' · ')}</p>
        </div>
      </Container>
    </section>
  )
}
