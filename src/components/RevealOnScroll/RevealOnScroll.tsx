'use client'
import { cn } from '@/src/lib/utils'
import { useInView } from '@/src/hooks'
import type { ReactNode } from 'react'

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
}

export function RevealOnScroll({ children, className }: RevealOnScrollProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 })

  return (
    <div
      ref={ref}
      className={cn(
        isInView ? 'animate-in fade-in-0 slide-in-from-bottom-4 duration-700' : 'opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
