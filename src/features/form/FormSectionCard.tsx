'use client'
import { CSS } from '@dnd-kit/utilities'
import { useAutoSave } from '@/src/hooks'
import { useSortable } from '@dnd-kit/sortable'
import { AutoResizeTextarea } from '@/src/components'
import { FormQuestionCard } from './FormQuestionCard'
import { Section as SectionApi } from '@/src/api/section'
import { CirclePlus, Copy, GripVertical, Trash2 } from 'lucide-react'
import { useState, useEffect, useImperativeHandle, type Ref } from 'react'
import type { CreateFieldData, FieldCategory, SectionWithFields } from '@/src/types'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'

export interface FormSectionCardHandle {
  addQuestion: () => void
}

interface FormSectionCardProps {
  formId: number
  onDelete?: () => void
  onDuplicate?: () => void
  section: SectionWithFields
  ref?: Ref<FormSectionCardHandle>
  fieldCategories: FieldCategory[]
  onError?: (message: string) => void
}

type QuestionEntry = {
  key: number
  initialLabel?: string
  initialTypeId?: string
  initialRequired?: boolean
}

export function FormSectionCard({
  ref,
  formId,
  section,
  fieldCategories,
  onDelete,
  onDuplicate,
  onError,
}: FormSectionCardProps) {
  
  const [values, setValues] = useState({
    title: section.title ?? 'Seção sem título',
    description: section.description ?? 'Sem descrição',
  })

  const [questions, setQuestions] = useState<QuestionEntry[]>([])

  const { 
    saveStatus, 
    scheduleUpdate 
  } = useAutoSave<typeof values>({ onError })

  const { 
    attributes, 
    listeners, 
    setNodeRef, 
    transform, 
    transition, 
    isDragging 
  } = useSortable({ id: section.id })

  useImperativeHandle(ref, () => ({ addQuestion: handleAddQuestion }))

  useEffect(() => { getSectionFields() }, [section.id])
  
  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    scheduleUpdate(next => SectionApi.updateSections(formId, [{ id: section.id, ...next }]), next)
  }

  async function getSectionFields() {
    try {
      const fields = await SectionApi.getFieldsBySectionId(formId, section.id)
      setQuestions(
        fields.map(field => ({
          key: field.id,
          initialLabel: field.label,
          initialTypeId: String(field.type_id),
          initialRequired: field.required,
        })),
      )
    } catch (error) {
      onError?.((error as Error).message)
    }
  }

  async function handleAddQuestion() {
    const defaultCategory = fieldCategories[0]
    const defaultType = defaultCategory?.fieldTypes[0]
    if (!defaultCategory || !defaultType) return

    try {
      const data: CreateFieldData = {
        category_id: defaultCategory.id,
        type_id: defaultType.id,
        label: 'Pergunta',
        required: false,
        order: questions.length + 1,
      }
      
      await SectionApi.createField(formId, section.id, data)
      getSectionFields()
    } catch (error) {
      onError?.((error as Error).message)
    }
  }

  function handleDeleteQuestion(key: number) {
    setQuestions(prev => prev.filter(q => q.key !== key))
  }

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }}
      suppressHydrationWarning
    >
      <div className="group/card relative overflow-hidden rounded-lg border-l-6 border-l-indigo-600 bg-white shadow-sm">
        <button
          {...attributes}
          {...listeners}
          className="absolute top-3 right-3 cursor-grab text-muted-foreground opacity-0 transition-opacity group-hover/card:opacity-100 hover:text-foreground active:cursor-grabbing"
          suppressHydrationWarning
        >
          <GripVertical className="size-4" />
        </button>
        <div className="px-6 py-5 sm:px-8 sm:py-6">
          <AutoResizeTextarea
            value={values.title}
            onChange={e => handleChange('title', e.target.value)}
            placeholder="Seção sem título"
            className="border-b border-b-gray-400 pb-2 text-xl font-medium outline-none transition-colors focus:border-b-gray-400"
          />
          <AutoResizeTextarea
            value={values.description}
            onChange={e => handleChange('description', e.target.value)}
            placeholder="Sem descrição"
            className="mt-3 border-b border-b-gray-400 pb-1 text-sm text-muted-foreground outline-none transition-colors focus:border-b-gray-400"
          />
          <div className="mt-3 flex items-center justify-between">
            {saveStatus !== 'idle' && (
              <p className="text-xs text-muted-foreground">
                {saveStatus === 'saving' ? 'Salvando…' : 'Alterações salvas'}
              </p>
            )}
            <div className="flex w-full items-center justify-end gap-1 opacity-0 transition-opacity group-focus-within/card:opacity-100">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-gray-100 hover:text-foreground"
                  >
                    <CirclePlus className="size-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Adicionar pergunta</TooltipContent>
              </Tooltip>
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
                <TooltipContent side="bottom">Duplicar seção</TooltipContent>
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
                <TooltipContent side="bottom">Excluir seção</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
      {questions.length > 0 && (
        <div className="mt-4 space-y-4">
          {questions.map(q => (
            <FormQuestionCard
              key={q.key}
              fieldCategories={fieldCategories}
              initialLabel={q.initialLabel}
              initialTypeId={q.initialTypeId}
              initialRequired={q.initialRequired}
              onDelete={() => handleDeleteQuestion(q.key)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
