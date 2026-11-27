import { useMemo, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { projects } from '../../data/projects'
import { scrollToId } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { PortfolioCard } from './PortfolioCard'
import { PortfolioFilters, type FilterId } from './PortfolioFilters'

export function Portfolio() {
  const [filter, setFilter] = useState<FilterId>('todos')
  const list = useMemo(() => (filter === 'todos' ? projects : projects.filter((p) => p.group === filter)), [filter])

  return (
    <section id="disenos" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="pointer-events-none absolute top-40 left-0 h-96 w-96 rounded-full bg-violet/10 blur-[120px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Portafolio"
          title={
            <>
              Diseños que <span className="text-gradient">transforman negocios.</span>
            </>
          }
          description="Explora nuestras propuestas de diseño web y descubre cómo una buena presencia digital puede transformar la imagen de cualquier negocio."
        />

        <Reveal delay={100} className="mt-10">
          <PortfolioFilters value={filter} onChange={setFilter} />
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {list.length} diseños mostrados
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <div key={`${filter}-${p.slug}`} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <PortfolioCard project={p} />
            </div>
          ))}
          {filter === 'todos' && (
            <div className="animate-fade-up md:col-span-2 lg:col-span-1" style={{ animationDelay: `${list.length * 70}ms` }}>
              <div className="gradient-border relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-carbon p-7">
                <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-violet/25 blur-3xl" aria-hidden />
                <div className="relative">
                  <span className="bg-brand-gradient grid size-12 place-items-center rounded-2xl text-white">
                    <Plus className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">¿Tu negocio no está aquí?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Diseñamos para cualquier sector: consultorios, academias, hoteles, tiendas de ropa, abogados y mucho más.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId('contacto')}
                  className="relative mt-8 inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
                >
                  Cuéntanos tu idea <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          )}
        </div>

        <Reveal className="mt-10 text-center text-sm text-mist">
          Todos los proyectos mostrados son <strong className="text-white">demostraciones conceptuales</strong> creadas por Vantage Web.
        </Reveal>
      </div>
    </section>
  )
}
