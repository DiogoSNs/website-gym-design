import { Container } from '../components/ui/Container'
import { SectionMarker } from '../components/ui/SectionMarker'
import { antiManifesto, copy } from '../data/brand'

const t = copy.metodo

export function Metodo() {
  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="relative flex bg-carbon py-(--section-y) lg:min-h-svh lg:items-center"
    >
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-x-8">
        <SectionMarker index={t.marker.index} label={t.marker.label} className="lg:col-span-12" />

        {/* O contraste: o limite que sustenta todo o resto. */}
        <div className="lg:col-span-5">
          <p className="type-numeral text-bone" aria-hidden>
            {t.numeral}
          </p>
          <p className="type-mono mt-6 max-w-[18rem] border-t border-hairline pt-4 uppercase text-silver">
            <span className="sr-only">{t.numeral} </span>
            {t.numeralCaption}
          </p>
        </div>

        <div className="lg:col-span-7 lg:pt-2">
          <h2 id="metodo-title" className="type-display-lg text-bone">
            {t.title}
          </h2>
          <p className="type-body-lg mt-6 max-w-[34rem] text-silver">{t.lead}</p>

          <div className="mt-12 lg:mt-16">
            <div
              aria-hidden
              className="type-mono hidden grid-cols-[3rem_minmax(0,2fr)_minmax(0,3fr)] gap-x-6 pb-4 uppercase text-silver md:grid"
            >
              <span />
              <span>{t.columnNot}</span>
              <span>{t.columnAjr}</span>
            </div>

            <ol className="border-t border-hairline">
              {antiManifesto.map((item, index) => (
                <li
                  key={item.not}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b border-hairline py-6 md:grid-cols-[3rem_minmax(0,2fr)_minmax(0,3fr)] md:items-baseline md:gap-x-6 md:py-7"
                >
                  <span className="type-mono row-span-2 text-silver md:row-span-1" aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="type-body-lg text-silver line-through decoration-silver/70 decoration-1">
                    <span className="sr-only">{t.srNot} </span>
                    {item.not}
                  </p>
                  <p className="type-display-sm text-bone">
                    <span className="sr-only">{t.srAjr} </span>
                    {item.ajr}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
