import { cn } from '@/src/lib/utils'
import { Label } from '@/src/components/ui/label'

interface SettingRowProps {
  label: string
  description: string
  htmlFor?: string
  stackOnMobile?: boolean
  children: React.ReactNode
}

export function SettingRow({ label, description, htmlFor, stackOnMobile, children }: SettingRowProps) {
  return (
    <div
      className={cn(
        'py-4',
        stackOnMobile
          ? 'flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6'
          : 'flex items-center justify-between gap-6',
      )}
    >
      <div className="min-w-0 flex-1">
        <Label htmlFor={htmlFor} className="cursor-pointer text-sm font-medium">
          {label}
        </Label>
        <p className="text-muted-foreground mt-0.5 text-xs">{description}</p>
      </div>
      {children}
    </div>
  )
}
