import { benefits } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

export function Benefits() {
  return (
    <section id="ventajas" aria-labelledby="ventajas-title" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-electric/10 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="ventajas-title"
            align="left"
            eyebrow="Ventajas"
            title={
              <>
                No se trata solamente de <span className="text-gradient">tener una página web.</span>
              </>
            }
            description="Se trata de tener una herramienta que trabaje por tu negocio las 24 horas: que inspire confianza, se encuentre fácil y convierta visitas en clientes."
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <Reveal
              as="li"
              key={b.title}
              delay={(i % 2) * 80}
              className="group rounded-2xl border border-white/[0.07] bg-carbon/70 p-5 transition-all duration-300 hover:border-violet/40 hover:bg-surface"
            >
              <b.icon className="size-6 text-electric-300 transition-transform duration-300 group-hover:scale-110" aria-hidden />
              <h3 className="mt-4 font-bold text-white">{b.title}</h3>
              <p className="mt-1 text-sm text-mist">{b.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
