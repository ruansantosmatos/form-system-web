'use client'
import { cn } from '@/src/lib/utils'
import { type LucideIcon, CirclePlus, Star, Palette, Eye, Rows2 } from 'lucide-react'

interface Command {
  label: string
  icon: LucideIcon
  active?: boolean
  onClick?: () => void
}

interface FormCommandMobileProps {
  favorite?: boolean
  onPreview?: () => void
  onAddSection?: () => void
  onAddQuestion?: () => void
  onToggleFavorite?: () => void
}

export function FormCommandMobile({
  onAddSection,
  onAddQuestion,
  onToggleFavorite,
  onPreview,
  favorite,
}: FormCommandMobileProps) {
  const ITEMS: Command[] = [
    { icon: CirclePlus, label: 'Nova pergunta', onClick: onAddQuestion },
    { icon: Rows2, label: 'Nova seção', onClick: onAddSection },
    { icon: Star, label: 'Favoritar', active: favorite, onClick: onToggleFavorite },
    { icon: Eye, label: 'Visualizar', onClick: onPreview },
  ]

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-gray-200 bg-white sm:hidden">
      <div className="flex items-center justify-around px-1 py-2">
        {ITEMS.map(({ icon: Icon, label, active, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="text-muted-foreground flex flex-1 cursor-pointer flex-col items-center gap-1 py-1 transition-colors hover:text-indigo-600"
          >
            <Icon className={cn('size-5', active && 'fill-yellow-400 text-yellow-400')} />
            <span className="text-[10px] leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
