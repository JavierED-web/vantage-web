import { ArrowRight, Check, Gauge, MessageCircle, Smartphone, Sparkles } from 'lucide-react'
import { contactLink, messages } from '../../config/site'
import { scrollToId } from '../../lib/utils'
import { ContactIcon } from '../layout/WhatsAppButton'
import { buttonClass } from '../ui/Button'
import { BrowserFrame, DemoPreview } from '../ui/DemoPreview'

const chips = [
  { icon: Smartphone, label: 'Mobile-first', className: 'top-[6%] -left-4 sm:-left-10' },
  { icon: Gauge, label: 'Carga optimizada', className: 'top-[46%] -right-3 sm:-right-8' },
  { icon: MessageCircle, label: 'WhatsApp integrado', className: 'bottom-[8%] left-[12%]' },
]

export function Hero() {
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Fondo */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet/25 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute top-[40%] -right-40 h-[420px] w-[520px] rounded-full bg-electric/20 blur-[120px]" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#planes"
            onClick={go('planes')}
            className="animate-fade-up glass group mx-auto inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm text-mist transition hover:border-violet/50 hover:text-white"
          >
            <span className="bg-brand-gradient grid size-6 place-items-center rounded-full text-white">
              <Sparkles className="size-3.5" aria-hidden />
            </span>
            <span>
              <strong className="font-semibold text-white">Oferta<span className="hidden min-[400px]:inline"> de lanzamiento</span></strong>
              <span className="hidden sm:inline"> · páginas web</span> desde $350.000
            </span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <h1
            className="animate-fade-up mt-7 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Tu negocio merece una presencia digital <span className="text-gradient">a otro nivel.</span>
          </h1>
          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg" style={{ animationDelay: '160ms' }}>
            Diseñamos y desarrollamos <strong className="font-semibold text-white">páginas web, landing pages, tiendas online y cartas
            digitales QR</strong> para negocios que quieren verse profesionales en internet y conseguir más clientes.
          </p>
          <div className="animate-fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
            <a {...contactLink(messages.quote)} className={buttonClass({ size: 'lg' })}>
              <span className="relative inline-flex items-center gap-2">
                <ContactIcon className="size-5" /> Solicitar cotización
              </span>
            </a>
            <a href="#disenos" onClick={go('disenos')} className={buttonClass({ variant: 'secondary', size: 'lg' })}>
              <span className="relative inline-flex items-center gap-2">
                Explorar proyectos <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
              </span>
            </a>
          </div>
          <ul
            className="animate-fade-up mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-mist"
            style={{ animationDelay: '300ms' }}
            aria-label="Lo que incluye trabajar con nosotros"
          >
            {['Diseño a medida', 'Adaptado a celulares', 'Precio claro antes de empezar'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-electric-300" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Composición de pantallas */}
        <div className="animate-fade-up relative mx-auto mt-16 max-w-5xl sm:mt-20" style={{ animationDelay: '320ms' }}>
          <div className="relative mx-auto w-[92%] [perspective:2000px]">
            <div className="transition-transform duration-700 [transform:rotateX(8deg)] hover:[transform:rotateX(2deg)]">
              <BrowserFrame url="aura-restaurant.vantageweb.co" className="gradient-border rounded-2xl">
                <DemoPreview slug="aura-restaurant" />
              </BrowserFrame>
            </div>
          </div>

          <div className="animate-float absolute -bottom-6 -left-2 hidden w-[36%] sm:block lg:-left-10">
            <BrowserFrame url="nova-fitness.vantageweb.co">
              <DemoPreview slug="nova-fitness" />
            </BrowserFrame>
          </div>

          <div className="animate-float absolute -right-2 -bottom-10 w-[30%] max-w-[190px] sm:w-[20%] lg:-right-8" style={{ animationDelay: '-3.5s' }}>
            <div className="overflow-hidden rounded-[22px] border-[5px] border-[#1c1c24] bg-black shadow-2xl shadow-black/70">
              <DemoPreview slug="vantage-veterinary" virtualWidth={390} ratio={2.05} />
            </div>
          </div>

          {chips.map((c, i) => (
            <span
              key={c.label}
              className={`glass animate-float absolute hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-white shadow-xl md:inline-flex ${c.className}`}
              style={{ animationDelay: `${-i * 2}s` }}
            >
              <c.icon className="size-4 text-electric-300" aria-hidden /> {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
