'use client'
import { Fragment, useState } from 'react'
import type { FieldCategory } from '@/src/types'
import { AutoResizeTextarea } from '@/src/components'
import { Switch } from '@/src/components/ui/switch'
import { ChevronDown, Copy, EllipsisVertical, ImageIcon, Trash2 } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'

interface FormQuestionCardProps {
  initialLabel?: string
  initialTypeId?: string
  onDelete?: () => void
  onDuplicate?: () => void
  initialRequired?: boolean
  fieldCategories: FieldCategory[]
  onError?: (message: string) => void
}

export function FormQuestionCard({
  fieldCategories,
  initialLabel = 'Pergunta',
  initialTypeId,
  initialRequired = false,
  onDelete,
  onDuplicate,
}: FormQuestionCardProps) {

  const defaultType = fieldCategories[0]?.fieldTypes[0]
  
  const [label, setLabel] = useState(initialLabel)
  const [required, setRequired] = useState(initialRequired)
  const [selectedTypeId, setSelectedTypeId] = useState<string>(initialTypeId ?? String(defaultType?.id ?? ''))

  const selectedType = fieldCategories
  .flatMap(cat => cat.fieldTypes)
  .find(type => String(type.id) === selectedTypeId)

  return (
    <div className="relative rounded-lg border-l-6 border-l-indigo-600 bg-white shadow-sm">
      <div className="px-6 py-5 sm:px-8 sm:py-6">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <AutoResizeTextarea
              value={label}
              onChange={e => setLabel(e.target.value)}
              placeholder="Pergunta"
              className="w-full border-b border-b-gray-300 pb-2 text-base font-medium outline-none transition-colors focus:border-b-indigo-500"
            />
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="mt-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-gray-100 hover:text-foreground"
              >
                <ImageIcon className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Adicionar imagem</TooltipContent>
          </Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="mt-0.5 flex min-w-45 shrink-0 cursor-pointer items-center gap-2 rounded-sm border border-gray-300 px-3 py-1.5 text-sm transition-colors hover:border-indigo-400 hover:bg-gray-50"
              >
                <span className="flex-1 text-left">{selectedType?.name ?? 'Selecionar tipo'}</span>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuRadioGroup value={selectedTypeId} onValueChange={setSelectedTypeId}>
                {fieldCategories.map((category, index) => (
                  <Fragment key={category.id}>
                    {index > 0 && <DropdownMenuSeparator />}
                    <DropdownMenuLabel>{category.name}</DropdownMenuLabel>
                    {category.fieldTypes.map(type => (
                      <DropdownMenuRadioItem key={type.id} value={String(type.id)}>
                        {type.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </Fragment>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="mt-4 border-b border-dashed border-b-gray-300 pb-2">
          <p className="select-none text-sm text-muted-foreground/60 italic">
            {selectedType?.name ?? 'Resposta'}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-end gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onDuplicate}
                className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-gray-100 hover:text-foreground"
              >
                <Copy className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Duplicar pergunta</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onDelete}
                className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Excluir pergunta</TooltipContent>
          </Tooltip>
          <div className="ml-2 flex items-center gap-2 border-l border-gray-200 pl-3">
            <span className="text-sm text-muted-foreground">Obrigatória</span>
            <Switch checked={required} onCheckedChange={setRequired} />
          </div>
        </div>
      </div>
    </div>
  )
}
