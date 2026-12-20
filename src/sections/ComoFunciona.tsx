import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Container } from '../components/ui/Container'
import { MediaFrame } from '../components/ui/MediaFrame'
import { SectionMarker } from '../components/ui/SectionMarker'
import { TimeRange } from '../components/ui/TimeRange'
import { address, closedNote, copy, hours, media, plans, steps } from '../data/brand'
import { mapsUrl, whatsappUrl } from '../lib/links'

const linkClass =
  'type-label inline-flex items-center gap-2 py-3 text-bone underline decoration-hairline-strong decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-180 ease-quiet hover:decoration-bone'

export function ComoFunciona() {
  return (
    <section id="planos" aria-labelledby="como-funciona-title" className="bg-graphite py-(--section-y)">
      <Container>
        {/* Como funciona: da primeira mensagem ao horário fixo */}
        <SectionMarker index={copy.comoFunciona.marker.index} label={copy.comoFunciona.marker.label} />
        <div className="mt-12 max-w-[48rem] lg:mt-16">
          <h2 id="como-funciona-title" className="type-display-lg text-bone">
            {copy.comoFunciona.title}
          </h2>
        </div>

        <ol className="mt-14 border-l border-hairline-strong lg:mt-20 lg:grid lg:grid-cols-4 lg:gap-8 lg:border-t lg:border-l-0">
          {steps.map((step, index) => (
            <li key={step.title} className="pb-10 pl-6 last:pb-0 lg:pt-8 lg:pb-0 lg:pl-0">
              <span className="type-mono text-silver" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="type-body-lg mt-3 font-semibold text-bone">{step.title}</h3>
              <p className="type-body mt-2 max-w-[22rem] text-silver">{step.text}</p>
            </li>
          ))}
        </ol>

        {/* Planos + visita */}
        <div className="mt-(--section-y) grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h2 className="type-display-lg text-bone">{copy.planos.title}</h2>

            <ul className="mt-12 border-t border-hairline">
              {plans.map((plan) => (
                <li
                  key={plan.name}
                  className="grid gap-4 border-b border-hairline py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-8"
                >
                  <div>
                    <h3 className="type-display-md text-bone">{plan.name}</h3>
                    <p className="type-body mt-3 max-w-[28rem] text-silver">{plan.text}</p>
                  </div>
                  <a href={whatsappUrl(plan.message)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {copy.planos.cta}
                    <span className="sr-only">
                      {' '}
                      {plan.name} {copy.a11y.newTab}
                    </span>
                    <ArrowUpRightIcon aria-hidden weight="regular" className="size-[1.15em]" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="type-mono mt-6 uppercase text-silver">{copy.planos.note}</p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <MediaFrame image={media.fachada} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 30vw, 100vw" />
            <h3 className="type-body-lg mt-6 font-semibold text-bone">{copy.visita.title}</h3>
            <address className="type-mono mt-3 space-y-1 not-italic text-silver">
              <span className="block">
                {address.street}, {address.number} – {address.unit}
              </span>
              <span className="block">
                {address.district}, {address.city} – {address.state}
              </span>
              {hours.map((slot) => (
                <span key={slot.days} className="block">
                  {slot.days} <TimeRange open={slot.open} close={slot.close} />
                </span>
              ))}
              <span className="block">{closedNote}</span>
            </address>
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-3`}>
              {copy.visita.mapsCta}
              <span className="sr-only"> {copy.a11y.newTab}</span>
              <ArrowUpRightIcon aria-hidden weight="regular" className="size-[1.15em]" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
