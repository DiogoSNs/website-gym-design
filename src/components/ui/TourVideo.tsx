import { ArrowsOutSimpleIcon, PlayIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { copy, tour } from '../../data/brand'
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion'

const t = copy.espaco

/**
 * Tour vertical mudo. Toca em loop só quando está na tela e nunca sozinho com
 * prefers-reduced-motion (aí mostra o poster e um botão de play).
 * O tour ampliado abre em um <dialog> nativo, com controles.
 */
export function TourVideo() {
  const reduced = usePrefersReducedMotion()
  const inlineRef = useRef<HTMLVideoElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const dialogVideoRef = useRef<HTMLVideoElement>(null)
  const [userStarted, setUserStarted] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const autoplay = !reduced || userStarted

  useEffect(() => {
    const video = inlineRef.current
    if (!video) return
    video.muted = true
    if (!autoplay) {
      video.pause()
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay bloqueado: o poster continua visível */
          })
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [autoplay])

  function openDialog() {
    inlineRef.current?.pause()
    setDialogOpen(true)
    dialogRef.current?.showModal()
  }

  // O vídeo ampliado só existe no DOM com o dialog aberto (sem download duplicado).
  useEffect(() => {
    if (!dialogOpen) return
    const video = dialogVideoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }, [dialogOpen])

  function closeDialog() {
    dialogRef.current?.close()
  }

  function onDialogClose() {
    setDialogOpen(false)
    if (autoplay) inlineRef.current?.play().catch(() => {})
  }

  return (
    <figure>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[calc(70svh*9/16)] overflow-hidden rounded-frame bg-graphite lg:max-w-none">
        <video
          ref={inlineRef}
          src={tour.src}
          poster={tour.poster}
          width={tour.width}
          height={tour.height}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={tour.label}
          className="size-full object-cover"
        />
        {!autoplay ? (
          <button
            type="button"
            onClick={() => setUserStarted(true)}
            className="absolute inset-0 flex items-center justify-center text-bone"
          >
            <span className="inline-flex size-16 items-center justify-center rounded-frame border border-hairline-strong bg-carbon-veil">
              <PlayIcon aria-hidden weight="regular" className="size-6" />
            </span>
            <span className="sr-only">{t.tourPlay}</span>
          </button>
        ) : null}
      </div>

      <figcaption className="mx-auto mt-3 flex max-w-[calc(70svh*9/16)] flex-wrap items-center justify-between gap-x-4 gap-y-1 lg:max-w-none">
        <span className="type-mono whitespace-nowrap uppercase text-silver">{t.tourCaption}</span>
        <button
          type="button"
          onClick={openDialog}
          className="type-label -my-3 inline-flex items-center gap-2 whitespace-nowrap py-3 text-bone transition-opacity duration-180 ease-quiet hover:opacity-65"
        >
          {t.tourOpen}
          <ArrowsOutSimpleIcon aria-hidden weight="regular" className="size-[1.15em]" />
        </button>
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-label={tour.label}
        onClose={onDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog()
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-bone"
      >
        <div className="relative aspect-[9/16] h-[min(82svh,calc(92vw*16/9))] overflow-hidden rounded-frame bg-graphite-raised">
          {dialogOpen ? (
            <video
              ref={dialogVideoRef}
              src={tour.src}
              poster={tour.poster}
              muted
              loop
              playsInline
              controls
              className="size-full object-contain"
            />
          ) : null}
        </div>
        <button
          type="button"
          onClick={closeDialog}
          aria-label={t.tourClose}
          className="absolute -top-2 right-0 inline-flex size-11 -translate-y-full items-center justify-center text-bone"
        >
          <XIcon aria-hidden weight="light" className="size-7" />
        </button>
      </dialog>
    </figure>
  )
}
