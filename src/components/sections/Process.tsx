import { process } from '../../data/content'
import { useInView } from '../../hooks'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

export function Process() {
  const { ref, inView } = useInView<HTMLOListElement>({ threshold: 0.3 })

  return (
    <section id="proceso" aria-labelledby="proceso-title" className="relative border-y border-white/5 bg-carbon/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="proceso-title"
          eyebrow="Proceso"
          title={
            <>
              De la idea al lanzamiento, <span className="text-gradient">en cuatro pasos</span>
            </>
          }
          description="Un proceso claro, sin tecnicismos, en el que siempre sabes en qué etapa está tu proyecto."
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* Línea de progreso */}
          <span className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-white/10 lg:block" aria-hidden>
            <span
              className={cn('block h-full origin-left bg-gradient-to-r from-violet to-electric transition-transform duration-[1600ms] ease-out', inView ? 'scale-x-100' : 'scale-x-0')}
            />
          </span>
          <span className="absolute top-0 bottom-0 left-7 w-px bg-gradient-to-b from-violet via-electric/50 to-transparent lg:hidden" aria-hidden />

          {process.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 150} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink text-lg font-extrabold text-white shadow-[0_0_0_6px_var(--color-ink)]">
                <span className="text-gradient">{step.n}</span>
              </span>
              <div className="pt-2 lg:pt-6">
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
