import { useMemo, useState } from 'react'
import { Bath, BedDouble, Maximize, MessageCircle } from 'lucide-react'
import Hero, { luxeFont } from './Hero'
import { cn, img } from '../../lib/utils'

const properties = [
  { id: 1, title: 'Penthouse Los Rosales', city: 'Bogotá', type: 'Apartamento', price: 3850, beds: 3, baths: 4, area: 280, photo: '1600607687939-ce8a6c25118c' },
  { id: 2, title: 'Casa del Lago', city: 'Medellín', type: 'Casa', price: 4200, beds: 5, baths: 5, area: 520, photo: '1600596542815-ffad4c1539a9' },
  { id: 3, title: 'Villa Bocagrande', city: 'Cartagena', type: 'Casa', price: 5600, beds: 4, baths: 5, area: 410, photo: '1512917774080-9991f1c4c750' },
  { id: 4, title: 'Loft El Poblado', city: 'Medellín', type: 'Apartamento', price: 1650, beds: 2, baths: 2, area: 140, photo: '1556228453-efd6c1ff04f6' },
  { id: 5, title: 'Residencia La Calera', city: 'Bogotá', type: 'Casa', price: 2900, beds: 4, baths: 4, area: 460, photo: '1600585154340-be6161a56a0c' },
]

const cities = ['Todas', 'Bogotá', 'Medellín', 'Cartagena']
const types = ['Todos', 'Casa', 'Apartamento']

export default function PropertiesPage() {
  const [city, setCity] = useState('Todas')
  const [type, setType] = useState('Todos')
  const list = useMemo(
    () => properties.filter((p) => (city === 'Todas' || p.city === city) && (type === 'Todos' || p.type === type)),
    [city, type],
  )

  return (
    <div className="@container bg-[#F7F4EF] text-[#1C1A17]">
      <Hero />

      <section id="luxe-propiedades" className="mx-auto max-w-6xl px-6 pt-28 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl @3xl:text-5xl" style={luxeFont}>Propiedades destacadas</h2>
          <div className="flex flex-wrap gap-3">
            <select aria-label="Ciudad" value={city} onChange={(e) => setCity(e.target.value)} className="h-11 border border-[#1C1A17]/20 bg-white px-4 text-sm">
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
            <div className="flex border border-[#1C1A17]/20 bg-white text-sm">
              {types.map((t) => (
                <button key={t} aria-pressed={type === t} onClick={() => setType(t)} className={cn('px-4 py-2.5 transition', type === t && 'bg-[#1C1A17] text-white')}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#1C1A17]/50" aria-live="polite">{list.length} {list.length === 1 ? 'propiedad' : 'propiedades'}</p>

        <div className="mt-8 grid gap-8 @3xl:grid-cols-2 @5xl:grid-cols-3">
          {list.map((p) => (
            <article key={p.id} className="group animate-fade-up bg-white">
              <div className="overflow-hidden">
                <img src={img(p.photo, 700, 520)} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-[11px] tracking-[0.2em] text-[#B89B72] uppercase">{p.city} · {p.type}</p>
                <h3 className="mt-2 text-2xl" style={luxeFont}>{p.title}</h3>
                <p className="mt-1 text-lg">${p.price.toLocaleString('es-CO')} M</p>
                <div className="mt-5 flex gap-5 border-t border-[#1C1A17]/10 pt-4 text-sm text-[#1C1A17]/60">
                  <span className="flex items-center gap-1.5"><BedDouble className="size-4" /> {p.beds}</span>
                  <span className="flex items-center gap-1.5"><Bath className="size-4" /> {p.baths}</span>
                  <span className="flex items-center gap-1.5"><Maximize className="size-4" /> {p.area} m²</span>
                </div>
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="text-[#1C1A17]/60">No hay propiedades con esos filtros.</p>}
        </div>
      </section>

      <section id="luxe-asesores" className="bg-[#1C1A17] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 @5xl:grid-cols-2">
          <img src={img('1600880292203-757bb62b4baf', 900, 640)} alt="Asesores inmobiliarios" loading="lazy" className="aspect-[7/5] w-full object-cover" />
          <div>
            <p className="text-[11px] tracking-[0.3em] text-[#B89B72] uppercase">Asesoría personalizada</p>
            <h2 className="mt-4 text-4xl leading-tight @3xl:text-5xl" style={luxeFont}>Un asesor dedicado de principio a fin</h2>
            <p className="mt-6 text-white/60">Te acompañamos en la visita, la negociación y el cierre, con total confidencialidad.</p>
            <a href="#luxe-asesores" className="mt-8 inline-flex items-center gap-2 bg-[#B89B72] px-7 py-4 text-sm tracking-[0.15em] uppercase">
              <MessageCircle className="size-4" /> Agendar una visita
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs tracking-[0.2em] text-[#1C1A17]/50 uppercase">Luxe Properties · Proyecto conceptual</footer>
    </div>
  )
}
