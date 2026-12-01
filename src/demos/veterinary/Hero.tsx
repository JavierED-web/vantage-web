import { HeartPulse, PawPrint, Star } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const vetFont = { fontFamily: '"Fraunces", Georgia, serif' }

export default function VetHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-[#FAF8F3] text-[#202824]">
      <section className={`relative overflow-hidden ${preview ? 'min-h-[800px]' : ''}`}>
        <div className="absolute -top-40 -right-40 size-[600px] rounded-full bg-[#E8F4EE] blur-3xl" aria-hidden />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="flex items-center gap-2 text-xl font-semibold text-[#173F35]" style={vetFont}>
            <span className="grid size-9 place-items-center rounded-xl bg-[#173F35] text-[#E8F4EE]">
              <PawPrint className="size-5" />
            </span>
            Vantage<span className="text-[#3D8B72]">Vet</span>
          </span>
          <ul className="hidden gap-8 text-sm font-medium text-[#202824]/70 @3xl:flex">
            <li><a href="#vet-servicios">Servicios</a></li>
            <li><a href="#vet-equipo">Equipo</a></li>
            <li><a href="#vet-cita">Citas</a></li>
          </ul>
          <a href="#vet-cita" className="rounded-full bg-[#173F35] px-5 py-2.5 text-sm font-semibold text-white">
            Agendar cita
          </a>
        </nav>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-6 pb-16 @5xl:grid-cols-2 @5xl:pt-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#3D8B72] shadow-sm">
              <span className="size-2 rounded-full bg-emerald-500" /> Urgencias abiertas 24/7
            </p>
            <Title className="mt-6 text-5xl leading-[1.02] font-medium tracking-tight text-[#173F35] @5xl:text-7xl" style={vetFont}>
              El bienestar de tu mascota, <em className="text-[#3D8B72]">nuestra prioridad.</em>
            </Title>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#5B6862]">
              Medicina veterinaria con calma, tecnología moderna y un equipo que trata a tu compañero como familia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#vet-cita" className="rounded-full bg-[#173F35] px-7 py-4 font-semibold text-white">
                Agendar una cita
              </a>
              <a href="#vet-servicios" className="rounded-full bg-white px-7 py-4 font-semibold text-[#173F35] ring-1 ring-[#173F35]/15">
                Ver servicios
              </a>
            </div>
            <div className="mt-10 flex items-center gap-2 text-sm text-[#5B6862]">
              <span className="flex text-[#F2B33D]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              4,9 · más de 1.200 familias atendidas
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[40px] shadow-2xl shadow-[#173F35]/20">
              <img
                src={img('1628009368231-7bb7cfcb0def', preview ? 600 : 1000, preview ? 750 : 1250)}
                alt="Veterinaria revisando a un gato"
                className="size-full object-cover"
                loading={preview ? 'lazy' : 'eager'}
              />
            </div>
            <div className="absolute bottom-8 -left-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl">
              <span className="grid size-10 place-items-center rounded-xl bg-[#E0594A]/10 text-[#E0594A]">
                <HeartPulse className="size-5" />
              </span>
              <span className="text-sm">
                <strong className="block text-[#173F35]">Médico de turno</strong>
                <span className="text-[#5B6862]">Siempre disponible</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
