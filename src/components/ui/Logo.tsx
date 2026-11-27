import { cn } from '../../lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="vw-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B77DFF" />
          <stop offset="0.5" stopColor="#8B2CFF" />
          <stop offset="1" stopColor="#2196FF" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="#0E0E13" stroke="rgba(255,255,255,0.1)" />
      <path d="M9 11h6.2l4.8 11.6L24.8 11H31L22.6 30h-5.2z" fill="url(#vw-g)" />
      <circle cx="31" cy="29" r="2" fill="#2196FF" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="size-9 transition-transform duration-500 group-hover:rotate-[-6deg]" />
      <span className="text-[17px] font-extrabold tracking-tight text-white">
        Vantage<span className="text-gradient">Web</span>
      </span>
    </span>
  )
}
