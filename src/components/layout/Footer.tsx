import { Mail, MapPin } from 'lucide-react'
import { hasWhatsApp, navLinks, site, whatsappLink } from '../../config/site'
import { services } from '../../data/content'
import { scrollToId } from '../../lib/utils'
import { Logo } from '../ui/Logo'
import { WhatsAppIcon } from './WhatsAppButton'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function Footer() {
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }

  // Solo se muestran los canales realmente configurados.
  const channels = [
    hasWhatsApp && { label: 'WhatsApp', href: whatsappLink(), icon: WhatsAppIcon, external: true, hover: 'hover:text-[#25D366]' },
    site.instagram && { label: 'Instagram', href: site.instagram, icon: InstagramIcon, external: true, hover: 'hover:text-violet-300' },
    site.email && { label: site.email, href: `mailto:${site.email}`, icon: Mail, external: false, hover: 'hover:text-electric-300' },
  ].filter(Boolean) as Array<{ label: string; href: string; icon: typeof Mail; external: boolean; hover: string }>

  return (
    <footer className="border-t border-white/5 bg-carbon/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
            Diseñamos y desarrollamos páginas web, landing pages, tiendas online y cartas digitales QR para negocios que quieren verse
            profesionales y conseguir más clientes.
          </p>
          {channels.some((c) => c.external) && (
            <div className="mt-5 flex gap-2">
              {channels
                .filter((c) => c.external)
                .map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.label} de Vantage Web`}
                    className={`glass grid size-11 place-items-center rounded-xl text-mist transition ${c.hover}`}
                  >
                    <c.icon className="size-[18px]" />
                  </a>
                ))}
            </div>
          )}
        </div>

        <nav aria-label="Navegación del pie de página">
          <h2 className="text-sm font-bold text-white">Navegación</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {[...navLinks, { id: 'faq', label: 'Preguntas frecuentes' }].map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)} className="inline-block py-1.5 text-mist transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Servicios</h2>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            {services.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Contacto</h2>
          <ul className="mt-4 space-y-1 text-sm text-mist">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-2 py-1.5 break-all transition hover:text-white"
                >
                  <c.icon className="size-4 shrink-0" /> {c.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contacto" onClick={go('contacto')} className="inline-block py-1.5 transition hover:text-white">
                Formulario de cotización
              </a>
            </li>
            <li className="flex items-center gap-2 py-1">
              <MapPin className="size-4 shrink-0" aria-hidden /> {site.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-mist sm:px-6">© {site.year} Vantage Web. Diseño y desarrollo web.</p>
      </div>
    </footer>
  )
}
