import { ArrowRight } from 'lucide-react'
import { contactLink, messages } from '../../config/site'
import { scrollToId } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { ContactIcon } from '../layout/WhatsAppButton'

export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="px-4 pb-24 sm:px-6 sm:pb-32">
      <Reveal className="bg-brand-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[32px] px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-white/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-20 -bottom-28 size-80 rounded-full bg-[#00d4ff]/30 blur-3xl" aria-hidden />
        <div className="relative">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-[2.1rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-6xl">
            ¿Listo para llevar tu negocio a internet?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/85">
            Cuéntanos qué vendes y a quién. Te proponemos la web que necesitas, con un precio claro desde el inicio.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              {...contactLink(messages.quote)}
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition hover:-translate-y-0.5 active:scale-95"
            >
              <ContactIcon className="size-5 text-[#1faa53]" /> Quiero una página web
            </a>
            <button
              type="button"
              onClick={() => scrollToId('disenos')}
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink/30 px-7 font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:-translate-y-0.5 hover:bg-ink/40 active:scale-95"
            >
              Explorar nuestros diseños <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
