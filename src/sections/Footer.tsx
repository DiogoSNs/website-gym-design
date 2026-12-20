import { ArrowUpRightIcon, InstagramLogoIcon, WhatsappLogoIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Logo } from '../components/ui/Logo'
import { TimeRange } from '../components/ui/TimeRange'
import { address, brand, closedNote, contact, copy, hours } from '../data/brand'
import { instagramUrl, mapsUrl, whatsappUrl } from '../lib/links'

const t = copy.footer
const year = new Date().getFullYear()

const linkClass =
  'flex w-fit items-center gap-2 py-1 text-bone transition-opacity duration-180 ease-quiet hover:opacity-65'

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="type-mono uppercase text-silver">{label}</h3>
      <div className="type-body mt-4 space-y-1 text-bone">{children}</div>
    </div>
  )
}

export function Footer() {
  return (
    <footer aria-labelledby="footer-title" className="relative isolate overflow-hidden border-t border-hairline bg-carbon">
      {/* Marca d'água: o mesmo logo, a 6%, sem glow. */}
      <Logo
        decorative
        className="pointer-events-none absolute top-16 right-[-6%] -z-10 hidden h-[min(90%,52rem)] text-bone opacity-[0.06] md:inline-block"
      />

      <Container className="pt-(--section-y)">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h2 id="footer-title" className="type-display-lg text-bone">
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="type-body-lg text-silver">{t.text}</p>
            <Button href={whatsappUrl()} external icon="arrow-up-right" className="mt-8 w-full sm:w-auto">
              {t.cta}
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-8">
          <Column label={t.addressLabel}>
            <address className="not-italic">
              <span className="block">
                {address.street}, {address.number}
              </span>
              <span className="block">{address.unit}</span>
              <span className="block">
                {address.district}, {address.city} – {address.state}
              </span>
            </address>
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2`}>
              {t.mapsCta}
              <span className="sr-only"> {copy.a11y.newTab}</span>
              <ArrowUpRightIcon aria-hidden weight="regular" className="size-[1em]" />
            </a>
          </Column>

          <Column label={t.hoursLabel}>
            {hours.map((slot) => (
              <p key={slot.days} className="type-mono text-bone">
                {slot.days} <TimeRange open={slot.open} close={slot.close} />
              </p>
            ))}
            <p className="type-mono text-silver">{closedNote}</p>
          </Column>

          <Column label={t.contactLabel}>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <WhatsappLogoIcon aria-hidden weight="light" className="size-5" />
              <span>
                <span className="sr-only">WhatsApp </span>
                {contact.whatsapp.display}
              </span>
              <span className="sr-only"> {copy.a11y.newTab}</span>
            </a>
            <a href={instagramUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <InstagramLogoIcon aria-hidden weight="light" className="size-5" />
              <span>
                <span className="sr-only">Instagram </span>@{contact.instagram.handle}
              </span>
              <span className="sr-only"> {copy.a11y.newTab}</span>
            </a>
          </Column>

          <Column label={t.companyLabel}>
            <p>{brand.legalName}</p>
            <p className="text-silver">
              © {year} {brand.name}
            </p>
          </Column>
        </div>
      </Container>

      {/* Monumento: uma linha, cortada na borda inferior. */}
      <div aria-hidden className="mt-20 overflow-hidden lg:mt-28">
        <p className="type-monument translate-y-[8%] whitespace-nowrap text-center text-bone">{brand.monument}</p>
      </div>
    </footer>
  )
}
