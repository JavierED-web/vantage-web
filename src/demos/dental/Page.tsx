import { useState } from 'react'
import { Check, Smile, Sparkles, Stethoscope, Wrench } from 'lucide-react'
import Hero, { dentalFont } from './Hero'
import { img } from '../../lib/utils'

const treatments = [
  { icon: Smile, name: 'Ortodoncia invisible', text: 'Alineadores transparentes con plan digital 3D.', from: 4800000 },
  { icon: Wrench, name: 'Implantes dentales', text: 'Titanio de grado médico y guía quirúrgica.', from: 3200000 },
  { icon: Sparkles, name: 'Diseño de sonrisa', text: 'Carillas y blanqueamiento personalizados.', from: 2500000 },
  { icon: Stethoscope, name: 'Odontología general', text: 'Limpiezas, resinas y controles preventivos.', from: 120000 },
]
const cop = (n: number) => `$${Math.round(n).toLocaleString('es-CO')}`

export default function DentalPage() {
  const [index, setIndex] = useState(0)
  const [months, setMonths] = useState(12)
  const price = treatments[index].from
  const monthly = price / months

  return (
    <div className="@container bg-white text-[#0F2A3A]" style={dentalFont}>
      <Hero />

      <section id="dental-tratamientos" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="max-w-xl text-4xl font-semibold tracking-tight @3xl:text-5xl">Tratamientos pensados para ti</h2>
        <div className="mt-12 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-4">
          {treatments.map((t) => (
            <article key={t.name} className="group rounded-3xl border border-[#0F2A3A]/8 p-6 transition hover:border-[#14B8C4] hover:shadow-xl hover:shadow-[#14B8C4]/10">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#E9FAFB] text-[#14B8C4] transition group-hover:bg-[#14B8C4] group-hover:text-white">
                <t.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{t.name}</h3>
              <p className="mt-2 text-[#0F2A3A]/60">{t.text}</p>
              <p className="mt-4 text-sm text-[#0E8A93]">Desde {cop(t.from)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0F2A3A] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 @5xl:grid-cols-2">
          <img src={img('1598256989800-fe5f95da9787', 900, 700)} alt="Consultorio odontológico moderno" loading="lazy" className="aspect-[9/7] w-full rounded-[32px] object-cover" />
          <div>
            <h2 className="text-4xl font-semibold tracking-tight">Tecnología que se nota en cada visita</h2>
            <ul className="mt-8 space-y-4">
              {['Radiografía digital con 90% menos radiación', 'Escáner intraoral: sin moldes incómodos', 'Sedación consciente para pacientes ansiosos', 'Protocolos de esterilización certificados'].map((f) => (
                <li key={f} className="flex gap-3 text-white/80">
                  <Check className="mt-0.5 size-5 shrink-0 text-[#14B8C4]" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="dental-financiacion" className="mx-auto max-w-4xl px-6 py-24">
        <div className="rounded-[32px] bg-[#E9FAFB] p-8 @3xl:p-12">
          <h2 className="text-4xl font-semibold tracking-tight">Calcula tu financiación</h2>
          <p className="mt-2 text-[#0F2A3A]/60">Hasta 24 meses sin interés. Valores de referencia.</p>
          <div className="mt-8 grid gap-8 @3xl:grid-cols-2">
            <div className="space-y-6">
              <label className="block">
                <span className="text-sm font-medium">Tratamiento</span>
                <select value={index} onChange={(e) => setIndex(Number(e.target.value))} className="mt-2 h-12 w-full rounded-xl bg-white px-4">
                  {treatments.map((t, i) => (
                    <option key={t.name} value={i}>{t.name}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="flex justify-between text-sm font-medium">
                  Plazo <span className="text-[#0E8A93]">{months} meses</span>
                </span>
                <input type="range" min={3} max={24} step={3} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-3 w-full accent-[#14B8C4]" />
              </label>
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-white p-6 text-center">
              <p className="text-sm text-[#0F2A3A]/50">Cuota mensual estimada</p>
              <p className="mt-1 text-4xl font-semibold text-[#0E8A93]" aria-live="polite">{cop(monthly)}</p>
              <p className="mt-1 text-xs text-[#0F2A3A]/50">Total {cop(price)} · 0% interés</p>
              <a href="#dental-financiacion" className="mt-5 rounded-xl bg-[#14B8C4] py-3 font-medium text-white">Agendar valoración gratis</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0F2A3A]/10 py-8 text-center text-sm text-[#0F2A3A]/50">DentalCare · Proyecto conceptual</footer>
    </div>
  )
}
