'use client'
import { useAutoSave } from '@/src/hooks'
import { toPromise } from '@/src/utils/to-promise'
import { Button } from '@/src/components/ui/button'
import { Section as SectionApi } from '@/src/api/section'
import { AutoResizeTextarea, SectionImage, type SectionImageHandle } from '@/src/components'
import { CirclePlus, Copy, ImagePlus, MoreVertical, Trash2 } from 'lucide-react'
import { FormQuestionCard, type FieldValues } from './FormQuestionCard'
import { useState, useEffect, useRef, useImperativeHandle, type Ref } from 'react'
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
  ActionResult,
  CreateFieldData,
  CreateFieldOptionData,
  FieldCategory,
  SectionField,
  SectionWithFields,
  UpdateFieldItem,
} from '@/src/types'

export interface FormSectionCardHandle {
  addQuestion: () => void
  refreshFields: () => void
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
  ref,
}: FormSectionCardProps) {
  const [values, setValues] = useState({
    title: section.title ?? 'Seção sem título',
    description: section.description ?? 'Sem descrição',
  })

  const [questions, setQuestions] = useState<QuestionEntry[]>(() => section.fields.map(toQuestionEntry))
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const sectionImageRef = useRef<SectionImageHandle>(null)

  const { saveStatus, scheduleUpdate } = useAutoSave<typeof values>({ onError })

  useEffect(() => {
    getSectionFields()
  }, [section.id])

  useImperativeHandle(ref, () => ({
    addQuestion: handleAddQuestion,
    refreshFields: getSectionFields,
  }))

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

  function buildPayloadUpdateField(values: FieldValues, fieldId: number): UpdateFieldItem | undefined {
    const category = getCategoryByTypeId(values.typeId)
    if (!category) return undefined

    return {
      id: fieldId,
      label: values.label,
      required: values.required,
      type_id: Number(values.typeId),
      category_id: category.id,
    }
  }

  function unwrap<T>(result: ActionResult<T>): T | undefined {
    if (result.success) return result.data
    onError?.(result.message)
    return undefined
  }

  function succeeded(result: ActionResult<unknown>): boolean {
    if (!result.success) onError?.(result.message)
    return result.success
  }

  function handleCreateOption(fieldId: number) {
    return (data: CreateFieldOptionData) => toPromise(SectionApi.createFieldOption(formId, section.id, fieldId, data))
  }

  function handleDeleteOption(fieldId: number) {
    return (optionId: number) => toPromise(SectionApi.deleteFieldOption(formId, section.id, fieldId, optionId))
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
      toPromise(SectionApi.updateFieldOption(formId, section.id, fieldId, optionId, data))
  }

  function handleLoadOptions(fieldId: number) {
    return () => toPromise(SectionApi.getFieldOptions(formId, section.id, fieldId))
  }

  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    scheduleUpdate(next => toPromise(SectionApi.updateSections(formId, [{ id: section.id, ...next }])), next)
  }

  async function getSectionFields(): Promise<SectionField[]> {
    const fields = unwrap(await SectionApi.getFieldsBySectionId(formId, section.id))
    if (fields) setQuestions(fields.map(toQuestionEntry))
    return fields ?? []
  }

  async function handleDuplicateQuestion(fieldId: number) {
    if (!succeeded(await SectionApi.cloneField(formId, section.id, fieldId))) return
    await getSectionFields()
  }

  async function handleDeleteQuestion(fieldId: number) {
    if (!succeeded(await SectionApi.deleteField(formId, section.id, fieldId))) return
    await getSectionFields()
  }

  async function handleUpdateQuestion(fieldId: number, values: FieldValues) {
    const payload = buildPayloadUpdateField(values, fieldId)
    if (!payload) return onError?.('Categoria do campo não encontrada.')

    if (!succeeded(await SectionApi.updateFields(formId, section.id, [payload]))) return
    await getSectionFields()
  }

  async function handleFieldDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = questions.findIndex(q => q.key === active.id)
    const newIndex = questions.findIndex(q => q.key === over.id)

    const reordered = arrayMove(questions, oldIndex, newIndex)
    setQuestions(reordered)

    const payload: UpdateFieldItem[] = reordered.map((q, index) => ({ id: q.key, order: index + 1 }))
    succeeded(await SectionApi.updateFields(formId, section.id, payload))
  }

  async function handleAddQuestion() {
    const defaultCategory = fieldCategories[0]
    const defaultType = defaultCategory?.fieldTypes[0]
    if (!defaultCategory || !defaultType) return

    const currentFields = await getSectionFields()
    const order = currentFields.length > 0 ? Math.max(...currentFields.map(f => f.order)) + 1 : 1

    const data: CreateFieldData = {
      label: 'Pergunta',
      order,
      type_id: defaultType.id,
      required: false,
      category_id: defaultCategory.id,
    }

    if (!succeeded(await SectionApi.createField(formId, section.id, data))) return
    await getSectionFields()
  }

  return (
    <div>
      <span className="mb-2 inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white select-none">
        Seção {order} de {totalSections}
      </span>
      <div className="group/card relative overflow-hidden rounded-lg border-t-6 border-t-indigo-600 bg-white shadow-sm">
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
          <SectionImage 
            formId={formId} 
            onError={onError} 
            ref={sectionImageRef} 
            sectionId={section.id} 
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
                    onClick={() => sectionImageRef.current?.openFileDialog()}
                    className="text-muted-foreground hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-gray-100"
                  >
                    <ImagePlus className="size-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Adicionar imagem</TooltipContent>
              </Tooltip>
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
          <SortableContext items={questions.map(q => q.key)} strategy={verticalListSortingStrategy}>
            <div className="mt-4 space-y-4">
              {questions.map(q => (
                <FormQuestionCard
                  key={q.key}
                  id={q.key}
                  formId={formId}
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
                  onDuplicate={() => handleDuplicateQuestion(q.key)}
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
