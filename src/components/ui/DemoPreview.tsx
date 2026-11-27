import { useEffect, useRef } from 'react'
import { demos } from '../../demos/registry'
import { useElementWidth, useInView } from '../../hooks'
import { cn } from '../../lib/utils'

interface DemoPreviewProps {
  slug: string
  /** Ancho virtual al que se renderiza la demo antes de escalarla. */
  virtualWidth?: number
  /** Relación alto/ancho del recuadro visible. */
  ratio?: number
  className?: string
}

/**
 * Renderiza la portada real de una demo a tamaño de escritorio (o móvil)
 * y la escala para que quepa en su contenedor. Las demos usan container
 * queries, así que se ven igual que en una pantalla de ese ancho.
 */
export function DemoPreview({ slug, virtualWidth = 1280, ratio = 10 / 16, className }: DemoPreviewProps) {
  const { ref, width } = useElementWidth<HTMLDivElement>()
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ rootMargin: '300px' })
  const innerRef = useRef<HTMLDivElement>(null)
  const Hero = demos[slug]?.Hero
  const scale = width / virtualWidth

  // La miniatura es decorativa: sin foco ni interacción.
  useEffect(() => {
    if (innerRef.current) innerRef.current.inert = true
  })

  return (
    <div ref={viewRef} className={cn('relative w-full overflow-hidden', className)} style={{ aspectRatio: `1 / ${ratio}` }}>
      <div ref={ref} className="absolute inset-0">
        {Hero && inView && width > 0 && (
          <div
            ref={innerRef}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 origin-top-left select-none"
            style={{ width: virtualWidth, height: virtualWidth * ratio, transform: `scale(${scale})` }}
          >
            <Hero preview />
          </div>
        )}
      </div>
    </div>
  )
}

/** Marco de navegador para envolver miniaturas. */
export function BrowserFrame({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-white/10 bg-carbon shadow-2xl shadow-black/60', className)}>
      <div className="flex items-center gap-2 border-b border-white/5 bg-surface/90 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/5 px-3 py-0.5 text-[10px] font-medium text-mist">{url}</span>
        <span className="w-10" aria-hidden />
      </div>
      {children}
    </div>
  )
}
