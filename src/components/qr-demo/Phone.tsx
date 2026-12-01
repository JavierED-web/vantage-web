import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/** Marco de teléfono realista con barra de estado y "isla". */
export function Phone({ children, className, dark = true }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        'relative aspect-[9/19.2] rounded-[3rem] bg-[#1A1A20] p-[10px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.08)_inset]',
        className,
      )}
    >
      {/* Botones laterales */}
      <span className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-[#2A2A32]" aria-hidden />
      <span className="absolute top-40 -left-[3px] h-14 w-[3px] rounded-l bg-[#2A2A32]" aria-hidden />
      <span className="absolute top-32 -right-[3px] h-20 w-[3px] rounded-r bg-[#2A2A32]" aria-hidden />

      <div className="relative size-full overflow-hidden rounded-[2.4rem] bg-black">
        {/* Barra de estado */}
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 z-40 flex h-9 items-center justify-between px-6 text-[11px] font-semibold',
            dark ? 'text-white' : 'text-[#1F1A17]',
          )}
          aria-hidden
        >
          <span>9:41</span>
          <span className="absolute top-2 left-1/2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
            <svg viewBox="0 0 26 12" className="h-2.5 w-5" fill="none" stroke="currentColor"><rect x="0.5" y="0.5" width="22" height="11" rx="3" opacity="0.5" /><rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor" stroke="none" /><rect x="24" y="4" width="1.5" height="4" rx="0.7" fill="currentColor" stroke="none" opacity="0.5" /></svg>
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}
