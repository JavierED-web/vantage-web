import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'center', className, id }: Props) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className={cn('inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-violet-300 uppercase')}>
        <span className="h-px w-6 bg-gradient-to-r from-violet to-electric" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{description}</p>}
    </Reveal>
  )
}
