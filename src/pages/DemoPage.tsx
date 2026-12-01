import { Suspense } from 'react'
import { useSeo } from '../lib/seo'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { demos } from '../demos/registry'
import { getProject, projects } from '../data/projects'
import { messages, contactLink } from '../config/site'
import { Link } from '../lib/router'
import { LogoMark } from '../components/ui/Logo'
import { ContactIcon } from '../components/layout/WhatsAppButton'

export default function DemoPage({ slug }: { slug: string }) {
  const project = getProject(slug)
  const entry = demos[slug]

  useSeo({
    title: project ? `${project.name}: demo de ${project.category.toLowerCase()} | Vantage Web` : 'Demo no encontrada | Vantage Web',
    description: project
      ? `Proyecto conceptual de Vantage Web. ${project.description} Ideal para: ${project.idealFor}`
      : 'Esta demostración no existe. Explora el portafolio de Vantage Web.',
    path: `/demos/${slug}`,
  })

  if (!project || !entry) {
    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <p className="text-gradient text-7xl font-extrabold">404</p>
          <h1 className="mt-4 text-2xl font-bold">Esta demostración no existe</h1>
          <Link href="/#disenos" className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-ink">
            Ver todos los diseños
          </Link>
        </div>
      </main>
    )
  }

  const { Page } = entry
  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-3 sm:px-5">
          <Link href="/#disenos" className="flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 text-sm font-semibold text-mist transition hover:bg-white/5 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden />
            <LogoMark className="size-7" />
            <span className="hidden sm:inline">Volver al portafolio</span>
          </Link>
          <p className="flex min-w-0 flex-1 items-center justify-center gap-2 text-sm">
            <span className="shrink-0 rounded-full bg-brand-gradient px-2 py-0.5 text-[10px] font-bold tracking-[0.15em]">DEMO</span>
            <span className="truncate text-mist">
              <span className="font-semibold text-white">{project.name}</span>
              <span className="hidden md:inline"> · Proyecto conceptual de Vantage Web</span>
            </span>
          </p>
          <Link href={`/demos/${next.slug}`} className="hidden rounded-full px-3 py-1.5 text-sm text-mist transition hover:bg-white/5 hover:text-white lg:block">
            Siguiente: {next.name}
          </Link>
          <a
            {...contactLink(messages.similar(project.name))}
            className="flex shrink-0 items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:bg-white/90 sm:px-4"
          >
            <ContactIcon className="size-4 text-[#1faa53]" />
            <span className="hidden sm:inline">Quiero un diseño así</span>
            <span className="sm:hidden">Lo quiero</span>
          </a>
        </div>
      </div>

      <main>
        <Suspense
          fallback={
            <div className="grid min-h-[70vh] place-items-center text-mist">
              <Loader2 className="size-8 animate-spin" aria-label="Cargando demostración" />
            </div>
          }
        >
          <Page />
        </Suspense>
      </main>
    </>
  )
}
