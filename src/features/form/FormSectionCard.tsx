'use client'
import { CSS } from '@dnd-kit/utilities'
import { useAutoSave } from '@/src/hooks'
import { useSortable } from '@dnd-kit/sortable'
import { Button } from '@/src/components/ui/button'
import { AutoResizeTextarea } from '@/src/components'
import { Section as SectionApi } from '@/src/api/section'
import { CirclePlus, Copy, GripVertical, Trash2 } from 'lucide-react'
import { FormQuestionCard, type FieldValues } from './FormQuestionCard'
import { useState, useEffect, useImperativeHandle, type Ref } from 'react'
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'
import type {
  CreateFieldData,
  CreateFieldOptionData,
  FieldCategory,
  SectionField,
  SectionWithFields,
  UpdateFieldItem,
} from '@/src/types'

export interface FormSectionCardHandle {
  addQuestion: () => void
}

type QuestionEntry = {
  key: number
  order: number
  initialLabel?: string
  initialTypeId?: string
  initialRequired?: boolean
}

interface FormSectionCardProps {
  order: number
  formId: number
  totalSections: number
  onDelete?: () => void
  onDuplicate?: () => void
  section: SectionWithFields
  ref?: Ref<FormSectionCardHandle>
  fieldCategories: FieldCategory[]
  onError?: (message: string) => void
}

export function FormSectionCard({
  formId,
  order,
  section,
  totalSections,
  fieldCategories,
  onError,
  onDelete,
  onDuplicate,
}: FormSectionCardProps) {
  const [values, setValues] = useState({
    title: section.title ?? 'Seção sem título',
    description: section.description ?? 'Sem descrição',
  })

  const [questions, setQuestions] = useState<QuestionEntry[]>([])
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)

  const { saveStatus, scheduleUpdate } = useAutoSave<typeof values>({ onError })

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id })

  useEffect(() => {
    getSectionFields()
  }, [section.id])

  function getCategoryByTypeId(typeId: string) {
    return fieldCategories.find(cat => cat.fieldTypes.some(t => String(t.id) === typeId))
  }

  function toQuestionEntry(field: SectionField): QuestionEntry {
    return {
      key: field.id,
      order: field.order,
      initialLabel: field.label,
      initialTypeId: String(field.type_id),
      initialRequired: field.required,
    }
  }

  function buildPayloadUpdateField(values: FieldValues, fieldId: number): UpdateFieldItem {
    const category = getCategoryByTypeId(values.typeId)
    if (!category) throw new Error('Categoria do campo não encontrada.')

    return {
      id: fieldId,
      label: values.label,
      required: values.required,
      type_id: Number(values.typeId),
      category_id: category?.id,
    }
  }

  function handleCreateOption(fieldId: number) {
    return (data: CreateFieldOptionData) => SectionApi.createFieldOption(formId, section.id, fieldId, data)
  }

  function handleDeleteOption(fieldId: number) {
    return (optionId: number) => SectionApi.deleteFieldOption(formId, section.id, fieldId, optionId)
  }

  function handleDeleteClick() {
    if (questions.length > 0) {
      setDeleteConfirmOpen(true)
    } else {
      onDelete?.()
    }
  }

  function handleUpdateOption(fieldId: number) {
    return (optionId: number, data: { label: string; value: string }) =>
      SectionApi.updateFieldOption(formId, section.id, fieldId, optionId, data)
  }

  function handleLoadOptions(fieldId: number) {
    return () => SectionApi.getFieldOptions(formId, section.id, fieldId)
  }

  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    scheduleUpdate(next => SectionApi.updateSections(formId, [{ id: section.id, ...next }]), next)
  }

  async function getSectionFields() {
    try {
      const fields = await SectionApi.getFieldsBySectionId(formId, section.id)
      setQuestions(fields.map(toQuestionEntry))
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  async function handleDeleteQuestion(fieldId: number) {
    try {
      await SectionApi.deleteField(formId, section.id, fieldId)
      await getSectionFields()
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  async function handleUpdateQuestion(fieldId: number, values: FieldValues) {
    try {
      const payload = buildPayloadUpdateField(values, fieldId)
      await SectionApi.updateFields(formId, section.id, [payload])
      await getSectionFields()
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  async function handleFieldDragEnd(event: DragEndEvent) {
    try {
      const { active, over } = event
      if (!over || active.id === over.id) return
  
      const oldIndex = questions.findIndex(q => q.key === active.id)
      const newIndex = questions.findIndex(q => q.key === over.id)
  
      const reordered = arrayMove(questions, oldIndex, newIndex)
      setQuestions(reordered)

      const payload: UpdateFieldItem[] = reordered.map((q, index) => ({ id: q.key, order: index + 1 }))      
      await SectionApi.updateFields(formId, section.id, payload)
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  async function handleAddQuestion() {
    try {
      const defaultCategory = fieldCategories[0]
      const defaultType = defaultCategory?.fieldTypes[0]

      const required = false
      const label = 'Pergunta'

      const type_id = defaultType?.id
      const order = questions.length > 0 ? Math.max(...questions.map(q => q.order)) + 1 : 1
      const category_id = defaultCategory.id

      if (!defaultCategory || !defaultType) return
      const data: CreateFieldData = { label, order, type_id, required, category_id }

      await SectionApi.createField(formId, section.id, data)
      getSectionFields()
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  return (
    <div
      ref={setNodeRef}
      suppressHydrationWarning
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }}
    >
      <span className="mb-2 inline-flex select-none items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
        Seção {order} de {totalSections}
      </span>
      <div className="group/card relative overflow-hidden rounded-lg border-l-6 border-l-indigo-600 bg-white shadow-sm">
        <button
          {...attributes}
          {...listeners}
          className="text-muted-foreground hover:text-foreground absolute top-3 right-3 cursor-grab opacity-0 transition-opacity group-hover/card:opacity-100 active:cursor-grabbing"
          suppressHydrationWarning
        >
          <GripVertical className="size-4" />
        </button>
        <div className="px-6 py-5 sm:px-8 sm:py-6">
          <AutoResizeTextarea
            value={values.title}
            onChange={e => handleChange('title', e.target.value)}
            placeholder="Seção sem título"
            className="border-b border-b-gray-400 pb-2 text-xl font-medium transition-colors outline-none focus:border-b-gray-400"
          />
          <AutoResizeTextarea
            value={values.description}
            onChange={e => handleChange('description', e.target.value)}
            placeholder="Sem descrição"
            className="text-muted-foreground mt-3 border-b border-b-gray-400 pb-1 text-sm transition-colors outline-none focus:border-b-gray-400"
          />
          <div className="mt-3 flex items-center justify-between">
            {saveStatus !== 'idle' && (
              <p className="text-muted-foreground text-xs">
                {saveStatus === 'saving' ? 'Salvando…' : 'Alterações salvas'}
              </p>
            )}
            <div className="flex w-full items-center justify-end gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="text-muted-foreground hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-gray-100"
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
                    className="text-muted-foreground hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-gray-100"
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
                    onClick={handleDeleteClick}
                    className="text-muted-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-red-50 hover:text-red-500"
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
        <DndContext
          onDragEnd={handleFieldDragEnd}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
        >
          <SortableContext
            items={questions.map(q => q.key)} 
            strategy={verticalListSortingStrategy}
          >
            <div className="mt-4 space-y-4">
              {questions.map(q => (
                <FormQuestionCard
                  key={q.key}
                  id={q.key}
                  onError={onError}
                  initialLabel={q.initialLabel}
                  initialTypeId={q.initialTypeId}
                  fieldCategories={fieldCategories}
                  initialRequired={q.initialRequired}
                  onLoadOptions={handleLoadOptions(q.key)}
                  onCreateOption={handleCreateOption(q.key)}
                  onDeleteOption={handleDeleteOption(q.key)}
                  onUpdateOption={handleUpdateOption(q.key)}
                  onDelete={() => handleDeleteQuestion(q.key)}
                  onUpdate={(values: FieldValues) => handleUpdateQuestion(q.key, values)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent showCloseButton={false} className="sm:max-w-sm">
          <DialogHeader className="items-center text-center">
            <div className="bg-destructive/10 mb-1 flex size-12 items-center justify-center rounded-full">
              <Trash2 className="text-destructive size-5" />
            </div>
            <DialogTitle>Excluir a seção e as perguntas?</DialogTitle>
            <DialogDescription>
              Se você excluir uma seção, as perguntas e respostas presentes nela também serão excluídas.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" className="cursor-pointer" onClick={() => setDeleteConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button
              className="bg-destructive hover:bg-destructive/85 focus-visible:ring-destructive/30 cursor-pointer text-white"
              onClick={() => {
                setDeleteConfirmOpen(false)
                onDelete?.()
              }}
            >
              <Trash2 className="size-4" />
              Sim, excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
