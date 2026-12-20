import { Container } from '../components/ui/Container'
import { MediaFrame } from '../components/ui/MediaFrame'
import { SectionMarker } from '../components/ui/SectionMarker'
import { TourVideo } from '../components/ui/TourVideo'
import { copy, media } from '../data/brand'

const espaco = copy.espaco
const estrutura = copy.estrutura

export function Espaco() {
  return (
    <section id="espaco" aria-labelledby="espaco-title" className="bg-graphite py-(--section-y)">
      <Container>
        <SectionMarker index={espaco.marker.index} label={espaco.marker.label} />
      </Container>

      {/* Bloco A: o espaço, com o tour em vídeo */}
      <Container className="mt-12 grid gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
        <div className="lg:col-span-5 lg:row-start-1">
          <h2 id="espaco-title" className="type-display-lg text-bone">
            {espaco.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="type-body-lg mt-6 max-w-[30rem] text-silver">{espaco.lead}</p>
        </div>

        <MediaFrame
          image={media.bancos}
          aspect="aspect-[4/5]"
          caption={espaco.bancosCaption}
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mt-24"
        />

        <div className="lg:col-span-3 lg:row-start-2">
          <TourVideo />
        </div>
      </Container>

      {/* Bloco B: a estrutura, em dois pavimentos */}
      <div id="estrutura" className="mt-(--section-y)">
        <Container>
          <SectionMarker index={estrutura.marker.index} label={estrutura.marker.label} />
          <div className="mt-12 grid gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
            <div className="lg:col-span-6">
              <h2 className="type-display-lg text-bone">
                {estrutura.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <p className="type-body-lg max-w-[28rem] text-silver lg:col-span-4 lg:col-start-9 lg:self-end">
              {estrutura.lead}
            </p>

            <MediaFrame
              image={media.mezanino}
              aspect="aspect-[4/3]"
              caption={estrutura.mezaninoCaption}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="lg:col-span-7"
            />
            <MediaFrame
              image={media.piso}
              aspect="aspect-[1440/1512]"
              caption={estrutura.pisoCaption}
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="ml-auto w-4/5 lg:col-span-4 lg:col-start-9 lg:mt-40 lg:w-full"
            />

            <div className="grid grid-cols-2 items-start gap-3 sm:gap-6 lg:col-span-12 lg:grid-cols-12 lg:gap-8">
              <MediaFrame
                image={media.parede}
                aspect="aspect-[4/5]"
                caption={estrutura.paredeCaption}
                sizes="(min-width: 1024px) 40vw, 50vw"
                className="lg:col-span-5 lg:col-start-2"
              />
              <MediaFrame
                image={media.puxadores}
                aspect="aspect-[4/5]"
                caption={estrutura.puxadoresCaption}
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="mt-16 lg:col-span-3 lg:col-start-8 lg:mt-48"
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
