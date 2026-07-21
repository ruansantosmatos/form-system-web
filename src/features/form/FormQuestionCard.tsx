'use client'
import { CSS } from '@dnd-kit/utilities'
import { useAutoSave } from '@/src/hooks'
import { OptionsEditor } from './OptionsEditor'
import { useSortable } from '@dnd-kit/sortable'
import { Switch } from '@/src/components/ui/switch'
import { AutoResizeTextarea, FieldImage, FieldInput, type FieldImageHandle } from '@/src/components'
import { Fragment, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { ChevronDown, Copy, GripVertical, Image, Trash2 } from 'lucide-react'
import type { CreateFieldOptionData, FieldCategory, FieldOption } from '@/src/types'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
} from '@/src/components/ui/dropdown-menu'

export type FieldValues = {
  label: string
  required: boolean
  typeId: string
}

interface FormQuestionCardProps {
  id: number
  formId: number
  initialLabel?: string
  initialTypeId?: string
  onDelete?: () => void
  onDuplicate?: () => void
  initialRequired?: boolean
  fieldCategories: FieldCategory[]
  onError?: (message: string) => void
  onLoadOptions?: () => Promise<FieldOption[]>
  onUpdate?: (values: FieldValues) => Promise<void>
  onDeleteOption?: (optionId: number) => Promise<void>
  onCreateOption?: (data: CreateFieldOptionData) => Promise<FieldOption>
  onUpdateOption?: (optionId: number, data: { label: string; value: string }) => Promise<void>
}

export function FormQuestionCard({
  id,
  formId,
  fieldCategories,
  initialLabel = 'Pergunta',
  initialTypeId,
  initialRequired = false,
  onUpdate,
  onDelete,
  onDuplicate,
  onError,
  onCreateOption,
  onDeleteOption,
  onUpdateOption,
  onLoadOptions,
}: FormQuestionCardProps) {
  const [fieldOptions, setFieldOptions] = useState<FieldOption[]>([])
  const { saveStatus, scheduleUpdate } = useAutoSave<FieldValues>({ onError })
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const fieldImageRef = useRef<FieldImageHandle>(null)

  const [{ label, required, typeId }, dispatch] = useReducer(
    (prev: FieldValues, patch: Partial<FieldValues>) => ({ ...prev, ...patch }),
    undefined,
    (): FieldValues => ({
      label: initialLabel,
      required: initialRequired,
      typeId: initialTypeId ?? String(fieldCategories[0]?.fieldTypes[0]?.id ?? ''),
    }),
  )

  const selectedType = useMemo(
    () => fieldCategories.flatMap(cat => cat.fieldTypes).find(type => String(type.id) === typeId),
    [fieldCategories, typeId],
  )

  const isSelectionType = useMemo(
    () => fieldCategories.find(cat => cat.fieldTypes.some(t => String(t.id) === typeId))?.name === 'Seleção',
    [fieldCategories, typeId],
  )

  useEffect(() => {
    if (!isSelectionType || !onLoadOptions) return
    onLoadOptions()
      .then(setFieldOptions)
      .catch(e => onError?.((e as Error).message))
  }, [isSelectionType])

  function update(patch: Partial<FieldValues>) {
    dispatch(patch)
    const next: FieldValues = { label, required, typeId, ...patch }
    if (onUpdate) scheduleUpdate(onUpdate, next)
  }

  return (
    <div
      ref={setNodeRef}
      suppressHydrationWarning
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }}
      className="group/card relative rounded-lg bg-white shadow-sm"
    >
      <button
        {...attributes}
        {...listeners}
        suppressHydrationWarning
        className="text-muted-foreground hover:text-foreground absolute top-3 right-3 cursor-grab opacity-0 transition-opacity group-hover/card:opacity-100 active:cursor-grabbing"
      >
        <GripVertical className="size-4" />
      </button>
      <div className="px-6 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="order-2 min-w-0 flex-1 sm:order-1">
            <AutoResizeTextarea
              value={label}
              onChange={e => update({ label: e.target.value })}
              placeholder="Pergunta"
              className="w-full border-b border-b-gray-300 pb-2 font-sans text-base transition-colors outline-none focus:border-b-indigo-500"
            />
          </div>
          <div className="mx-1 hidden w-px self-stretch bg-gray-200 sm:order-2 sm:block" />
          <div className="order-1 w-full sm:order-3 sm:w-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center gap-2 rounded-sm border border-gray-300 px-3 py-1.5 text-sm transition-colors hover:border-indigo-400 hover:bg-gray-50 sm:mt-0.5 sm:w-auto sm:min-w-45 sm:shrink-0"
                >
                  <span className="flex-1 text-left">{selectedType?.name ?? 'Selecionar tipo'}</span>
                  <ChevronDown className="text-muted-foreground size-4 shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuRadioGroup value={typeId} onValueChange={typeId => update({ typeId })}>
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
        </div>
        <div className="mt-4">
          {isSelectionType ? (
            <OptionsEditor
              onError={onError}
              options={fieldOptions}
              typeName={selectedType?.name}
              onLoadOptions={onLoadOptions}
              onCreateOption={onCreateOption}
              onDeleteOption={onDeleteOption}
              onUpdateOption={onUpdateOption}
            />
          ) : (
            <FieldInput typeName={selectedType?.name} />
          )}
          <FieldImage 
            fieldId={id} 
            formId={formId} 
            onError={onError} 
            ref={fieldImageRef} 
          />
        </div>
        <div className="mt-3 flex items-center justify-end gap-1">
          {saveStatus !== 'idle' && (
            <p className="text-muted-foreground mr-auto text-xs">
              {saveStatus === 'saving' ? 'Salvando…' : 'Alterações Salvas'}
            </p>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => fieldImageRef.current?.openFileDialog()}
                className="text-muted-foreground hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-gray-100"
              >
                <Image className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Adicionar imagem</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onDuplicate}
                className="text-muted-foreground hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-gray-100"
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
                className="text-muted-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Excluir pergunta</TooltipContent>
          </Tooltip>
          <div className="ml-2 flex items-center gap-2 border-l border-gray-200 pl-3">
            <span className="text-muted-foreground text-sm">Obrigatória</span>
            <Switch checked={required} onCheckedChange={required => update({ required })} />
          </div>
        </div>
      </div>
    </div>
  )
}
