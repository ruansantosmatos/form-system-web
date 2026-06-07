import { Pencil, Trash2, MoreVertical } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'

interface FormActionsMenuProps {
  triggerClassName: string
  onEdit: (event: React.MouseEvent) => void
  onDelete: (event: React.MouseEvent) => void
}

export function FormActionsMenu({ triggerClassName, onEdit, onDelete }: FormActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          onClick={event => event.stopPropagation()}
          className={triggerClassName}
          aria-label="Opções do formulário"
        >
          <MoreVertical className="size-5 sm:size-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onCloseAutoFocus={event => event.preventDefault()}>
        <DropdownMenuItem className="cursor-pointer" onClick={onEdit}>
          <Pencil className="size-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" className="cursor-pointer" onClick={onDelete}>
          <Trash2 className="size-4" />
          Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
