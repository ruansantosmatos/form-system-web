import type { ReactNode } from 'react'
import { cn } from '@/src/lib/utils'

interface AuthCardProps {
  className?: string
  children: ReactNode
}

export function AuthCard({ className, children }: AuthCardProps) {
  return (
    <div
      className={cn(
        'border-border space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}
