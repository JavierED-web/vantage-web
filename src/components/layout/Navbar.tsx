import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../../config/site'
import { useActiveSection, useLockBodyScroll, useScrolled } from '../../hooks'
import { cn, scrollToId } from '../../lib/utils'
import { Logo } from '../ui/Logo'
import { buttonClass } from '../ui/Button'

// Incluye secciones sin enlace para no resaltar uno incorrecto.
const ids = [...navLinks.map((l) => l.id), 'ventajas', 'proceso', 'menu-qr', 'faq']

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Principal"
        className={cn(
          'mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl px-3 pl-4 transition-all duration-500',
          scrolled || open ? 'border border-white/10 bg-ink/70 shadow-2xl shadow-black/40 backdrop-blur-xl' : 'border border-transparent',
        )}
      >
        <a href="#inicio" onClick={go('inicio')} className="group shrink-0" aria-label="Vantage Web, ir al inicio">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                aria-current={active === l.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  active === l.id ? 'text-white' : 'text-mist hover:text-white',
                )}
              >
                {l.label}
                <span
                  className={cn(
                    'absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-violet to-electric transition-transform duration-300',
                    active === l.id ? 'scale-x-100' : 'scale-x-0',
                  )}
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contacto" onClick={go('contacto')} className={buttonClass({ size: 'sm', className: 'h-11 max-sm:hidden' })}>
            <span className="relative inline-flex items-center gap-1.5">
              Solicitar mi página web <ArrowUpRight className="size-4" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="glass grid size-11 place-items-center rounded-xl text-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        ref={(el) => {
          if (el) el.inert = !open
        }}
        className={cn(
          'mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-ink/95 backdrop-blur-xl transition-all duration-300 lg:hidden',
          open ? 'max-h-[80vh] opacity-100' : 'pointer-events-none max-h-0 border-transparent opacity-0',
        )}
      >
        <ul className="p-2">
          {navLinks.map((l, i) => (
            <li key={l.id} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }} className={cn('transition-all duration-300', open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0')}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className={cn('flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium', active === l.id ? 'bg-white/5 text-white' : 'text-mist')}
              >
                {l.label}
                {active === l.id && <span className="size-1.5 rounded-full bg-electric" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
        <div className="border-t border-white/5 p-3">
          <a href="#contacto" onClick={go('contacto')} className={buttonClass({ className: 'w-full' })}>
            <span className="relative">Solicitar mi página web</span>
          </a>
        </div>
      </div>
    </header>
  )
}
