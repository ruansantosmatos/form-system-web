'use client'

import { type LucideIcon, CirclePlus, Image, Rows2 } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'

interface Command {
  icon: LucideIcon
  label: string
  onClick?: () => void
}

interface FormCommandsSidebarProps {
  onAddSection?: () => void
  onAddQuestion?: () => void
}

export function FormCommandsSidebar({ onAddSection, onAddQuestion }: FormCommandsSidebarProps) {
  const COMMANDS: Command[] = [
    { icon: CirclePlus, label: 'Adicionar pergunta', onClick: onAddQuestion },
    { icon: Image, label: 'Adicionar imagem' },
    { icon: Rows2, label: 'Adicionar seção', onClick: onAddSection },
  ]

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-gray-100 bg-white px-2 py-1.5 shadow-lg">
        {COMMANDS.map(({ icon: Icon, label, onClick }, index) => (
          <div key={label} className="flex items-center">
            {index > 0 && <div className="mx-1 h-5 w-px bg-gray-200" />}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={onClick}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-gray-100 hover:text-foreground"
                >
                  <Icon className="size-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">{label}</TooltipContent>
            </Tooltip>
          </div>
        ))}
      </div>
    </div>
  )
}
