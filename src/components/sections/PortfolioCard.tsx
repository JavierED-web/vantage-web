import { ArrowUpRight, Eye } from 'lucide-react'
import type { Project } from '../../data/projects'
import { messages, contactLink } from '../../config/site'
import { Link } from '../../lib/router'
import { BrowserFrame, DemoPreview } from '../ui/DemoPreview'

export function PortfolioCard({ project }: { project: Project }) {
  const href = `/demos/${project.slug}`
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-white/[0.07] bg-carbon p-3 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/15 hover:shadow-[0_30px_60px_-30px_rgb(139_44_255/0.45)]">
      {/* La miniatura contiene enlaces propios de la demo, así que el enlace va en una capa encima y no la envuelve. */}
      <div className="relative overflow-hidden rounded-2xl">
        <BrowserFrame url={`${project.slug}.vantageweb.co`} className="rounded-2xl shadow-none">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <DemoPreview slug={project.slug} />
          </div>
        </BrowserFrame>
        <span className="absolute top-12 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold tracking-[0.15em] text-white ring-1 ring-white/15 backdrop-blur">
          DEMO
        </span>
        <Link
          href={href}
          tabIndex={-1}
          aria-label={`Ver demostración de ${project.name}`}
          className="absolute inset-0 top-8 grid place-items-center bg-ink/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
            <Eye className="size-4" aria-hidden /> Ver demostración
          </span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-mist">
            <span className="size-2 rounded-full" style={{ background: project.accent }} aria-hidden />
            {project.category}
          </p>
          <span className="text-[11px] text-mist/70">{project.style}</span>
        </div>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-white">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{project.description}</p>
        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-white/75">
          <span className="font-semibold text-white">Ideal para:</span> {project.idealFor}
          {project.slug === 'aura-restaurant' && (
            <>
              {' '}
              ¿Solo necesitas la carta?{' '}
              <a href="#menu-qr" className="font-semibold text-electric-300 underline-offset-2 hover:underline">
                Mira la carta digital QR
              </a>
              .
            </>
          )}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.features.map((f) => (
            <li key={f} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/70">
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2 border-t border-white/5 pt-4 min-[420px]:flex-row min-[420px]:items-center">
          <Link
            href={href}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white min-[420px]:flex-1 text-sm font-semibold text-ink transition hover:bg-white/90"
          >
            Ver demostración <ArrowUpRight className="size-4" aria-hidden />
          </Link>
          <a
            {...contactLink(messages.similar(project.name))}
            className="inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold text-mist ring-1 ring-white/10 transition hover:text-white hover:ring-white/25"
          >
            Quiero uno similar
          </a>
        </div>
      </div>
    </article>
  )
}
