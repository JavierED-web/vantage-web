import { ArrowUpRight } from 'lucide-react'
import { services } from '../../data/content'
import { scrollToId } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

export function Services() {
  return (
    <section id="servicios" className="relative border-y border-white/5 bg-carbon/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow="Servicios"
          title={
            <>
              ¿Qué podemos crear <span className="text-gradient">para tu negocio?</span>
            </>
          }
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => scrollToId('contacto')}
                className="group relative flex h-full w-full flex-col bg-ink p-7 text-left transition-colors duration-500 hover:bg-surface sm:p-8"
              >
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(400px circle at 0% 0%, rgb(139 44 255 / 0.12), transparent 60%)' }}
                  aria-hidden
                />
                <span className="relative flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/5 text-violet-300 ring-1 ring-white/10 transition-all duration-500 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
                    <s.icon className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight className="size-5 text-mist/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden />
                </span>
                <span className="relative mt-8 text-lg font-bold text-white">{s.title}</span>
                <span className="relative mt-2 text-sm leading-relaxed text-mist">{s.text}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
