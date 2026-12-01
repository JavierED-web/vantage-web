import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp, ChevronRight, ConciergeBell, MapPin, Star, UtensilsCrossed, X } from 'lucide-react'
import { categories, cop, products, restaurant, type Product } from './menuData'
import { cn, img } from '../../lib/utils'

const serif = { fontFamily: '"Fraunces", Georgia, serif' }

interface MenuAppProps {
  /** true dentro del teléfono de la demo (scroll y modales propios); false como página completa. */
  embedded?: boolean
}

function Availability({ available, className }: { available: boolean; className?: string }) {
  return available ? (
    <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold whitespace-nowrap text-emerald-700', className)}>
      <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden /> Disponible
    </span>
  ) : (
    <span className={cn('inline-flex items-center gap-1 rounded-full bg-[#1F1A17] px-2 py-0.5 text-[9.5px] font-semibold whitespace-nowrap text-white', className)}>
      Agotado por hoy
    </span>
  )
}

/** Carta digital de Casa Aurora para consultar desde la mesa. Solo consulta: sin pedidos ni pagos. */
export function MenuApp({ embedded = false }: MenuAppProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [cat, setCat] = useState(categories[0].id)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Product | null>(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const getTop = useCallback(() => (embedded ? (scrollRef.current?.scrollTop ?? 0) : window.scrollY), [embedded])
  const scrollTo = useCallback(
    (top: number) => (embedded ? scrollRef.current?.scrollTo({ top, behavior: 'smooth' }) : window.scrollTo({ top, behavior: 'smooth' })),
    [embedded],
  )

  useEffect(() => {
    const target: HTMLElement | Window | null = embedded ? scrollRef.current : window
    if (!target) return
    const onScroll = () => setShowTop(getTop() > 380)
    target.addEventListener('scroll', onScroll, { passive: true })
    return () => target.removeEventListener('scroll', onScroll)
  }, [embedded, getTop])

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [selected])

  const chooseCategory = (id: string) => {
    setCat(id)
    const list = listRef.current
    if (!list) return
    // Lleva el inicio de la lista justo debajo de la barra de categorías fija.
    const listTop = embedded ? list.offsetTop - 60 : list.getBoundingClientRect().top + window.scrollY - 60
    if (Math.abs(getTop() - listTop) > 4) scrollTo(listTop)
  }

  const current = categories.find((c) => c.id === cat)!
  // Dentro de la página de Vantage Web la carta no aporta encabezados propios.
  const Title = embedded ? 'p' : 'h1'
  const Subtitle = embedded ? 'p' : 'h2'

  return (
    <div className={cn('relative bg-[#FBF6EE] text-[#1F1A17]', embedded ? 'size-full overflow-hidden' : 'min-h-dvh')}>
      <div ref={scrollRef} className={cn(embedded && 'no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain scroll-smooth')}>
        {/* Encabezado */}
        <header className="relative">
          <img src={img(restaurant.heroPhoto, 760, 560)} alt="Platos de Casa Aurora servidos en la mesa" className="h-52 w-full object-cover" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-[#FBF6EE]" aria-hidden />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <span className="flex items-center gap-2 rounded-full bg-white/90 py-1 pr-3 pl-1 shadow-sm backdrop-blur">
              <span className="grid size-7 place-items-center rounded-full bg-[#C2562F] text-white">
                <UtensilsCrossed className="size-3.5" aria-hidden />
              </span>
              <span className="text-sm font-semibold" style={serif}>{restaurant.name}</span>
            </span>
            <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
              <Star className="size-3 fill-[#FFC857] text-[#FFC857]" aria-hidden /> 4,8
            </span>
          </div>
        </header>

        <section className="relative -mt-14 px-4">
          <div className="rounded-3xl bg-white p-5 shadow-[0_10px_30px_-12px_rgb(31_26_23/0.25)]">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-500" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {restaurant.hours}
            </p>
            <Title className="mt-2 text-[28px] leading-none font-medium" style={serif}>{restaurant.name}</Title>
            <p className="mt-1.5 text-[14px] text-[#C2562F] italic" style={serif}>{restaurant.tagline}</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-[#1F1A17]/60">{restaurant.description}</p>
            <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-[#FBF6EE] p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#C2562F]/10 text-[#C2562F]">
                <ConciergeBell className="size-4" aria-hidden />
              </span>
              <p className="text-[12px] leading-snug text-[#1F1A17]/70">
                <span className="flex items-center gap-1 font-semibold text-[#1F1A17]">
                  <MapPin className="size-3" aria-hidden /> {restaurant.table}
                </span>
                ¿Ya elegiste? Pide a tu mesero cuando estés listo.
              </p>
            </div>
          </div>
        </section>

        {/* Categorías */}
        <nav aria-label="Categorías de la carta" className="sticky top-0 z-10 mt-4 bg-[#FBF6EE]/90 py-3 backdrop-blur-md">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4" role="tablist">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => chooseCategory(c.id)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300 active:scale-95',
                  cat === c.id ? 'bg-[#C2562F] text-white shadow-[0_6px_16px_-6px_rgb(194_86_47/0.7)]' : 'bg-white text-[#1F1A17]/70 ring-1 ring-black/5',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Productos */}
        <div ref={listRef} className="px-4 pb-6" role="tabpanel" aria-label={current.label}>
          <Subtitle className="mt-1 mb-3 text-lg font-medium" style={serif}>{current.label}</Subtitle>
          {loading ? (
            <ul className="space-y-3" aria-label="Cargando la carta">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex gap-3 rounded-2xl bg-white p-3">
                  <span className="size-20 shrink-0 animate-pulse rounded-xl bg-[#F1E8DA]" />
                  <span className="flex-1 space-y-2 pt-1">
                    <span className="block h-3 w-2/3 animate-pulse rounded bg-[#F1E8DA]" />
                    <span className="block h-2.5 w-full animate-pulse rounded bg-[#F1E8DA]" />
                    <span className="block h-2.5 w-1/3 animate-pulse rounded bg-[#F1E8DA]" />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <ul key={cat} className="space-y-3">
              {current.products.map((id, i) => {
                const p = products[id]
                return (
                  <li key={id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms`, animationDuration: '0.5s' }}>
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className={cn(
                        'group flex w-full gap-3 rounded-2xl p-3 text-left transition-all duration-300 active:scale-[0.98]',
                        p.available
                          ? 'bg-white shadow-[0_2px_8px_-4px_rgb(31_26_23/0.15)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgb(31_26_23/0.35)]'
                          : 'bg-white/60 ring-1 ring-black/5',
                      )}
                      aria-label={`${p.name}, ${cop(p.price)}${p.available ? '' : ', agotado por hoy'}. Ver detalles`}
                    >
                      <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                        <img
                          src={img(p.photo, 200, 200)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className={cn('size-full object-cover transition-transform duration-500', p.available ? 'group-hover:scale-110' : 'opacity-60 grayscale')}
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        {p.tag && p.available && (
                          <span className="mb-0.5 text-[9px] font-bold tracking-wider text-[#C2562F] uppercase">{p.tag}</span>
                        )}
                        <span className={cn('text-[14px] leading-snug font-semibold', !p.available && 'text-[#1F1A17]/50')}>{p.name}</span>
                        <span className={cn('mt-0.5 line-clamp-2 text-[12px] leading-snug', p.available ? 'text-[#1F1A17]/55' : 'text-[#1F1A17]/40')}>
                          {p.description}
                        </span>
                        <span className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-1.5">
                          <span className={cn('text-[15px] font-bold', !p.available && 'text-[#1F1A17]/35 line-through')}>{cop(p.price)}</span>
                          <span className="flex items-center gap-1">
                            <Availability available={p.available} />
                            <ChevronRight className="size-4 text-[#1F1A17]/30 transition-transform group-hover:translate-x-0.5" aria-hidden />
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          <p className="mt-8 text-center text-[11px] leading-relaxed text-[#1F1A17]/40">
            Precios en pesos colombianos · Impuestos incluidos
            <br />
            Carta digital creada por <span className="font-semibold text-[#1F1A17]/60">Vantage Web</span>
          </p>
        </div>
      </div>

      {/* Volver al inicio de la carta */}
      <button
        type="button"
        onClick={() => scrollTo(0)}
        aria-label="Volver al inicio de la carta"
        tabIndex={showTop ? 0 : -1}
        className={cn(
          'z-20 grid size-10 place-items-center rounded-full bg-[#1F1A17] text-white shadow-lg transition-all duration-300',
          embedded ? 'absolute right-3 bottom-4' : 'fixed right-4 bottom-5',
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
        )}
      >
        <ArrowUp className="size-4" />
      </button>

      {/* Detalle del producto */}
      {selected && (
        <div className={cn('z-30 flex items-end', embedded ? 'absolute inset-0' : 'fixed inset-0')} role="dialog" aria-modal="true" aria-label={selected.name}>
          <div className="animate-fade-in absolute inset-0 bg-black/45" onClick={() => setSelected(null)} aria-hidden />
          <div className="sheet-up relative mx-auto w-full max-w-md overflow-hidden rounded-t-[28px] bg-white">
            <div className="relative">
              <img
                src={img(selected.photo, 760, 560)}
                alt={selected.name}
                className={cn('h-56 w-full bg-cover bg-center object-cover', !selected.available && 'grayscale-[0.6]')}
                style={{ backgroundImage: `url(${img(selected.photo, 200, 200)})` }}
              />
              {!selected.available && (
                <span className="absolute bottom-3 left-3 rounded-full bg-[#1F1A17]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  Agotado por hoy
                </span>
              )}
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => setSelected(null)}
              aria-label="Cerrar detalle"
              className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 shadow backdrop-blur"
            >
              <X className="size-4" />
            </button>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[22px] leading-tight font-medium" style={serif}>{selected.name}</h3>
                <p className={cn('text-lg font-bold whitespace-nowrap', !selected.available && 'text-[#1F1A17]/35 line-through')}>{cop(selected.price)}</p>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#1F1A17]/60">{selected.description}</p>
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#FBF6EE] p-3 text-[12px] text-[#1F1A17]/70">
                <ConciergeBell className="size-4 shrink-0 text-[#C2562F]" aria-hidden />
                {selected.available
                  ? 'Disponible hoy. Para pedirlo, indícaselo a tu mesero.'
                  : 'Este plato se agotó por hoy. Pregúntale a tu mesero por una alternativa.'}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-4 h-12 w-full rounded-full bg-[#1F1A17] text-sm font-semibold text-white transition active:scale-[0.98]"
              >
                Volver a la carta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
