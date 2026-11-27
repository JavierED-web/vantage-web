import { navLinks, site, whatsappLink } from '../../config/site'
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

  return (
    <footer className="border-t border-white/5 bg-carbon/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
            Estudio de diseño y desarrollo web. Creamos sitios modernos y estratégicos para negocios que quieren destacar.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de Vantage Web" className="glass grid size-10 place-items-center rounded-xl text-mist transition hover:text-[#25D366]">
              <WhatsAppIcon className="size-[18px]" />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Vantage Web" className="glass grid size-10 place-items-center rounded-xl text-mist transition hover:text-violet-300">
              <InstagramIcon className="size-[18px]" />
            </a>
          </div>
        </div>

        <nav aria-label="Navegación del pie de página">
          <h3 className="text-sm font-bold text-white">Navegación</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)} className="text-mist transition hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold text-white">Servicios</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-mist">
            {services.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Contacto</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-mist">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">WhatsApp</a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">Instagram</a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-mist sm:px-6">© {site.year} Vantage Web. Diseño y desarrollo web.</p>
      </div>
    </footer>
  )
}
