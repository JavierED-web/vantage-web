import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'white'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-[0_10px_30px_-10px_rgb(139_44_255/0.7)] hover:shadow-[0_14px_40px_-10px_rgb(33_150_255/0.7)] hover:-translate-y-0.5 before:absolute before:inset-0 before:bg-white/0 before:transition hover:before:bg-white/10',
  secondary: 'glass text-white hover:bg-white/10 hover:-translate-y-0.5',
  ghost: 'text-mist hover:text-white',
  white: 'bg-white text-ink hover:bg-white/90 hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

interface Common {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

export function buttonClass({ variant = 'primary', size = 'md', className }: Omit<Common, 'children'>) {
  return cn(base, variants[variant], sizes[size], className)
}

export function Button({ variant, size, className, children, ...props }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClass({ variant, size, className })} {...props}>
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  )
}

export function LinkButton({ variant, size, className, children, ...props }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass({ variant, size, className })} {...props}>
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </a>
  )
}
