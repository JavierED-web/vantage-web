import { Code2, Layers, Rocket } from 'lucide-react'
import { img } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const facts = [
  { icon: Layers, value: '8', label: 'Sectores en nuestro portafolio' },
  { icon: Code2, value: '100%', label: 'Código a medida, sin plantillas' },
  { icon: Rocket, value: 'SEO', label: 'Básico incluido en cada web' },
]

export function About() {
  return (
    <section id="nosotros" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="gradient-border relative overflow-hidden rounded-3xl">
            <img
              src={img('1551434678-e076c223a692', 1000, 1100)}
              alt="Equipo de diseño y desarrollo trabajando en un proyecto web"
              loading="lazy"
              decoding="async"
              className="aspect-[10/11] w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-px border-t border-white/10 bg-white/10">
              {facts.map((f) => (
                <div key={f.label} className="bg-ink/80 p-4 backdrop-blur sm:p-5">
                  <f.icon className="size-4 text-violet-300" aria-hidden />
                  <p className="mt-2 text-xl font-extrabold text-white sm:text-2xl">{f.value}</p>
                  <p className="text-[11px] leading-snug text-mist sm:text-xs">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass animate-float absolute -top-6 -right-2 hidden rounded-2xl p-4 shadow-2xl sm:block lg:-right-8">
            <img src={img('1559028012-481c04fa702d', 360, 240)} alt="" loading="lazy" className="h-28 w-44 rounded-xl object-cover" />
            <p className="mt-2 text-xs font-semibold text-white">Diseño → Código → Lanzamiento</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Sobre Vantage Web"
            title={
              <>
                Construimos experiencias digitales, <span className="text-gradient">no solamente páginas web.</span>
              </>
            }
          />
          <Reveal delay={100} className="mt-6 space-y-4 text-base leading-relaxed text-mist sm:text-lg">
            <p>En Vantage Web creemos que cada negocio merece una presencia digital que refleje su calidad, personalidad y visión.</p>
            <p>
              Nuestro propósito es ayudar a emprendedores, negocios y empresas a destacar en internet mediante diseños modernos,
              funcionales y estratégicos.
            </p>
            <p className="text-white">Queremos transformar ideas en experiencias digitales que generen confianza y oportunidades.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
