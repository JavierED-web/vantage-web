import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const auraFont = { fontFamily: '"Cormorant Garamond", Georgia, serif' }

export default function RestaurantHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-[#0D0B09] text-[#EDE6DA]">
      <section className="relative flex min-h-[640px] flex-col overflow-hidden @5xl:min-h-[800px]">
        <img
          src={img('1517248135467-4c7edcad34c4', preview ? 900 : 2000)}
          alt="Salón del restaurante Aura iluminado de noche"
          className="absolute inset-0 size-full object-cover opacity-45"
          loading={preview ? 'lazy' : 'eager'}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0B09]/70 via-[#0D0B09]/30 to-[#0D0B09]" aria-hidden />

        <nav className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 text-xs tracking-[0.25em] uppercase">
          <ul className="hidden gap-8 @3xl:flex">
            <li><a href="#aura-carta">Carta</a></li>
            <li><a href="#aura-historia">Historia</a></li>
          </ul>
          <span className="text-3xl tracking-[0.35em] text-[#C8A96A] normal-case" style={auraFont}>
            AURA
          </span>
          <a href="#aura-reservas" className="border border-[#C8A96A]/60 px-5 py-2.5 text-[#C8A96A] transition hover:bg-[#C8A96A] hover:text-[#0D0B09]">
            Reservar
          </a>
        </nav>

        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
          <p className="text-xs tracking-[0.4em] text-[#C8A96A] uppercase">Cocina de autor · Desde 2019</p>
          <Title className="mt-6 text-6xl leading-[0.95] font-medium @5xl:text-[8.5rem]" style={auraFont}>
            Sabores que <em className="text-[#C8A96A]">se recuerdan</em>
          </Title>
          <p className="mt-6 max-w-lg text-lg text-[#EDE6DA]/70">
            Un menú de temporada creado con productores locales, servido en un espacio pensado para conversar sin prisa.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs tracking-[0.25em] uppercase">
            <a href="#aura-reservas" className="bg-[#C8A96A] px-8 py-4 font-semibold text-[#0D0B09]">Reservar mesa</a>
            <a href="#aura-carta" className="border border-white/25 px-8 py-4">Ver la carta</a>
          </div>
        </div>

        <div className="relative mx-auto mb-8 flex w-full max-w-6xl justify-between gap-6 px-6 text-[11px] tracking-[0.2em] text-[#EDE6DA]/50 uppercase">
          <span>Mar – Dom · 6 p. m. – 12 a. m.</span>
          <span className="hidden @3xl:inline">Zona G · Bogotá</span>
        </div>
      </section>
    </div>
  )
}
