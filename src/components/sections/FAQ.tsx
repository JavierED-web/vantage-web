import { useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { contactLink, messages } from '../../config/site'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const faqs: Array<{ q: string; a: ReactNode }> = [
  {
    q: '¿Cuánto cuesta una página web?',
    a: 'Depende de lo que necesites. Nuestros paquetes parten desde $250.000 COP para una carta digital QR y desde $350.000 COP para una landing page. Antes de empezar te enviamos una propuesta con el precio definido según el alcance de tu proyecto.',
  },
  {
    q: '¿Cuánto tiempo tarda el desarrollo?',
    a: 'Depende del tamaño del proyecto y de qué tan rápido tengamos tu contenido (textos, fotos y logo). El plazo de entrega se acuerda en la propuesta, antes de empezar.',
  },
  {
    q: '¿El dominio y el hosting están incluidos?',
    a: 'Depende del paquete acordado. El dominio y el hosting tienen costos propios de los proveedores; en la propuesta te indicamos si están incluidos, por cuánto tiempo y qué pasa al renovarlos.',
  },
  {
    q: '¿Puedo solicitar cambios?',
    a: 'Sí. Durante el desarrollo revisas los avances y pides ajustes; el número de rondas de revisión se define en la propuesta. Los cambios posteriores a la entrega se cotizan según las condiciones acordadas.',
  },
  {
    q: '¿Cómo funciona el menú digital QR?',
    a: (
      <>
        Ponemos un código QR en tus mesas. Tus clientes lo escanean con la cámara del celular, sin descargar aplicaciones, y consultan la
        carta con fotos, precios y disponibilidad; luego piden al mesero como siempre. No incluye pedidos en línea ni pagos. Las
        actualizaciones de la carta las gestionamos nosotros.{' '}
        <a href="#menu-qr" className="font-semibold text-electric-300 underline-offset-2 hover:underline">
          Prueba la demo interactiva
        </a>
        .
      </>
    ),
  },
  {
    q: '¿Necesito conocimientos técnicos para usar mi página?',
    a: 'No. Nos encargamos del diseño, el desarrollo y la publicación. Tú nos compartes la información de tu negocio y revisas el resultado.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 [&>*]:min-w-0">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="Preguntas frecuentes"
            title={
              <>
                Resolvemos tus dudas <span className="text-gradient">antes de empezar</span>
              </>
            }
            description="¿Tienes otra pregunta? Escríbenos y te respondemos sin compromiso."
          />
          <Reveal delay={100} className="mt-6">
            <a {...contactLink(messages.quote)} className="inline-block py-2.5 text-sm font-semibold text-electric-300 hover:text-white">
              Hacer una pregunta →
            </a>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <ul className="divide-y divide-white/[0.07] rounded-3xl border border-white/[0.07] bg-carbon/70">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white transition hover:text-violet-300 sm:px-6"
                    >
                      {f.q}
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-transform duration-300',
                          isOpen && 'rotate-45 bg-brand-gradient ring-transparent',
                        )}
                        aria-hidden
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={cn('grid transition-[grid-template-rows] duration-300 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                  >
                    <div
                      className="overflow-hidden"
                      ref={(el) => {
                        if (el) el.inert = !isOpen
                      }}
                    >
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-mist sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
