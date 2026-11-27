import { useState } from 'react'
import { Check } from 'lucide-react'
import Hero, { novaFont } from './Hero'
import { cn, img } from '../../lib/utils'

const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const
const schedule: Record<(typeof days)[number], Array<[string, string, string]>> = {
  Lun: [['6:00', 'Cross Training', 'Coach Dani'], ['12:30', 'Spinning', 'Coach Sara'], ['19:00', 'Boxeo', 'Coach Leo']],
  Mar: [['6:00', 'Fuerza', 'Coach Leo'], ['18:00', 'HIIT', 'Coach Sara'], ['20:00', 'Yoga', 'Coach Ana']],
  Mié: [['6:00', 'Cross Training', 'Coach Dani'], ['12:30', 'Funcional', 'Coach Ana'], ['19:00', 'Boxeo', 'Coach Leo']],
  Jue: [['6:00', 'Fuerza', 'Coach Leo'], ['18:00', 'Spinning', 'Coach Sara'], ['20:00', 'Movilidad', 'Coach Ana']],
  Vie: [['6:00', 'HIIT', 'Coach Sara'], ['18:00', 'Cross Training', 'Coach Dani']],
  Sáb: [['8:00', 'Bootcamp', 'Todo el equipo'], ['10:00', 'Yoga', 'Coach Ana']],
}

const plans = [
  { name: 'Básico', monthly: 89, features: ['Zona de pesas y cardio', 'Horario completo', 'App de seguimiento'] },
  { name: 'Pro', monthly: 139, featured: true, features: ['Todo lo del Básico', 'Clases grupales ilimitadas', 'Evaluación física mensual'] },
  { name: 'Elite', monthly: 229, features: ['Todo lo del Pro', '8 sesiones con entrenador', 'Plan nutricional'] },
]

export default function FitnessPage() {
  const [day, setDay] = useState<(typeof days)[number]>('Lun')
  const [annual, setAnnual] = useState(false)

  return (
    <div className="@container bg-black text-white">
      <Hero />

      <section id="nova-clases" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-6xl uppercase @3xl:text-7xl" style={novaFont}>
          Horario de <span className="text-[#C6FF00]">clases</span>
        </h2>
        <div role="tablist" className="no-scrollbar mt-8 flex gap-2 overflow-x-auto">
          {days.map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={day === d}
              onClick={() => setDay(d)}
              className={cn('shrink-0 -skew-x-12 px-6 py-3 font-bold uppercase transition', day === d ? 'bg-[#C6FF00] text-black' : 'bg-white/5 text-white/60 hover:text-white')}
            >
              <span className="inline-block skew-x-12">{d}</span>
            </button>
          ))}
        </div>
        <ul key={day} className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {schedule[day].map(([time, name, coach]) => (
            <li key={time + name} className="animate-fade-up grid grid-cols-[80px_1fr] items-center gap-4 py-5 @3xl:grid-cols-[120px_1fr_auto]">
              <span className="text-3xl text-[#C6FF00]" style={novaFont}>{time}</span>
              <span className="text-2xl uppercase" style={novaFont}>{name}</span>
              <span className="col-start-2 text-sm text-white/50 @3xl:col-start-auto">{coach}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative h-[380px] overflow-hidden">
        <img src={img('1571902943202-507ec2618e8f', 1800, 800)} alt="Interior del gimnasio" loading="lazy" className="size-full object-cover grayscale" />
        <div className="absolute inset-0 grid place-items-center bg-black/60 text-center">
          <p className="px-6 text-5xl uppercase @3xl:text-7xl" style={novaFont}>
            Sin excusas. <span className="text-[#C6FF00]">Solo resultados.</span>
          </p>
        </div>
      </section>

      <section id="nova-planes" className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-6xl uppercase @3xl:text-7xl" style={novaFont}>Planes</h2>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span className={cn(!annual && 'text-[#C6FF00]')}>Mensual</span>
            <button
              role="switch"
              aria-checked={annual}
              aria-label="Pago anual"
              onClick={() => setAnnual((a) => !a)}
              className="relative h-8 w-14 rounded-full bg-white/10"
            >
              <span className={cn('absolute top-1 size-6 rounded-full bg-[#C6FF00] transition-all', annual ? 'left-7' : 'left-1')} />
            </button>
            <span className={cn(annual && 'text-[#C6FF00]')}>Anual −20%</span>
          </div>
        </div>
        <div className="mt-10 grid gap-5 @5xl:grid-cols-3">
          {plans.map((p) => {
            const price = annual ? Math.round(p.monthly * 0.8) : p.monthly
            return (
              <article key={p.name} className={cn('flex flex-col p-8', p.featured ? 'bg-[#C6FF00] text-black' : 'bg-white/5')}>
                <h3 className="text-3xl uppercase" style={novaFont}>{p.name}</h3>
                <p className="mt-4 text-6xl" style={novaFont}>
                  ${price}
                  <span className="text-lg">mil/mes</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2"><Check className="size-5 shrink-0" /> {f}</li>
                  ))}
                </ul>
                <button className={cn('mt-8 py-4 font-bold uppercase', p.featured ? 'bg-black text-[#C6FF00]' : 'bg-[#C6FF00] text-black')}>
                  Elegir {p.name}
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40 uppercase">Nova Fitness · Proyecto conceptual</footer>
    </div>
  )
}
