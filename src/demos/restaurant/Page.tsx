import { useState } from 'react'
import Hero, { auraFont } from './Hero'
import { cn, img } from '../../lib/utils'

const menu = {
  Entradas: [
    { name: 'Tiradito de pesca blanca', desc: 'Leche de tigre de maracuyá, ají amarillo y cilantro', price: '38' },
    { name: 'Burrata ahumada', desc: 'Tomates asados, pesto de albahaca y pan de masa madre', price: '42' },
    { name: 'Croquetas de jamón', desc: 'Alioli de ajo negro', price: '29' },
  ],
  Fuertes: [
    { name: 'Lomo madurado 45 días', desc: 'Puré de papa criolla, chimichurri de hierbas', price: '89' },
    { name: 'Risotto de hongos', desc: 'Hongos silvestres, parmesano y aceite de trufa', price: '64' },
    { name: 'Pesca del día', desc: 'Mantequilla de limón, vegetales de la huerta', price: '72' },
  ],
  Postres: [
    { name: 'Volcán de chocolate', desc: 'Cacao colombiano 70% y helado de vainilla', price: '28' },
    { name: 'Tarta de queso', desc: 'Coulis de frutos rojos', price: '26' },
  ],
}

type Tab = keyof typeof menu

export default function RestaurantPage() {
  const [tab, setTab] = useState<Tab>('Entradas')
  const [people, setPeople] = useState(2)
  const [date, setDate] = useState('')
  const [booked, setBooked] = useState(false)

  return (
    <div className="@container bg-[#0D0B09] text-[#EDE6DA]">
      <Hero />

      <section id="aura-carta" className="mx-auto max-w-4xl px-6 py-24">
        <p className="text-center text-xs tracking-[0.4em] text-[#C8A96A] uppercase">La carta</p>
        <h2 className="mt-4 text-center text-5xl @3xl:text-6xl" style={auraFont}>Menú de temporada</h2>
        <div role="tablist" className="mt-10 flex justify-center gap-2 text-xs tracking-[0.2em] uppercase">
          {(Object.keys(menu) as Tab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn('px-5 py-3 transition', tab === t ? 'bg-[#C8A96A] text-[#0D0B09]' : 'text-[#EDE6DA]/60 hover:text-[#C8A96A]')}
            >
              {t}
            </button>
          ))}
        </div>
        <ul key={tab} className="mt-12 space-y-8">
          {menu[tab].map((d) => (
            <li key={d.name} className="animate-fade-up">
              <div className="flex items-baseline gap-4">
                <h3 className="text-2xl" style={auraFont}>{d.name}</h3>
                <span className="flex-1 border-b border-dotted border-[#C8A96A]/40" aria-hidden />
                <span className="text-2xl text-[#C8A96A]" style={auraFont}>${d.price}</span>
              </div>
              <p className="mt-1 text-sm text-[#EDE6DA]/55">{d.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-xs text-[#EDE6DA]/40">Precios en miles de pesos · Incluye impuestos</p>
      </section>

      <section id="aura-historia" className="grid @5xl:grid-cols-2">
        <img src={img('1414235077428-338989a2e8c0', 1200, 900)} alt="Plato de autor servido en mesa" loading="lazy" className="h-full min-h-[360px] w-full object-cover" />
        <div className="flex flex-col justify-center bg-[#15110D] px-8 py-16 @5xl:px-16">
          <p className="text-xs tracking-[0.4em] text-[#C8A96A] uppercase">Nuestra historia</p>
          <h2 className="mt-4 text-5xl leading-tight" style={auraFont}>La cocina como un ritual</h2>
          <p className="mt-6 max-w-md leading-relaxed text-[#EDE6DA]/65">
            El chef Martín Salas creó Aura para reunir lo mejor de los productos colombianos con técnicas europeas. Cada plato cambia con la cosecha.
          </p>
          <img src={img('1544025162-d76694265947', 700, 420)} alt="Tabla de carnes" loading="lazy" className="mt-10 aspect-[5/3] w-full max-w-sm object-cover" />
        </div>
      </section>

      <section id="aura-reservas" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-5xl @3xl:text-6xl" style={auraFont}>Reserva tu mesa</h2>
        {booked ? (
          <p role="status" className="mt-10 border border-[#C8A96A]/40 p-8 text-xl" style={auraFont}>
            Mesa para {people} reservada{date && ` el ${new Date(date + 'T12:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long' })}`}. Te esperamos.
          </p>
        ) : (
          <form
            className="mt-10 grid gap-4 text-left @3xl:grid-cols-[1fr_1fr_auto]"
            onSubmit={(e) => {
              e.preventDefault()
              setBooked(true)
            }}
          >
            <label className="block text-xs tracking-[0.2em] uppercase">
              Fecha
              <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full border border-white/20 bg-transparent px-4 text-sm tracking-normal normal-case [color-scheme:dark]" />
            </label>
            <label className="block text-xs tracking-[0.2em] uppercase">
              Personas
              <select value={people} onChange={(e) => setPeople(Number(e.target.value))} className="mt-2 h-12 w-full border border-white/20 bg-[#0D0B09] px-4 text-sm tracking-normal">
                {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                ))}
              </select>
            </label>
            <button className="h-12 self-end bg-[#C8A96A] px-8 text-xs font-semibold tracking-[0.25em] text-[#0D0B09] uppercase">Confirmar</button>
          </form>
        )}
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs tracking-[0.2em] text-[#EDE6DA]/40 uppercase">
        Aura Restaurant · Proyecto conceptual
      </footer>
    </div>
  )
}
