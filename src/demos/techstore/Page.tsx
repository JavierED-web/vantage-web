import { useEffect, useMemo, useState } from 'react'
import { useLockBodyScroll } from '../../hooks'
import { Minus, Plus, ShieldCheck, Star, Truck, X, CreditCard } from 'lucide-react'
import Hero, { techFont } from './Hero'
import { cn, img } from '../../lib/utils'

const products = [
  { id: 1, name: 'Audífonos Pulse ANC', cat: 'Audio', price: 489000, old: 629000, rating: 4.8, photo: '1505740420928-5e560c06d30e' },
  { id: 2, name: 'Smartphone Nova X', cat: 'Celulares', price: 2899000, rating: 4.7, photo: '1511707171634-5f897ff02aa9' },
  { id: 3, name: 'Portátil Air 14"', cat: 'Portátiles', price: 3650000, rating: 4.9, photo: '1496181133206-80ce9b88a853' },
  { id: 4, name: 'Reloj Fit Pro', cat: 'Wearables', price: 749000, old: 899000, rating: 4.6, photo: '1523275335684-37898b6baf30' },
  { id: 5, name: 'Kit escritorio', cat: 'Accesorios', price: 219000, rating: 4.5, photo: '1498049794561-7780e7231661' },
  { id: 6, name: 'Monitor Studio 27"', cat: 'Portátiles', price: 1890000, rating: 4.8, photo: '1559028012-481c04fa702d' },
]
const cats = ['Todo', 'Celulares', 'Audio', 'Portátiles', 'Wearables', 'Accesorios']
const cop = (n: number) => `$${n.toLocaleString('es-CO')}`

export default function TechPage() {
  const [cat, setCat] = useState('Todo')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [open, setOpen] = useState(false)
  const [added, setAdded] = useState<number | null>(null)

  useLockBodyScroll(open)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const list = cat === 'Todo' ? products : products.filter((p) => p.cat === cat)
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = useMemo(() => products.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0), [cart])

  const change = (id: number, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d)
      const next = { ...c, [id]: n }
      if (!n) delete next[id]
      return next
    })

  return (
    <div className="@container bg-[#F4F5F7] text-[#0B0D12]" style={techFont}>
      <Hero cartCount={count} onOpenCart={() => setOpen(true)} />

      <section className="mx-auto grid max-w-6xl gap-4 px-6 @3xl:grid-cols-3">
        {[[Truck, 'Envío en 24 h', 'En ciudades principales'], [ShieldCheck, 'Garantía oficial', '12 meses en todos los equipos'], [CreditCard, 'Paga como quieras', 'Tarjeta, PSE o cuotas']].map(([Icon, t, s]) => {
          const I = Icon as typeof Truck
          return (
            <div key={t as string} className="flex items-center gap-4 rounded-2xl bg-white p-5">
              <I className="size-6 text-[#2F6BFF]" />
              <div>
                <p className="font-bold">{t as string}</p>
                <p className="text-sm text-black/50">{s as string}</p>
              </div>
            </div>
          )
        })}
      </section>

      <section id="tech-productos" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-bold tracking-tight">Más vendidos</h2>
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
          {cats.map((c) => (
            <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition', cat === c ? 'bg-[#0B0D12] text-white' : 'bg-white hover:bg-[#DCE6FF]')}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-3">
          {list.map((p) => (
            <article key={p.id} className="group animate-fade-up rounded-3xl bg-white p-4">
              <div className="relative overflow-hidden rounded-2xl bg-[#F4F5F7]">
                {p.old && <span className="absolute top-3 left-3 z-10 rounded-full bg-[#FF3D57] px-2.5 py-1 text-xs font-bold text-white">−{Math.round((1 - p.price / p.old) * 100)}%</span>}
                <img src={img(p.photo, 600, 480)} alt={p.name} loading="lazy" className="aspect-[5/4] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="px-2 pt-4 pb-1">
                <p className="text-xs text-black/45">{p.cat}</p>
                <h3 className="mt-0.5 text-lg font-bold">{p.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-black/55"><Star className="size-3.5 fill-[#FFB800] text-[#FFB800]" /> {p.rating}</p>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    {p.old && <p className="text-sm text-black/40 line-through">{cop(p.old)}</p>}
                    <p className="text-xl font-bold">{cop(p.price)}</p>
                  </div>
                  <button
                    onClick={() => {
                      change(p.id, 1)
                      setAdded(p.id)
                      setTimeout(() => setAdded(null), 1200)
                    }}
                    className={cn('rounded-full px-5 py-3 text-sm font-bold text-white transition active:scale-95', added === p.id ? 'bg-emerald-500' : 'bg-[#2F6BFF] hover:bg-[#1f55e0]')}
                  >
                    {added === p.id ? '¡Agregado!' : 'Agregar'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-black/10 py-8 text-center text-sm text-black/45">TechStore · Proyecto conceptual · Precios de ejemplo</footer>

      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Carrito de compras">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white p-6 shadow-2xl" style={techFont}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Tu carrito ({count})</h2>
              <button autoFocus onClick={() => setOpen(false)} aria-label="Cerrar carrito" className="grid size-10 place-items-center rounded-full bg-[#F4F5F7]">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-6 flex-1 space-y-4 overflow-y-auto">
              {products.filter((p) => cart[p.id]).map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <img src={img(p.photo, 120, 120)} alt="" className="size-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{p.name}</p>
                    <p className="text-sm text-black/50">{cop(p.price)}</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-[#F4F5F7] p-1">
                    <button onClick={() => change(p.id, -1)} aria-label={`Quitar un ${p.name}`} className="grid size-7 place-items-center rounded-full bg-white"><Minus className="size-3.5" /></button>
                    <span className="w-4 text-center text-sm font-bold">{cart[p.id]}</span>
                    <button onClick={() => change(p.id, 1)} aria-label={`Añadir un ${p.name}`} className="grid size-7 place-items-center rounded-full bg-white"><Plus className="size-3.5" /></button>
                  </div>
                </li>
              ))}
              {count === 0 && <li className="text-black/50">Tu carrito está vacío.</li>}
            </ul>
            <div className="border-t border-black/10 pt-4">
              <p className="flex justify-between text-lg font-bold"><span>Total</span> <span>{cop(total)}</span></p>
              <button disabled={!count} className="mt-4 w-full rounded-full bg-[#2F6BFF] py-4 font-bold text-white disabled:opacity-40">
                Finalizar compra (demo)
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
