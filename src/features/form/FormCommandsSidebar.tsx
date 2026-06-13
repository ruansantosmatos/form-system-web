'use client'
import { type LucideIcon, CirclePlus, Star, Palette, Eye, Rows2 } from 'lucide-react'

interface Command {
  label: string
  icon: LucideIcon
  onClick?: () => void
}

interface FormCommandsSidebarProps {
  onAddSection?: () => void
  onAddQuestion?: () => void
}

export function FormCommandsSidebar({ onAddSection, onAddQuestion }: FormCommandsSidebarProps) {
  const ITEMS: Command[] = [
    { icon: CirclePlus, label: 'Nova pergunta', onClick: onAddQuestion },
    { icon: Rows2, label: 'Nova seção', onClick: onAddSection },
    { icon: Star, label: 'Favoritar' },
    { icon: Palette, label: 'Tema' },
    { icon: Eye, label: 'Visualizar' },
  ]

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-gray-200 bg-white sm:hidden">
      <div className="flex items-center justify-around px-1 py-2">
        {ITEMS.map(({ icon: Icon, label, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="text-muted-foreground flex flex-1 cursor-pointer flex-col items-center gap-1 py-1 transition-colors hover:text-indigo-600"
          >
            <Icon className="size-5" />
            <span className="text-[10px] leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
