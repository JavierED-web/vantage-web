import { ArrowUpRight, Check, Minus, QrCode, Sparkles, Zap } from 'lucide-react'
import { launchOffer, plans, pricingNote, formatCOP } from '../../data/offer'
import { messages, contactLink } from '../../config/site'
import { cn, scrollToId } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { buttonClass } from '../ui/Button'
import { ContactIcon } from '../layout/WhatsAppButton'

export function Offer() {
  return (
    <section id="planes" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="pointer-events-none absolute top-24 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Planes y precios"
          title={
            <>
              Una solución, <span className="text-gradient">no solo una página.</span>
            </>
          }
          description="Precios de referencia desde el primer mensaje, para que sepas cuánto invertir antes de empezar."
        />

        {/* Oferta de lanzamiento */}
        <Reveal delay={100} className="mt-14">
          <article
            aria-labelledby="launch-title"
            className="gradient-border relative grid overflow-hidden rounded-[32px] bg-carbon lg:grid-cols-[1.25fr_1fr]"
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
            <div className="relative p-7 sm:p-10">
              <p className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-white uppercase">
                <Zap className="size-3.5 fill-current" aria-hidden /> {launchOffer.badge}
              </p>
              <h3 id="launch-title" className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-[2.6rem]">
                {launchOffer.title}
              </h3>
              <p className="mt-4 max-w-lg leading-relaxed text-mist">{launchOffer.description}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {launchOffer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <span className="bg-brand-gradient mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                      <Check className="size-3 text-white" strokeWidth={3} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex flex-col justify-center border-t border-white/10 bg-white/[0.03] p-7 sm:p-10 lg:border-t-0 lg:border-l">
              <p className="text-sm font-semibold text-mist">Desde</p>
              <p className="mt-1 flex items-baseline gap-2">
                <span className="text-gradient text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">{formatCOP(launchOffer.price)}</span>
                <span className="text-sm font-bold text-mist">COP</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{launchOffer.priceNote}</p>
              <a
                {...contactLink(messages.offer)}
                className={buttonClass({ size: 'lg', className: 'mt-7 w-full' })}
              >
                <span className="relative inline-flex items-center gap-2">
                  <ContactIcon className="size-5" /> Quiero esta oferta
                </span>
              </a>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-mist">
                <Sparkles className="size-3.5 text-violet-300" aria-hidden /> Te respondemos con una propuesta sin compromiso
              </p>
            </div>
          </article>
        </Reveal>

        {/* Paquetes */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <Reveal>
            <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Paquetes</h3>
            <p className="mt-1 text-sm text-mist">Elige un punto de partida: lo ajustamos a lo que tu negocio necesita.</p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 80} className="h-full">
              <article
                className={cn(
                  'relative flex h-full flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5',
                  plan.featured
                    ? 'gradient-border bg-surface shadow-[0_30px_60px_-30px_rgb(139_44_255/0.6)]'
                    : 'border border-white/[0.07] bg-carbon/80 hover:border-white/15',
                )}
              >
                {plan.featured && (
                  <span className="bg-brand-gradient absolute -top-3 left-6 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                    Recomendado
                  </span>
                )}
                <h4 className="text-lg font-bold text-white">{plan.name}</h4>
                <p className="mt-1 text-sm font-semibold text-white/85">{plan.solves}</p>
                <p className="mt-1 text-[13px] text-mist">{plan.idealFor}</p>
                <p className="mt-5 text-xs font-semibold text-mist">Desde</p>
                <p className="text-3xl font-extrabold tracking-[-0.03em] text-white">
                  {formatCOP(plan.priceFrom)} <span className="text-xs font-bold tracking-normal text-mist">COP</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/5 pt-5" aria-label={`Incluye el paquete ${plan.name}`}>
                  {plan.includes.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-electric-300" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                {plan.excludes && (
                  <ul className="mt-4 space-y-1.5" aria-label={`No incluye el paquete ${plan.name}`}>
                    {plan.excludes.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-mist">
                        <Minus className="mt-0.5 size-3.5 shrink-0" aria-hidden /> No incluye: {f.charAt(0).toLowerCase() + f.slice(1)}
                      </li>
                    ))}
                  </ul>
                )}
                {plan.id === 'menu' && (
                  <a href="#menu-qr" onClick={(e) => { e.preventDefault(); scrollToId('menu-qr') }} className="mt-4 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-electric-300 hover:text-white">
                    <QrCode className="size-4" aria-hidden /> Probar la demo interactiva
                  </a>
                )}
                <a
                  {...contactLink(messages.plan(plan.name))}
                  className={cn(
                    'mt-7 inline-flex h-11 items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition',
                    plan.featured ? 'bg-white text-ink hover:bg-white/90' : 'text-white ring-1 ring-white/15 hover:bg-white/5 hover:ring-white/30',
                  )}
                >
                  Elegir {plan.name} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm leading-relaxed text-mist">
            <strong className="text-white">Precios iniciales en pesos colombianos.</strong> {pricingNote}
          </p>
          <a {...contactLink()} className="inline-block shrink-0 py-2.5 text-sm font-semibold text-electric-300 hover:text-white">
            ¿Dudas? Escríbenos →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
