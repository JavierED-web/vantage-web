import { ArrowRight, Search, ShoppingBag, Truck } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const techFont = { fontFamily: '"Space Grotesk", ui-sans-serif, sans-serif' }

interface Props extends DemoHeroProps {
  cartCount?: number
  onOpenCart?: () => void
}

export default function TechHero({ preview, cartCount = 0, onOpenCart }: Props) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  const w = preview ? 500 : 900
  return (
    <div className="@container bg-[#F4F5F7] text-[#0B0D12]" style={techFont}>
      <section className={` ${preview ? 'min-h-[800px]' : ''}`}>
        <div className="bg-[#0B0D12] py-2 text-center text-xs text-white/80">
          <Truck className="mr-1.5 inline size-3.5" /> Envío gratis desde $300.000 · Garantía oficial
        </div>
        <nav className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-5">
          <span className="text-2xl font-bold tracking-tight">
            tech<span className="text-[#2F6BFF]">store</span>
          </span>
          <div className="hidden flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm text-black/40 @3xl:flex">
            <Search className="size-4" /> Buscar celulares, audífonos, portátiles…
          </div>
          <button type="button" onClick={onOpenCart} className="relative ml-auto grid size-11 place-items-center rounded-full bg-white @3xl:ml-0" aria-label={`Carrito, ${cartCount} productos`}>
            <ShoppingBag className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-[#2F6BFF] text-[11px] font-bold text-white">{cartCount}</span>
            )}
          </button>
        </nav>

        <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 @5xl:grid-cols-4 @5xl:grid-rows-2">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B0D12] p-8 text-white @5xl:col-span-2 @5xl:row-span-2 @5xl:p-10">
            <p className="text-sm font-medium text-[#7FA3FF]">Nuevo lanzamiento</p>
            <Title className="relative z-10 mt-3 max-w-sm text-5xl leading-[1] font-bold tracking-tight @5xl:text-6xl">
              Tecnología que se adapta a ti.
            </Title>
            <p className="relative z-10 mt-4 max-w-xs text-white/60">Hasta 24 cuotas sin interés en equipos seleccionados.</p>
            <a href="#tech-productos" className="relative z-10 mt-8 inline-flex items-center gap-2 rounded-full bg-[#2F6BFF] px-6 py-3.5 font-medium">
              Comprar ahora <ArrowRight className="size-4" />
            </a>
            <img
              src={img('1511707171634-5f897ff02aa9', w, w)}
              alt="Smartphone de última generación"
              className="mt-8 h-56 w-full rounded-2xl object-cover opacity-90 @5xl:absolute @5xl:right-0 @5xl:bottom-0 @5xl:mt-0 @5xl:h-[62%] @5xl:w-[55%] @5xl:rounded-none @5xl:rounded-tl-3xl"
              loading={preview ? 'lazy' : 'eager'}
            />
          </div>
          {[
            { t: 'Audio', s: 'Hasta −30%', id: '1505740420928-5e560c06d30e', bg: 'bg-[#FFD84D]' },
            { t: 'Portátiles', s: 'Para trabajar y crear', id: '1496181133206-80ce9b88a853', bg: 'bg-white' },
            { t: 'Wearables', s: 'Nueva colección', id: '1523275335684-37898b6baf30', bg: 'bg-white' },
            { t: 'Accesorios', s: 'Desde $29.900', id: '1498049794561-7780e7231661', bg: 'bg-[#DCE6FF]' },
          ].map((c) => (
            <a key={c.t} href="#tech-productos" className={`group relative flex min-h-[180px] flex-col overflow-hidden rounded-3xl p-6 ${c.bg}`}>
              <p className="text-xl font-bold">{c.t}</p>
              <p className="text-sm text-black/55">{c.s}</p>
              <img src={img(c.id, 400, 300)} alt="" loading="lazy" className="absolute right-0 bottom-0 h-[62%] w-[62%] rounded-tl-2xl object-cover transition duration-500 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
