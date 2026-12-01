import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Armchair,
  ConciergeBell,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  Palette,
  PencilLine,
  QrCode,
  RotateCcw,
  ScanLine,
  Smartphone,
  Sparkles,
  TicketX,
  Download,
  UtensilsCrossed,
} from 'lucide-react'
import { messages, contactLink } from '../../config/site'
import { useInView } from '../../hooks'
import { cn, img } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { buttonClass } from '../ui/Button'
import { ContactIcon } from '../layout/WhatsAppButton'
import { Phone } from '../qr-demo/Phone'
import { TableCard, type ScanStage } from '../qr-demo/TableCard'
import { TableScene } from '../qr-demo/TableScene'
import { CameraView, type ScanPhase } from '../qr-demo/CameraView'
import { MenuApp } from '../qr-demo/MenuApp'
import { MENU_PATH, categories, products, restaurant } from '../qr-demo/menuData'

const phaseText = ['Buscando código QR...', 'QR detectado', 'Abriendo carta digital...']

const steps = [
  { icon: Armchair, label: 'Te sientas a la mesa' },
  { icon: ScanLine, label: 'Escaneas el código QR' },
  { icon: Smartphone, label: 'Consultas la carta en tu celular' },
  { icon: ConciergeBell, label: 'Le pides al mesero' },
]

const benefits = [
  { icon: PencilLine, title: 'Precios siempre actualizados' },
  { icon: TicketX, title: 'Productos agotados señalados' },
  { icon: ImageIcon, title: 'Muestra fotografías atractivas' },
  { icon: FolderTree, title: 'Organiza tu carta por categorías' },
  { icon: Smartphone, title: 'Compatible con cualquier smartphone' },
  { icon: Download, title: 'Sin necesidad de descargar aplicaciones' },
  { icon: QrCode, title: 'Código QR personalizado para tus mesas' },
  { icon: Palette, title: 'Diseño adaptado a la identidad de tu negocio' },
]

/** Duraciones del escaneo (ms). Se acortan si el usuario prefiere menos movimiento. */
function timeline() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return reduced
    ? { detect: 250, open: 500, done: 800, page: 200 }
    : { detect: 1000, open: 1800, done: 2500, page: 700 }
}

/** Precarga las fotos que se ven al abrir la carta, mientras dura el escaneo. */
function preloadMenuImages() {
  const urls = [img(restaurant.heroPhoto, 760, 560), ...categories[0].products.map((id) => img(products[id].photo, 200, 200))]
  urls.forEach((src) => {
    const image = new Image()
    image.src = src
  })
}

export function QRMenuDemo() {
  const [stage, setStage] = useState<ScanStage>('idle')
  const [phase, setPhase] = useState<ScanPhase>(0)
  const [pageLoaded, setPageLoaded] = useState(false)
  const [buzz, setBuzz] = useState(false)
  const [runs, setRuns] = useState(0)
  const [durations, setDurations] = useState({ done: 2500, page: 700 })
  const timers = useRef<number[]>([])
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.2 })

  // URL real de la carta: funciona al escanear desde otro celular una vez publicado el sitio.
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
    setDurations({ done: t.done, page: t.page })
    setStage('scanning')
    setPhase(0)
    setPageLoaded(false)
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
      window.setTimeout(() => setPageLoaded(true), t.done + t.page),
    )
  }, [])

  const reset = () => {
    clear()
    setStage('idle')
    setPhase(0)
    setPageLoaded(false)
    setBuzz(false)
  }

  const status =
    stage === 'idle'
      ? 'Listo para escanear'
      : stage === 'scanning'
        ? phaseText[phase]
        : pageLoaded
          ? 'Carta digital abierta'
          : 'Cargando la carta...'

  const explanation =
    stage === 'idle'
      ? 'Imagina que acabas de sentarte en Casa Aurora. Sobre la mesa hay un código QR: pulsa "Simular escaneo" para apuntarle con el celular.'
      : stage === 'scanning'
        ? 'La cámara del celular reconoce el código y propone abrir la carta. No hace falta instalar ninguna aplicación.'
        : 'Explora las categorías, abre un plato para ver su foto y fíjate en los productos agotados. Cuando elijas, se lo pides al mesero.'

  const stepDone = (i: number) =>
    i === 0 || (i === 1 && stage !== 'idle') || (i >= 2 && stage === 'menu' && (i === 2 || pageLoaded))

  return (
    <section id="menu-qr" aria-labelledby="menu-qr-title" className="relative overflow-x-clip border-y border-white/5 bg-carbon/60 py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute top-1/4 -left-40 h-[460px] w-[460px] rounded-full bg-[#ff9a3c]/10 blur-[130px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-1/3 h-[460px] w-[460px] rounded-full bg-violet/20 blur-[130px]" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Introducción */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
            <Sparkles className="size-3.5" aria-hidden /> Experiencia interactiva
          </p>
          <h2 id="menu-qr-title" className="mt-5 text-[2.1rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl">
            Tu carta. Digitalizada. <span className="text-gradient">A un escaneo.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Una experiencia más cómoda para tus clientes. Una carta moderna, visual y siempre actualizada para tu negocio.
          </p>
          <p className="mt-3 text-sm text-mist/80">
            Es un producto independiente de la página web: tus clientes consultan la carta en la mesa y piden al mesero. ¿Buscas un sitio
            web completo para tu restaurante?{' '}
            <a href="/demos/aura-restaurant" className="font-semibold text-electric-300 underline-offset-2 hover:underline">
              Mira la demo de Aura Restaurant
            </a>
            .
          </p>
        </Reveal>

        {/* Escena interactiva */}
        <div ref={viewRef} className="mt-14 grid items-center gap-10 lg:grid-cols-[1.05fr_auto_0.9fr] lg:gap-8">
          {/* Mesa del restaurante (en móvil se recoge cuando la carta está abierta) */}
          <div
            className={cn(
              'grid transition-[grid-template-rows,opacity] duration-700 ease-out lg:grid-rows-[1fr]! lg:opacity-100!',
              stage === 'menu' ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100',
            )}
          >
            <div className="min-h-0 overflow-hidden lg:overflow-visible">
              <TableScene dimmed={stage === 'menu'}>
                <div className="w-full">
                  <TableCard url={menuUrl} stage={stage} />
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={scan}
                      disabled={stage === 'scanning'}
                      className={buttonClass({ className: 'shadow-[0_12px_30px_-8px_rgb(0_0_0/0.8)]' })}
                    >
                      <span className="relative inline-flex items-center gap-2">
                        <ScanLine className="size-4" aria-hidden />
                        {stage === 'scanning' ? 'Escaneando…' : stage === 'menu' ? 'Escanear de nuevo' : 'Simular escaneo'}
                      </span>
                    </button>
                  </div>
                </div>
              </TableScene>
            </div>
          </div>

          {/* Teléfono: protagonista */}
          <div
            className={cn(
              'relative mx-auto transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0',
              stage === 'idle' && 'lg:rotate-[4deg]',
              stage === 'scanning' && 'lg:-translate-x-8 lg:-rotate-[4deg]',
              stage === 'menu' && 'lg:scale-[1.04]',
            )}
          >
            <div className={cn(buzz && 'phone-buzz')}>
              <Phone className="w-[min(290px,78vw)] lg:w-[300px]" dark={stage !== 'menu'}>
                {stage === 'menu' ? (
                  <div key={runs} className="app-open absolute inset-0 flex flex-col bg-[#FBF6EE]">
                    <div className="h-9 shrink-0" />
                    {/* Barra del navegador con progreso de carga */}
                    <div className="relative mx-3 mb-1.5 flex h-7 shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-lg bg-[#1F1A17]/[0.06] text-[11px] font-medium text-[#1F1A17]/70">
                      <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden /> {restaurant.domain}
                      <span
                        className="absolute bottom-0 left-0 h-0.5 bg-[#C2562F] transition-opacity duration-300"
                        style={{ animation: `load-bar ${durations.page}ms ease-out forwards`, opacity: pageLoaded ? 0 : 1 }}
                        aria-hidden
                      />
                    </div>
                    <div className="relative min-h-0 flex-1">
                      <MenuApp embedded />
                      {/* Pantalla de carga breve, como al abrir una web */}
                      <div
                        className={cn(
                          'absolute inset-0 z-40 grid place-items-center bg-[#FBF6EE] transition-opacity duration-500',
                          pageLoaded ? 'pointer-events-none opacity-0' : 'opacity-100',
                        )}
                        aria-hidden
                      >
                        <div className="text-center">
                          <span className="mx-auto grid size-14 animate-pulse place-items-center rounded-2xl bg-[#C2562F] text-white shadow-lg">
                            <UtensilsCrossed className="size-6" />
                          </span>
                          <p className="mt-3 text-lg font-medium text-[#1F1A17]" style={{ fontFamily: '"Fraunces", Georgia, serif' }}>
                            {restaurant.name}
                          </p>
                          <p className="mt-1 text-[11px] text-[#1F1A17]/50">Cargando la carta…</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <CameraView url={menuUrl} active={stage === 'scanning'} phase={phase} />
                )}
              </Phone>
            </div>

            {/* Progreso del escaneo */}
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
                  key={`${runs}-${stage}`}
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="url(#qr-progress)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="94.25"
                  style={{ strokeDashoffset: 94.25, animation: stage === 'scanning' ? `qr-dash ${durations.done}ms linear forwards` : 'none' }}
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

          {/* Pasos y explicación */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-violet-300 uppercase">Así funciona</p>
              <p className="mt-2 flex items-center gap-2 text-lg font-bold text-white" aria-live="polite">
                <span
                  className={cn(
                    'size-2.5 rounded-full',
                    stage === 'idle' && 'bg-mist',
                    (stage === 'scanning' || (stage === 'menu' && !pageLoaded)) && 'animate-pulse bg-electric',
                    stage === 'menu' && pageLoaded && 'bg-emerald-400',
                  )}
                  aria-hidden
                />
                {status}
              </p>
            </div>

            <ol className="relative space-y-3">
              <span className="absolute top-4 bottom-4 left-4 w-px bg-white/10" aria-hidden />
              {steps.map((s, i) => {
                const done = stepDone(i)
                return (
                  <li key={s.label} className={cn('relative flex items-center gap-3 text-sm transition-colors duration-300', done ? 'text-white' : 'text-mist')}>
                    <span
                      className={cn(
                        'relative grid size-8 shrink-0 place-items-center rounded-xl transition-all duration-500',
                        done ? 'bg-brand-gradient text-white' : 'bg-ink text-mist ring-1 ring-white/10',
                      )}
                    >
                      <s.icon className="size-4" aria-hidden />
                    </span>
                    <span>
                      <span className="mr-1.5 text-xs text-mist">0{i + 1}</span>
                      {s.label}
                    </span>
                  </li>
                )
              })}
            </ol>

            <p className="rounded-2xl bg-white/[0.04] p-4 text-sm leading-relaxed text-mist ring-1 ring-white/5">{explanation}</p>

            <div className="flex flex-wrap items-center gap-2">
              {stage === 'menu' && (
                <button type="button" onClick={reset} className={buttonClass({ variant: 'secondary', size: 'sm' })}>
                  <span className="relative inline-flex items-center gap-1.5">
                    <RotateCcw className="size-4" aria-hidden /> Reiniciar experiencia
                  </span>
                </button>
              )}
              <a href={MENU_PATH} target="_blank" rel="noopener" className={buttonClass({ variant: 'ghost', size: 'sm', className: 'px-2' })}>
                <span className="relative inline-flex items-center gap-1.5">
                  Abrir la carta completa <ExternalLink className="size-3.5" aria-hidden />
                </span>
              </a>
            </div>
            <p className="text-xs text-mist/80">El código QR es real: escanéalo con tu celular para abrir la carta en tu propio teléfono.</p>
          </div>
        </div>

        {/* Ventajas del servicio */}
        <div className="mt-24">
          <Reveal className="text-center">
            <h3 className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
              Una carta moderna, <span className="text-gradient">sin reimprimir.</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-mist">
              Nosotros nos encargamos de mantenerla al día: nos envías los cambios de precios, platos nuevos o productos agotados y los
              publicamos por ti, según las condiciones acordadas.
            </p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal
                as="li"
                key={b.title}
                delay={(i % 4) * 70}
                className="group rounded-2xl border border-white/[0.07] bg-ink/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 sm:p-5"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-white/5 text-electric-300 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                  <b.icon className="size-5" aria-hidden />
                </span>
                <p className="mt-3 text-sm leading-snug font-semibold text-white">{b.title}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* CTA final */}
        <Reveal className="mt-12">
          <div
            className={cn(
              'gradient-border relative flex flex-col items-center gap-6 overflow-hidden rounded-[28px] bg-surface/80 p-8 text-center transition-shadow duration-700 sm:p-10 lg:flex-row lg:text-left',
              runs > 0 && 'shadow-[0_30px_80px_-30px_rgb(139_44_255/0.6)]',
            )}
          >
            <div className="flex-1">
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-balance text-white sm:text-3xl">
                ¿Quieres una carta digital como esta para tu negocio?
              </h3>
              <p className="mt-3 max-w-2xl text-mist">
                En Vantage Web diseñamos menús digitales personalizados para restaurantes, cafeterías y panaderías. Haz que tu carta sea más
                visual, moderna y fácil de consultar.
              </p>
            </div>
            <a {...contactLink(messages.menu)} className={buttonClass({ size: 'lg', className: 'shrink-0' })}>
              <span className="relative inline-flex items-center gap-2">
                <ContactIcon className="size-5" /> Quiero mi menú digital
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
