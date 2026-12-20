import { Container } from '../components/ui/Container'
import { MediaFrame } from '../components/ui/MediaFrame'
import { SectionMarker } from '../components/ui/SectionMarker'
import { copy, founder, media, values } from '../data/brand'

const t = copy.fundador

export function Fundador() {
  return (
    <section id="quem-conduz" aria-labelledby="fundador-title" className="bg-carbon py-(--section-y)">
      <Container>
        <SectionMarker index={t.marker.index} label={t.marker.label} />
      </Container>
      <Container className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-8">
        <MediaFrame
          image={media.fundador}
          aspect="aspect-[4/5]"
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="lg:col-span-5"
        />

        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <h2 id="fundador-title" className="type-display-lg text-bone">
            {founder.name}
          </h2>
          <p className="type-mono mt-4 uppercase text-silver">
            {founder.nickname} · {founder.role}
          </p>

          <div className="mt-8 max-w-[34rem] space-y-5">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-body-lg text-bone/90">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12">
            <p className="type-mono uppercase text-silver">{t.valuesLabel}</p>
            <ol className="mt-4 border-t border-hairline">
              {values.map((value, index) => (
                <li key={value} className="flex items-baseline gap-5 border-b border-hairline py-4">
                  <span className="type-mono text-silver" aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="type-display-md text-bone">{value}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
