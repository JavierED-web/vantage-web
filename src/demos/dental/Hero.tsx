import { CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const dentalFont = { fontFamily: '"Outfit", ui-sans-serif, sans-serif' }

export default function DentalHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-white text-[#0F2A3A]" style={dentalFont}>
      <section className={`relative overflow-hidden bg-gradient-to-br from-[#E9FAFB] via-white to-white ${preview ? 'min-h-[800px]' : ''}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="flex items-center gap-2 text-2xl font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-[#14B8C4] text-white">
              <Sparkles className="size-4" />
            </span>
            Dental<span className="text-[#14B8C4]">Care</span>
          </span>
          <ul className="hidden gap-8 text-[15px] text-[#0F2A3A]/70 @3xl:flex">
            <li><a href="#dental-tratamientos">Tratamientos</a></li>
            <li><a href="#dental-financiacion">Financiación</a></li>
          </ul>
          <a href="#dental-financiacion" className="rounded-xl bg-[#0F2A3A] px-5 py-3 text-sm font-medium text-white">
            Valoración gratis
          </a>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-8 pb-20 @5xl:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#14B8C4]/10 px-3 py-1.5 text-sm font-medium text-[#0E8A93]">
              <ShieldCheck className="size-4" /> Odontología sin dolor
            </p>
            <Title className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tight @5xl:text-7xl">
              Una sonrisa sana empieza con <span className="text-[#14B8C4]">confianza</span>.
            </Title>
            <p className="mt-6 max-w-lg text-lg text-[#0F2A3A]/60">
              Ortodoncia invisible, implantes y estética dental con tecnología digital y especialistas certificados.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#dental-financiacion" className="inline-flex items-center gap-2 rounded-xl bg-[#14B8C4] px-7 py-4 font-medium text-white shadow-lg shadow-[#14B8C4]/30">
                <CalendarCheck className="size-5" /> Agendar valoración
              </a>
              <a href="#dental-tratamientos" className="rounded-xl bg-[#F1F5F7] px-7 py-4 font-medium">Tratamientos</a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[['15k+', 'Pacientes'], ['12', 'Especialistas'], ['0%', 'Interés']].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-3xl font-semibold">{n}</dd>
                  <dd className="text-sm text-[#0F2A3A]/50">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <img
              src={img('1609840114035-3c981b782dfe', preview ? 700 : 1100, preview ? 820 : 1300)}
              alt="Paciente sonriendo con alineador transparente"
              className="aspect-[6/7] w-full rounded-[32px] object-cover"
              loading={preview ? 'lazy' : 'eager'}
            />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-sm text-[#0F2A3A]/50">Próxima cita</p>
              <p className="font-semibold">Hoy · 3:30 p. m.</p>
            </div>
            <div className="absolute top-6 -right-4 rounded-2xl bg-[#0F2A3A] p-4 text-white shadow-xl">
              <p className="text-2xl font-semibold">4,9 ★</p>
              <p className="text-xs text-white/60">Reseñas verificadas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
