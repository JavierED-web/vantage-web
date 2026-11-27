import { useState } from 'react'
import Hero, { bakeryFont, scriptFont } from './Hero'
import { cn, img } from '../../lib/utils'

const products = [
  { name: 'Pan de masa madre', price: 14, tag: 'Sale a las 7 a. m.', photo: '1509440159596-0249088772ff' },
  { name: 'Croissant de mantequilla', price: 7, tag: 'El favorito', photo: '1555507036-ab1f4038808a' },
  { name: 'Cupcakes de vainilla', price: 6, tag: 'Caja x6 disponible', photo: '1486427944299-d1955d23e34d' },
  { name: 'Vitrina del día', price: 9, tag: 'Hojaldres y galletas', photo: '1517433670267-08bbd4be890f' },
]

const sizes = [
  { id: 'S', label: 'Pequeña', serves: '8 porciones', price: 75 },
  { id: 'M', label: 'Mediana', serves: '15 porciones', price: 120 },
  { id: 'L', label: 'Grande', serves: '25 porciones', price: 180 },
]
const flavors = ['Chocolate', 'Vainilla y frutos rojos', 'Zanahoria', 'Red velvet']
const extras = [
  { id: 'msg', label: 'Mensaje personalizado', price: 8 },
  { id: 'flowers', label: 'Flores comestibles', price: 15 },
]

export default function BakeryPage() {
  const [size, setSize] = useState(sizes[1])
  const [flavor, setFlavor] = useState(flavors[0])
  const [chosen, setChosen] = useState<string[]>([])
  const [sent, setSent] = useState(false)
  const total = size.price + extras.filter((e) => chosen.includes(e.id)).reduce((s, e) => s + e.price, 0)

  return (
    <div className="@container bg-[#FFF7F0] text-[#4A2E22]">
      <Hero />

      <section id="bakery-productos" className="bg-[#FBD3DC] px-6 pt-10 pb-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-4xl text-[#C8603F]" style={scriptFont}>recién salidos del horno</p>
          <h2 className="text-5xl @3xl:text-6xl" style={bakeryFont}>Productos del día</h2>
          <div className="mt-10 grid gap-6 @3xl:grid-cols-2 @5xl:grid-cols-4">
            {products.map((p, i) => (
              <article key={p.name} className={cn('rounded-[32px] bg-white p-3 shadow-lg transition hover:-translate-y-2 hover:rotate-0', i % 2 ? 'rotate-1' : '-rotate-1')}>
                <img src={img(p.photo, 500, 500)} alt={p.name} loading="lazy" className="aspect-square w-full rounded-[24px] object-cover" />
                <div className="p-3">
                  <p className="text-xl text-[#E77E95]" style={scriptFont}>{p.tag}</p>
                  <h3 className="text-2xl leading-tight" style={bakeryFont}>{p.name}</h3>
                  <p className="mt-2 font-semibold">${p.price}.000</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="bakery-pedidos" className="mx-auto max-w-5xl px-6 py-24">
        <div className="grid gap-10 rounded-[40px] bg-white p-8 shadow-xl @5xl:grid-cols-[1fr_320px] @5xl:p-12">
          <div>
            <h2 className="text-5xl" style={bakeryFont}>Arma tu torta</h2>
            <p className="mt-2 text-[#4A2E22]/60">Pedidos con 48 horas de anticipación.</p>

            <fieldset className="mt-8">
              <legend className="font-semibold">Tamaño</legend>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {sizes.map((s) => (
                  <button key={s.id} type="button" aria-pressed={size.id === s.id} onClick={() => setSize(s)} className={cn('rounded-2xl border-2 p-4 text-left transition', size.id === s.id ? 'border-[#E77E95] bg-[#FFF0F3]' : 'border-[#4A2E22]/10 hover:border-[#E77E95]/50')}>
                    <span className="block text-xl" style={bakeryFont}>{s.label}</span>
                    <span className="block text-xs text-[#4A2E22]/60">{s.serves}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="font-semibold">Sabor</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {flavors.map((f) => (
                  <button key={f} type="button" aria-pressed={flavor === f} onClick={() => setFlavor(f)} className={cn('rounded-full px-4 py-2 text-sm font-medium transition', flavor === f ? 'bg-[#4A2E22] text-white' : 'bg-[#FFF7F0] hover:bg-[#FBD3DC]')}>
                    {f}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="font-semibold">Extras</legend>
              <div className="mt-3 space-y-2">
                {extras.map((e) => (
                  <label key={e.id} className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={chosen.includes(e.id)}
                      onChange={() => setChosen((c) => (c.includes(e.id) ? c.filter((x) => x !== e.id) : [...c, e.id]))}
                      className="size-5 accent-[#E77E95]"
                    />
                    {e.label} <span className="text-[#4A2E22]/50">+${e.price}.000</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="flex flex-col rounded-[28px] bg-[#FFF7F0] p-6">
            <p className="text-3xl text-[#E77E95]" style={scriptFont}>tu pedido</p>
            <p className="mt-2 text-2xl" style={bakeryFont}>Torta {size.label.toLowerCase()} de {flavor.toLowerCase()}</p>
            <p className="mt-6 text-sm text-[#4A2E22]/60">Total estimado</p>
            <p className="text-5xl" style={bakeryFont} aria-live="polite">${total}.000</p>
            <div className="flex-1" />
            {sent ? (
              <p role="status" className="mt-6 rounded-2xl bg-[#FFD166] p-4 text-center text-2xl" style={scriptFont}>¡Pedido recibido! Te escribimos pronto.</p>
            ) : (
              <button onClick={() => setSent(true)} className="mt-6 rounded-full bg-[#E77E95] py-4 font-semibold text-white shadow-[0_6px_0_#C8603F] transition active:translate-y-1 active:shadow-none">
                Enviar pedido
              </button>
            )}
          </aside>
        </div>
      </section>

      <footer className="pb-10 text-center text-3xl text-[#4A2E22]/50" style={scriptFont}>Sweet Bakery · proyecto conceptual</footer>
    </div>
  )
}
