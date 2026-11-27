import { useState } from 'react'
import Hero, { barberFont } from './Hero'
import { cn, img } from '../../lib/utils'

const prices = [
  ['Corte clásico', 'Tijera y máquina, lavado incluido', 30],
  ['Fade / Degradado', 'Acabado a navaja', 35],
  ['Afeitado clásico', 'Toalla caliente y aceites', 35],
  ['Arreglo de barba', 'Perfilado y bálsamo', 25],
  ['Corte + barba', 'El combo de la casa', 55],
  ['Corte infantil', 'Hasta 12 años', 25],
] as const

const barbers = [
  { name: 'Mateo', role: 'Fundador · Clásicos', photo: '1599351431202-1e0f0137899a' },
  { name: 'Julián', role: 'Fades y diseño', photo: '1621605815971-fbc98d665033' },
  { name: 'Sebastián', role: 'Barba y afeitado', photo: '1585747860715-2ba37e788b70' },
]

const slots = ['10:00', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30']

export default function BarberPage() {
  const [barber, setBarber] = useState(barbers[0].name)
  const [slot, setSlot] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  return (
    <div className="@container bg-[#121010] text-[#F1E9DC]">
      <Hero />

      <section id="barber-precios" className="mx-auto max-w-4xl px-6 py-24">
        <h2 className="text-center text-6xl tracking-wide" style={barberFont}>Lista de precios</h2>
        <ul className="mt-12 grid gap-x-12 gap-y-6 @3xl:grid-cols-2">
          {prices.map(([name, desc, price]) => (
            <li key={name}>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl tracking-wide" style={barberFont}>{name}</span>
                <span className="flex-1 border-b border-dashed border-[#D4A15A]/30" />
                <span className="text-3xl text-[#D4A15A]" style={barberFont}>${price}K</span>
              </div>
              <p className="text-sm text-[#F1E9DC]/50">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="barber-equipo" className="bg-[#1A1716] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-6xl tracking-wide" style={barberFont}>Nuestros barberos</h2>
          <div className="mt-10 grid gap-6 @3xl:grid-cols-3">
            {barbers.map((b) => (
              <figure key={b.name} className="group relative overflow-hidden">
                <img src={img(b.photo, 600, 700)} alt={`Barbero ${b.name}`} loading="lazy" className="aspect-[6/7] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-5">
                  <p className="text-4xl tracking-wide" style={barberFont}>{b.name}</p>
                  <p className="text-sm text-[#D4A15A]">{b.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="barber-reserva" className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-6xl tracking-wide" style={barberFont}>Reserva tu turno</h2>
        {confirmed ? (
          <p role="status" className="mt-8 border border-[#D4A15A] p-8 text-4xl tracking-wide text-[#D4A15A]" style={barberFont}>
            Turno confirmado con {barber} a las {slot}. ¡Nos vemos!
          </p>
        ) : (
          <>
            <p className="mt-8 text-sm tracking-[0.2em] text-[#F1E9DC]/60 uppercase">1. Elige barbero</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {barbers.map((b) => (
                <button key={b.name} aria-pressed={barber === b.name} onClick={() => setBarber(b.name)} className={cn('border px-5 py-2 text-2xl tracking-wide transition', barber === b.name ? 'border-[#D4A15A] bg-[#D4A15A] text-[#121010]' : 'border-white/20 hover:border-[#D4A15A]')} style={barberFont}>
                  {b.name}
                </button>
              ))}
            </div>
            <p className="mt-8 text-sm tracking-[0.2em] text-[#F1E9DC]/60 uppercase">2. Elige hora (hoy)</p>
            <div className="mt-3 grid grid-cols-4 gap-2 @3xl:grid-cols-7">
              {slots.map((s) => (
                <button key={s} aria-pressed={slot === s} onClick={() => setSlot(s)} className={cn('border py-3 text-sm transition', slot === s ? 'border-[#D4A15A] bg-[#D4A15A] text-[#121010]' : 'border-white/15 hover:border-[#D4A15A]')}>
                  {s}
                </button>
              ))}
            </div>
            <button disabled={!slot} onClick={() => setConfirmed(true)} className="mt-8 w-full bg-[#D4A15A] py-4 text-2xl tracking-[0.15em] text-[#121010] disabled:opacity-40" style={barberFont}>
              Confirmar turno
            </button>
          </>
        )}
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xl tracking-[0.2em] text-[#F1E9DC]/40" style={barberFont}>
        Barber Studio · Proyecto conceptual
      </footer>
    </div>
  )
}
