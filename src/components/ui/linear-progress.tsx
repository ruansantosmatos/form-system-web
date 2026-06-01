import { cn } from '@/src/lib/utils'

interface LinearProgressProps {
  className?: string
}

export function LinearProgress({ className }: LinearProgressProps) {
  return (
    <div className={cn('h-0.5 w-full overflow-hidden bg-indigo-100', className)}>
      <div className="h-full w-1/3 bg-indigo-500" style={{ animation: 'progress-sweep 1.4s ease-in-out infinite' }} />
    </div>
  )
}
