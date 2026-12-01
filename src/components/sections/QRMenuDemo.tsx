import { useCallback, useEffect, useRef, useState } from 'react'
import { ExternalLink, Play, QrCode, RotateCcw, ScanLine, Smartphone, Sparkles, Zap } from 'lucide-react'
import { messages, whatsappLink } from '../../config/site'
import { useInView } from '../../hooks'
import { Reveal } from '../ui/Reveal'
import { buttonClass } from '../ui/Button'
import { WhatsAppIcon } from '../layout/WhatsAppButton'
import { Phone } from '../qr-demo/Phone'
import { TableCard, type ScanStage } from '../qr-demo/TableCard'
import { CameraView, type ScanPhase } from '../qr-demo/CameraView'
import { MenuApp } from '../qr-demo/MenuApp'
import { MENU_PATH, categories, products, restaurant } from '../qr-demo/menuData'
import { cn, img } from '../../lib/utils'

/** Precarga las fotos que se ven al abrir el menú, mientras dura el escaneo. */
function preloadMenuImages() {
  const urls = [img(restaurant.heroPhoto, 760, 560), ...categories[0].products.map((id) => img(products[id].photo, 200, 200))]
  urls.forEach((src) => {
    const image = new Image()
    image.src = src
  })
}

const phaseText = ['Enfocando código QR...', 'Código detectado...', 'Abriendo menú digital...']

/** Duraciones del escaneo (ms). Se acortan si el usuario prefiere menos movimiento. */
function timeline() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return reduced ? { detect: 250, open: 500, done: 800 } : { detect: 1100, open: 1900, done: 2600 }
}

export function QRMenuDemo() {
  const [stage, setStage] = useState<ScanStage>('idle')
  const [phase, setPhase] = useState<ScanPhase>(0)
  const [buzz, setBuzz] = useState(false)
  const [runs, setRuns] = useState(0)
  const [duration, setDuration] = useState(2600)
  const timers = useRef<number[]>([])
  const stageRef = useRef<HTMLDivElement>(null)
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.25 })

  // URL real del menú: funciona al escanear desde otro celular una vez publicado el sitio.
  const menuUrl = `${window.location.origin}${MENU_PATH}`

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => clear, [])

  const scan = useCallback(() => {
    clear()
    preloadMenuImages()
    const t = timeline()
    setDuration(t.done)
    setStage('scanning')
    setPhase(0)
    setBuzz(false)
    timers.current.push(
      window.setTimeout(() => {
        setPhase(1)
        setBuzz(true)
        // Vibración real solo en celulares y tras un toque del usuario (evita avisos del navegador).
        if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(30)
      }, t.detect),
      window.setTimeout(() => setPhase(2), t.open),
      window.setTimeout(() => {
        setStage('menu')
        setBuzz(false)
        setRuns((r) => r + 1)
      }, t.done),
    )
  }, [])

  const reset = () => {
    clear()
    setStage('idle')
    setPhase(0)
    setBuzz(false)
  }

  const startFromIntro = () => {
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(scan, 450)
  }

  const status =
    stage === 'idle' ? 'Listo para escanear' : stage === 'scanning' ? phaseText[phase] : `Menú de ${restaurant.name} abierto`

  return (
    <section id="menu-qr" aria-labelledby="menu-qr-title" className="relative overflow-x-clip border-y border-white/5 bg-carbon/60 py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute top-1/3 -left-40 h-[460px] w-[460px] rounded-full bg-electric/15 blur-[130px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[460px] w-[460px] rounded-full bg-violet/20 blur-[130px]" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. Introducción */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
            <Sparkles className="size-3.5" aria-hidden /> Demo interactiva
          </p>
          <h2 id="menu-qr-title" className="mt-5 text-[2.1rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl">
            Tu menú, <span className="text-gradient">a un escaneo de distancia.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Descubre cómo tus clientes pueden consultar tu menú digital desde su celular, sin descargar aplicaciones y con una experiencia
            rápida, elegante e intuitiva.
          </p>
          <button type="button" onClick={startFromIntro} disabled={stage === 'scanning'} className={buttonClass({ size: 'lg', className: 'mt-8' })}>
            <span className="relative inline-flex items-center gap-2">
              <Play className="size-4 fill-current" aria-hidden /> Probar experiencia QR
            </span>
          </button>
        </Reveal>

        {/* 2–5. Escena */}
        <div ref={stageRef} className="mt-16 scroll-mt-24">
          <div
            ref={viewRef}
            className="relative grid items-center gap-y-12 overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#1b1420] via-[#120f18] to-[#0b1220] px-5 py-12 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-10 lg:py-16"
          >
            {/* Superficie de la mesa */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2a1d16]/80 to-transparent"
              aria-hidden
            />

            {/* Display de mesa (se recoge en móvil cuando el menú está abierto) */}
            <div
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-700 ease-out lg:grid-rows-[1fr]!',
                stage === 'menu' ? 'grid-rows-[0fr] opacity-0 lg:opacity-100' : 'grid-rows-[1fr] opacity-100',
              )}
            >
              <div className="min-h-0 overflow-hidden px-2 pt-4 pb-6 lg:overflow-visible">
                <div
                  className={cn(
                    'transition-all duration-700 ease-out',
                    stage === 'menu' && 'lg:scale-[0.92] lg:opacity-45 lg:blur-[1px]',
                  )}
                >
                  <TableCard url={menuUrl} stage={stage} />
                </div>
              </div>
            </div>

            {/* Teléfono */}
            <div
              className={cn(
                'relative mx-auto transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0',
                stage === 'idle' && 'lg:translate-x-1 lg:rotate-[4deg]',
                stage === 'scanning' && 'lg:-translate-x-10 lg:-rotate-[3deg]',
                stage === 'menu' && 'lg:scale-[1.04]',
              )}
            >
              <div className={cn(buzz && 'phone-buzz')}>
                <Phone className="w-[min(290px,78vw)] lg:w-[300px]" dark={stage !== 'menu'}>
                  {stage === 'menu' ? (
                    <div key={runs} className="app-open absolute inset-0 flex flex-col bg-[#FBF6EE]">
                      <div className="h-9 shrink-0" />
                      <div className="mx-3 mb-1.5 flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1F1A17]/[0.06] text-[11px] font-medium text-[#1F1A17]/70">
                        <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden /> {restaurant.domain}
                      </div>
                      <div className="relative min-h-0 flex-1">
                        <MenuApp embedded />
                      </div>
                    </div>
                  ) : (
                    <CameraView url={menuUrl} active={stage === 'scanning'} phase={phase} />
                  )}
                </Phone>
              </div>

              {/* Progreso circular */}
              <div
                className={cn(
                  'glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-xl transition-all duration-500',
                  stage === 'scanning' ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
                )}
                aria-hidden
              >
                <svg viewBox="0 0 36 36" className="size-7 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="3" />
                  <circle
                    key={runs + stage}
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="url(#qr-progress)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="94.25"
                    style={{ strokeDashoffset: 94.25, animation: stage === 'scanning' ? `qr-dash ${duration}ms linear forwards` : 'none' }}
                  />
                  <defs>
                    <linearGradient id="qr-progress" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#8B2CFF" />
                      <stop offset="1" stopColor="#2196FF" />
                    </linearGradient>
                  </defs>
                </svg>
                {phaseText[phase]}
              </div>
            </div>

            {/* Panel de control */}
            <div className="relative space-y-5 lg:max-w-xs">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-violet-300 uppercase">Estado</p>
                <p className="mt-2 flex items-center gap-2 text-lg font-bold text-white" aria-live="polite">
                  <span
                    className={cn(
                      'size-2.5 rounded-full',
                      stage === 'idle' && 'bg-mist',
                      stage === 'scanning' && 'animate-pulse bg-electric',
                      stage === 'menu' && 'bg-emerald-400',
                    )}
                    aria-hidden
                  />
                  {status}
                </p>
              </div>

              <ol className="space-y-2.5 text-sm">
                {[
                  { icon: QrCode, label: 'El cliente escanea el QR de la mesa' },
                  { icon: ScanLine, label: 'La cámara detecta el código al instante' },
                  { icon: Smartphone, label: 'El menú se abre en su navegador' },
                ].map((s, i) => {
                  const done = stage === 'menu' || (stage === 'scanning' && phase >= i)
                  return (
                    <li key={s.label} className={cn('flex items-center gap-3 transition-colors duration-300', done ? 'text-white' : 'text-mist')}>
                      <span className={cn('grid size-8 shrink-0 place-items-center rounded-xl transition-all duration-300', done ? 'bg-brand-gradient text-white' : 'bg-white/5 ring-1 ring-white/10')}>
                        <s.icon className="size-4" aria-hidden />
                      </span>
                      {s.label}
                    </li>
                  )
                })}
              </ol>

              <div className="flex flex-wrap gap-2 pt-1">
                {stage === 'menu' ? (
                  <>
                    <button type="button" onClick={scan} className={buttonClass({ size: 'sm' })}>
                      <span className="relative inline-flex items-center gap-1.5">
                        <ScanLine className="size-4" aria-hidden /> Escanear de nuevo
                      </span>
                    </button>
                    <button type="button" onClick={reset} className={buttonClass({ variant: 'secondary', size: 'sm' })}>
                      <span className="relative inline-flex items-center gap-1.5">
                        <RotateCcw className="size-4" aria-hidden /> Reiniciar demo
                      </span>
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={scan} disabled={stage === 'scanning'} className={buttonClass({ className: 'w-full sm:w-auto' })}>
                    <span className="relative inline-flex items-center gap-2">
                      <ScanLine className="size-4" aria-hidden /> {stage === 'scanning' ? 'Escaneando…' : 'Escanear QR'}
                    </span>
                  </button>
                )}
                <a href={MENU_PATH} target="_blank" rel="noopener" className={buttonClass({ variant: 'ghost', size: 'sm', className: 'px-2' })}>
                  <span className="relative inline-flex items-center gap-1.5">
                    Ver menú completo <ExternalLink className="size-3.5" aria-hidden />
                  </span>
                </a>
              </div>

              <p className="flex gap-2 rounded-2xl bg-white/[0.04] p-3 text-xs leading-relaxed text-mist ring-1 ring-white/5">
                <Zap className="mt-0.5 size-4 shrink-0 text-electric-300" aria-hidden />
                <span>
                  {stage === 'menu'
                    ? 'Toca las categorías y los productos dentro del teléfono: es un menú real y funcional.'
                    : 'El código es real: escanéalo con tu celular para abrir el menú en tu propio teléfono.'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 8. Cierre y conversión */}
        <Reveal className="mt-12">
          <div
            className={cn(
              'gradient-border relative flex flex-col items-center gap-6 overflow-hidden rounded-[28px] bg-surface/80 p-8 text-center transition-shadow duration-700 sm:p-10 lg:flex-row lg:text-left',
              runs > 0 && 'shadow-[0_30px_80px_-30px_rgb(139_44_255/0.6)]',
            )}
          >
            <div className="flex-1">
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl">¿Te imaginas tu negocio con un menú como este?</h3>
              <p className="mt-3 max-w-2xl text-mist">
                En Vantage Web creamos menús digitales personalizados para que tus clientes consulten tus productos fácilmente desde
                cualquier celular.
              </p>
            </div>
            <a href={whatsappLink(messages.menu)} target="_blank" rel="noopener noreferrer" className={buttonClass({ size: 'lg', className: 'shrink-0' })}>
              <span className="relative inline-flex items-center gap-2">
                <WhatsAppIcon className="size-5" /> Quiero mi menú digital
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
