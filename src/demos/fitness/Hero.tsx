import { ArrowUpRight, Zap } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const novaFont = { fontFamily: '"Anton", Impact, sans-serif' }

export default function FitnessHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-black text-white">
      <section className={`relative overflow-hidden ${preview ? 'min-h-[800px]' : ''}`}>
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="flex items-center gap-1 text-3xl tracking-wide italic" style={novaFont}>
            <Zap className="size-6 fill-[#C6FF00] text-[#C6FF00]" /> NOVA
          </span>
          <ul className="hidden gap-8 text-sm font-semibold tracking-wider uppercase @3xl:flex">
            <li><a href="#nova-clases" className="hover:text-[#C6FF00]">Clases</a></li>
            <li><a href="#nova-planes" className="hover:text-[#C6FF00]">Planes</a></li>
          </ul>
          <a href="#nova-planes" className="-skew-x-12 bg-[#C6FF00] px-5 py-2.5 text-sm font-bold text-black uppercase">
            <span className="inline-block skew-x-12">Prueba gratis</span>
          </a>
        </nav>

        <div className="relative mx-auto grid max-w-6xl gap-8 px-6 pt-8 pb-16 @5xl:grid-cols-[1.2fr_1fr] @5xl:pt-12">
          <div className="relative z-10">
            <p className="inline-block -skew-x-12 bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.2em] text-[#C6FF00] uppercase">
              Abierto 5 a. m. – 11 p. m.
            </p>
            <Title className="mt-6 text-[5.5rem] leading-[0.85] uppercase @5xl:text-[10rem]" style={novaFont}>
              Supera
              <br />
              tu <span className="text-[#C6FF00]">límite</span>
            </Title>
            <p className="mt-8 max-w-md text-lg text-white/60">
              Entrenamiento funcional, fuerza y cardio con coaches certificados. Tu primera semana va por nuestra cuenta.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#nova-planes" className="inline-flex items-center gap-2 bg-[#C6FF00] px-8 py-4 font-bold text-black uppercase">
                Empieza hoy <ArrowUpRight className="size-5" />
              </a>
              <div className="flex gap-8">
                <div>
                  <p className="text-4xl" style={novaFont}>40+</p>
                  <p className="text-xs text-white/50 uppercase">Clases / semana</p>
                </div>
                <div>
                  <p className="text-4xl" style={novaFont}>1.500</p>
                  <p className="text-xs text-white/50 uppercase">m² de gimnasio</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative -mx-6 h-[420px] @5xl:mx-0 @5xl:h-auto">
            <div className="absolute inset-0 -skew-x-6 overflow-hidden @5xl:-top-24 @5xl:-bottom-24">
              <img
                src={img('1517836357463-d25dfeac3438', preview ? 700 : 1200, preview ? 900 : 1500)}
                alt="Atleta levantando una barra"
                className="size-full skew-x-6 scale-110 object-cover grayscale"
                loading={preview ? 'lazy' : 'eager'}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="overflow-hidden border-y border-white/10 bg-[#C6FF00] py-3 text-black">
          <p className="flex gap-10 whitespace-nowrap text-2xl uppercase" style={novaFont}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>Fuerza ✦ Cardio ✦ Funcional ✦ Boxeo ✦</span>
            ))}
          </p>
        </div>
      </section>
    </div>
  )
}
