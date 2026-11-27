import { useState } from 'react'
import { Bath, CheckCircle2, FlaskConical, Scissors, Smile, Stethoscope, Syringe } from 'lucide-react'
import Hero, { vetFont } from './Hero'
import { img } from '../../lib/utils'

const services = [
  { icon: Stethoscope, name: 'Consulta general', text: 'Valoración completa y tiempo para tus dudas.' },
  { icon: Syringe, name: 'Vacunación', text: 'Esquemas completos con carné digital.' },
  { icon: Scissors, name: 'Cirugía', text: 'Quirófano equipado y monitoreo continuo.' },
  { icon: Smile, name: 'Odontología', text: 'Limpiezas y salud oral preventiva.' },
  { icon: FlaskConical, name: 'Laboratorio', text: 'Resultados el mismo día.' },
  { icon: Bath, name: 'Grooming', text: 'Baño y corte libre de estrés.' },
]

const team = [
  { name: 'Dra. Laura Méndez', role: 'Medicina interna', photo: '1559839734-2b71ea197ec2' },
  { name: 'Dr. Andrés Rojas', role: 'Cirugía', photo: '1612349317150-e413f6a5b16d' },
  { name: 'Dra. Camila Torres', role: 'Odontología', photo: '1594824476967-48c8b964273f' },
]

export default function VetPage() {
  const [service, setService] = useState(services[0].name)
  const [pet, setPet] = useState('')
  const [done, setDone] = useState(false)

  return (
    <div className="@container bg-[#FAF8F3] text-[#202824]">
      <Hero />

      <section id="vet-servicios" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-xl text-4xl font-medium text-[#173F35] @3xl:text-5xl" style={vetFont}>
            Todo lo que tu mascota necesita, <em className="text-[#3D8B72]">bajo un mismo techo</em>
          </h2>
          <div className="mt-12 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-3">
            {services.map((s) => (
              <article key={s.name} className="group rounded-3xl bg-[#FAF8F3] p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#E8F4EE] text-[#3D8B72] transition group-hover:bg-[#3D8B72] group-hover:text-white">
                  <s.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-medium text-[#173F35]" style={vetFont}>{s.name}</h3>
                <p className="mt-2 text-[#5B6862]">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="vet-equipo" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-medium text-[#173F35] @3xl:text-5xl" style={vetFont}>Nuestro equipo</h2>
          <div className="mt-10 grid gap-6 @3xl:grid-cols-3">
            {team.map((m) => (
              <figure key={m.name} className="overflow-hidden rounded-3xl bg-white">
                <img src={img(m.photo, 600, 640)} alt={m.name} loading="lazy" className="aspect-[15/16] w-full object-cover object-top" />
                <figcaption className="p-5">
                  <p className="text-lg font-medium text-[#173F35]" style={vetFont}>{m.name}</p>
                  <p className="text-sm text-[#3D8B72]">{m.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="vet-cita" className="px-6 pb-20">
        <div className="mx-auto max-w-4xl rounded-[40px] bg-[#173F35] p-8 text-white @3xl:p-12">
          {done ? (
            <div className="py-6 text-center" role="status">
              <CheckCircle2 className="mx-auto size-14 text-[#F2B33D]" />
              <h2 className="mt-4 text-3xl font-medium" style={vetFont}>¡Listo! Te esperamos con {pet}.</h2>
              <p className="mt-2 text-white/70">Servicio: {service}. Te confirmaremos por WhatsApp.</p>
              <button type="button" onClick={() => { setDone(false); setPet('') }} className="mt-6 rounded-full bg-white/10 px-6 py-3 font-semibold">
                Agendar otra cita
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (pet.trim()) setDone(true)
              }}
            >
              <h2 className="text-3xl font-medium @3xl:text-4xl" style={vetFont}>Agenda una cita en segundos</h2>
              <div className="mt-8 grid gap-4 @3xl:grid-cols-[1fr_1fr_auto]">
                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">Nombre de tu mascota</span>
                  <input required value={pet} onChange={(e) => setPet(e.target.value)} placeholder="Ej. Luna" className="h-12 w-full rounded-2xl bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:ring-2 focus:ring-[#F2B33D]" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">Servicio</span>
                  <select value={service} onChange={(e) => setService(e.target.value)} className="h-12 w-full rounded-2xl bg-white/10 px-4 text-white outline-none focus:ring-2 focus:ring-[#F2B33D]">
                    {services.map((s) => (
                      <option key={s.name} className="text-black">{s.name}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="h-12 self-end rounded-full bg-[#F2B33D] px-7 font-semibold text-[#173F35] transition hover:brightness-105">
                  Agendar
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-[#173F35]/10 py-8 text-center text-sm text-[#5B6862]">
        Vantage Veterinary · Clínica ficticia creada como demostración
      </footer>
    </div>
  )
}
