import type { ReactNode } from 'react'
import { cn, img } from '../../lib/utils'

/**
 * Escena de una mesa de restaurante: luz cálida, superficie de madera,
 * un plato y un vaso alrededor del display con el QR.
 */
export function TableScene({ children, dimmed = false, className }: { children: ReactNode; dimmed?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-[28px] ring-1 ring-white/10 transition-all duration-700',
        dimmed && 'lg:scale-[0.96] lg:opacity-60',
        className,
      )}
    >
      {/* Ambiente del restaurante, desenfocado */}
      <img
        src={img('1517248135467-4c7edcad34c4', 900, 700)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover opacity-70 blur-[3px]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120c08]/70 via-[#120c08]/30 to-transparent" aria-hidden />
      {/* Luz cálida de lámpara */}
      <div className="pointer-events-none absolute -top-16 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-[#ffb35c]/25 blur-3xl" aria-hidden />

      {/* Superficie de madera */}
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-[46%]"
        style={{
          background:
            'repeating-linear-gradient(92deg, rgb(255 255 255 / 0.025) 0 2px, transparent 2px 22px), linear-gradient(180deg, #6b4228 0%, #4a2c1a 55%, #2f1b10 100%)',
          boxShadow: 'inset 0 18px 30px -12px rgb(0 0 0 / 0.6)',
        }}
        aria-hidden
      />

      {/* Plato */}
      <div className="absolute bottom-[8%] -left-10 -z-10 size-36 rounded-full bg-[#f4efe6] shadow-[0_16px_30px_-10px_rgb(0_0_0/0.7)] sm:size-40" aria-hidden>
        <div className="absolute inset-4 rounded-full bg-[#ebe4d8] shadow-[inset_0_2px_6px_rgb(0_0_0/0.12)]" />
      </div>
      {/* Cubiertos */}
      <div className="absolute bottom-[14%] left-[30%] -z-10 hidden h-24 w-1.5 rotate-[8deg] rounded-full bg-gradient-to-b from-[#d9d9d9] to-[#9a9a9a] sm:block" aria-hidden />
      {/* Vaso */}
      <div
        className="absolute right-[9%] bottom-[12%] -z-10 h-20 w-12 rounded-b-xl rounded-t-md border border-white/30 bg-gradient-to-b from-white/10 to-white/25 shadow-[0_14px_20px_-8px_rgb(0_0_0/0.6)] backdrop-blur-[2px] sm:h-24 sm:w-14"
        aria-hidden
      >
        <div className="absolute inset-x-1 bottom-1 h-1/2 rounded-b-lg bg-[#f2a23a]/40" />
      </div>

      <div className="relative flex min-h-[420px] items-end justify-center px-6 pt-12 pb-[12%] sm:min-h-[460px]">{children}</div>
    </div>
  )
}
