import { Croissant } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const bakeryFont = { fontFamily: '"DM Serif Display", Georgia, serif' }
export const scriptFont = { fontFamily: '"Caveat", cursive' }

export default function BakeryHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-[#FFF7F0] text-[#4A2E22]">
      <section className={`relative overflow-hidden ${preview ? 'min-h-[800px]' : ''}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="flex items-center gap-2 text-3xl" style={bakeryFont}>
            <Croissant className="size-7 text-[#E77E95]" /> Sweet Bakery
          </span>
          <ul className="hidden gap-8 font-medium @3xl:flex">
            <li><a href="#bakery-productos">Productos</a></li>
            <li><a href="#bakery-pedidos">Pedidos</a></li>
          </ul>
          <a href="#bakery-pedidos" className="rounded-full bg-[#4A2E22] px-5 py-2.5 text-sm font-semibold text-[#FFF7F0]">
            Haz tu pedido
          </a>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-6 pb-20 @5xl:grid-cols-2">
          <div>
            <p className="-rotate-2 text-4xl text-[#E77E95]" style={scriptFont}>horneado cada mañana</p>
            <Title className="mt-2 text-6xl leading-[0.98] @5xl:text-[6.5rem]" style={bakeryFont}>
              Pequeños placeres, <em className="text-[#C8603F]">hechos a mano</em>
            </Title>
            <p className="mt-6 max-w-md text-lg text-[#4A2E22]/70">
              Pan de masa madre, croissants de mantequilla y tortas para cada celebración. Sin conservantes, con mucho cariño.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#bakery-productos" className="rounded-full bg-[#E77E95] px-7 py-4 font-semibold text-white shadow-[0_8px_0_#C8603F]">
                Ver productos del día
              </a>
              <a href="#bakery-pedidos" className="rounded-full border-2 border-[#4A2E22] px-7 py-4 font-semibold">
                Pedir una torta
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[480px]">
            <div className="absolute inset-6 rounded-full bg-[#FBD3DC]" aria-hidden />
            <img
              src={img('1578985545062-69928b1d9587', preview ? 600 : 1000, preview ? 600 : 1000)}
              alt="Torta de chocolate decorada"
              className="absolute inset-12 size-[calc(100%-6rem)] rounded-full object-cover shadow-2xl"
              loading={preview ? 'lazy' : 'eager'}
            />
            <img
              src={img('1555507036-ab1f4038808a', 300, 300)}
              alt="Croissants recién horneados"
              className="absolute top-2 right-0 size-32 rotate-6 rounded-3xl border-[6px] border-white object-cover shadow-xl"
              loading="lazy"
            />
            <span className="absolute bottom-8 left-0 grid size-28 -rotate-12 place-items-center rounded-full bg-[#FFD166] text-center text-2xl leading-none shadow-lg" style={scriptFont}>
              100%
              <br />
              artesanal
            </span>
          </div>
        </div>
        <svg viewBox="0 0 1440 60" className="block w-full text-[#FBD3DC]" preserveAspectRatio="none" aria-hidden>
          <path d="M0 30c120 30 240 30 360 0s240-30 360 0 240 30 360 0 240-30 360 0v30H0z" fill="currentColor" />
        </svg>
      </section>
    </div>
  )
}
