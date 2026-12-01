import { useState } from 'react'
import { AlertCircle, Mail, MapPin, MessageSquareText, Send } from 'lucide-react'
import { hasWhatsApp, site, whatsappLink } from '../../config/site'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { ContactIcon, WhatsAppIcon } from '../layout/WhatsAppButton'

const projectTypes = ['Página web para mi negocio', 'Landing page', 'Tienda online', 'Rediseño de mi web actual', 'Aún no lo sé']

interface FormState {
  name: string
  business: string
  type: string
  message: string
}
type Errors = Partial<Record<keyof FormState, string>>

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Escribe tu nombre.'
  if (f.business.trim().length < 2) e.business = 'Cuéntanos el nombre o tipo de tu negocio.'
  if (!f.type) e.type = 'Elige qué necesitas.'
  return e
}

const field =
  'h-12 w-full rounded-xl border bg-white/[0.03] px-4 text-[15px] text-white outline-none transition placeholder:text-mist/50 focus:border-violet focus:bg-white/[0.05] focus:ring-4 focus:ring-violet/15'

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', business: '', type: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    if (errors[k]) setErrors(validate(next))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`c-${first}`)?.focus()
      return
    }
    const text = [
      `¡Hola, Vantage Web! Soy ${form.name.trim()}.`,
      `Negocio: ${form.business.trim()}.`,
      `Me interesa: ${form.type}.`,
      form.message.trim() && `Detalles: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
    // Envía por el canal configurado: WhatsApp o, si no existe, correo electrónico.
    if (hasWhatsApp) window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    else if (site.email) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Cotización de página web')}&body=${encodeURIComponent(text)}`
    setSent(true)
  }

  const err = (k: keyof FormState) =>
    errors[k] && (
      <p id={`c-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#ff8fa3]">
        <AlertCircle className="size-3.5" aria-hidden /> {errors[k]}
      </p>
    )

  return (
    <section id="contacto" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 [&>*]:min-w-0">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contacto"
            title={
              <>
                Cuéntanos sobre <span className="text-gradient">tu proyecto</span>
              </>
            }
            description={
              hasWhatsApp
                ? 'Completa el formulario y se abrirá WhatsApp con tu mensaje listo para enviar. Te respondemos con una propuesta sin compromiso.'
                : 'Completa el formulario con los datos de tu proyecto y te respondemos con una propuesta sin compromiso.'
            }
          />
          <Reveal delay={100} as="ul" className="mt-8 space-y-4 text-sm text-mist">
            {hasWhatsApp && (
              <li className="flex items-center gap-3">
                <span className="glass grid size-10 place-items-center rounded-xl text-[#25D366]"><WhatsAppIcon className="size-5" /></span>
                Respuesta por WhatsApp
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition hover:text-white">
                  <span className="glass grid size-10 place-items-center rounded-xl text-electric-300"><Mail className="size-5" aria-hidden /></span>
                  {site.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <span className="glass grid size-10 place-items-center rounded-xl text-electric-300"><MessageSquareText className="size-5" aria-hidden /></span>
              Propuesta y precio claros antes de empezar
            </li>
            <li className="flex items-center gap-3">
              <span className="glass grid size-10 place-items-center rounded-xl text-violet-300"><MapPin className="size-5" aria-hidden /></span>
              {site.location}
            </li>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <form noValidate onSubmit={onSubmit} className="gradient-border rounded-3xl bg-carbon p-6 sm:p-8" aria-label="Solicitar cotización">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-2 block text-sm font-semibold text-white">Tu nombre</label>
                <input id="c-name" autoComplete="name" value={form.name} onChange={set('name')} placeholder="Ej. Laura Gómez" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-error' : undefined} className={cn(field, errors.name ? 'border-[#ff8fa3]/60' : 'border-white/10')} />
                {err('name')}
              </div>
              <div>
                <label htmlFor="c-business" className="mb-2 block text-sm font-semibold text-white">Tu negocio</label>
                <input id="c-business" autoComplete="organization" value={form.business} onChange={set('business')} placeholder="Ej. Panadería La Espiga" aria-invalid={!!errors.business} aria-describedby={errors.business ? 'c-business-error' : undefined} className={cn(field, errors.business ? 'border-[#ff8fa3]/60' : 'border-white/10')} />
                {err('business')}
              </div>
              <fieldset className="sm:col-span-2">
                <legend id="c-type-label" className="mb-2 text-sm font-semibold text-white">¿Qué necesitas?</legend>
                <div id="c-type" tabIndex={-1} role="radiogroup" aria-labelledby="c-type-label" aria-describedby={errors.type ? 'c-type-error' : undefined} className="flex flex-wrap gap-2 outline-none">
                  {projectTypes.map((t) => (
                    <label
                      key={t}
                      className={cn(
                        'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-electric',
                        form.type === t ? 'border-transparent bg-brand-gradient text-white' : 'border-white/10 text-mist hover:border-white/25 hover:text-white',
                      )}
                    >
                      <input type="radio" name="type" value={t} checked={form.type === t} onChange={set('type')} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
                {err('type')}
              </fieldset>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="mb-2 flex justify-between text-sm font-semibold text-white">
                  Detalles <span className="font-normal text-mist">Opcional</span>
                </label>
                <textarea id="c-message" rows={4} value={form.message} onChange={set('message')} placeholder="¿Tienes logo? ¿Alguna web que te guste? ¿Para cuándo la necesitas?" className={cn(field, 'h-auto resize-y border-white/10 py-3')} />
              </div>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full" disabled={!hasWhatsApp && !site.email}>
              <ContactIcon className="size-5" /> {hasWhatsApp ? 'Enviar por WhatsApp' : site.email ? 'Enviar por correo' : 'Enviar solicitud'}{' '}
              <Send className="size-4" aria-hidden />
            </Button>
            <p className="mt-3 text-center text-xs text-mist" aria-live="polite">
              {!hasWhatsApp && !site.email
                ? 'Muy pronto habilitaremos nuestros canales de contacto.'
                : sent
                  ? hasWhatsApp
                    ? 'Se abrió WhatsApp en una nueva pestaña con tu mensaje. ¡Solo falta enviarlo!'
                    : 'Se abrió tu aplicación de correo con el mensaje listo para enviar.'
                  : `No guardamos tus datos: el mensaje se envía directamente desde tu ${hasWhatsApp ? 'WhatsApp' : 'correo'}.`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
