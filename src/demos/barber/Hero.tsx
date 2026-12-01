import { Scissors } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const barberFont = { fontFamily: '"Bebas Neue", Impact, sans-serif' }

export default function BarberHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-[#121010] text-[#F1E9DC]">
      <section className={`relative overflow-hidden ${preview ? 'min-h-[800px]' : ''}`}>
        <div
          className="absolute inset-y-0 right-0 hidden w-3 @5xl:block"
          style={{ background: 'repeating-linear-gradient(135deg,#B3261E 0 14px,#F1E9DC 14px 28px,#1E3A8A 28px 42px,#F1E9DC 42px 56px)' }}
          aria-hidden
        />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between border-b border-[#D4A15A]/20 px-6 py-6">
          <span className="flex items-center gap-3 text-3xl tracking-[0.15em]" style={barberFont}>
            <span className="grid size-10 place-items-center rounded-full border border-[#D4A15A] text-[#D4A15A]">
              <Scissors className="size-4" />
            </span>
            Barber Studio
          </span>
          <ul className="hidden gap-8 text-lg tracking-[0.15em] @3xl:flex" style={barberFont}>
            <li><a href="#barber-precios">Precios</a></li>
            <li><a href="#barber-equipo">Barberos</a></li>
          </ul>
          <a href="#barber-reserva" className="bg-[#D4A15A] px-5 py-2 text-lg tracking-[0.15em] text-[#121010]" style={barberFont}>
            Reservar turno
          </a>
        </nav>

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 @5xl:grid-cols-2 @5xl:py-20">
          <div>
            <p className="flex items-center gap-3 text-sm tracking-[0.3em] text-[#D4A15A] uppercase">
              <span className="h-px w-10 bg-[#D4A15A]" /> Est. 2015 · Medellín
            </p>
            <Title className="mt-6 text-[5rem] leading-[0.9] @5xl:text-[8rem]" style={barberFont}>
              El arte del <span className="text-[#D4A15A]">buen corte</span>
            </Title>
            <p className="mt-6 max-w-md text-lg text-[#F1E9DC]/60">
              Cortes clásicos, fades precisos y afeitado con toalla caliente. Una experiencia de barbería como debe ser.
            </p>
            <div className="mt-10 flex gap-10 border-t border-[#D4A15A]/20 pt-6">
              {[['12', 'Años de oficio'], ['6', 'Barberos'], ['4,9', 'Valoración']].map(([n, l]) => (
                <div key={l}>
                  <p className="text-5xl text-[#D4A15A]" style={barberFont}>{n}</p>
                  <p className="text-xs tracking-wider text-[#F1E9DC]/50 uppercase">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 border border-[#D4A15A]/40" aria-hidden />
            <img
              src={img('1503951914875-452162b0f3f1', preview ? 700 : 1100, preview ? 820 : 1300)}
              alt="Barbero afeitando a un cliente"
              className="relative aspect-[6/7] w-full object-cover sepia-[0.25]"
              loading={preview ? 'lazy' : 'eager'}
            />
            <p className="absolute -bottom-5 left-6 bg-[#D4A15A] px-4 py-2 text-xl tracking-[0.15em] text-[#121010]" style={barberFont}>
              Afeitado clásico · $35.000
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
