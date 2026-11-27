import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../../hooks'
import { cn } from '../../lib/utils'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}

export function Reveal({ children, as: Tag = 'div', delay = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  return (
    <Tag ref={ref} className={cn('reveal', inView && 'is-visible', className)} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
