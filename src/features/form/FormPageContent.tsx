'use client'
import { Form } from '@/src/api/form'
import { Field } from '@/src/api/field'
import { X, TriangleAlert } from 'lucide-react'
import { FormHeaderCard } from './FormHeaderCard'
import { useRef, useState, useEffect } from 'react'
import { Section as SectionApi } from '@/src/api/section'
import { FormCommandMobile } from './FormCommandMobile'
import { ReorderSectionsDialog } from './ReorderSectionsDialog'
import { MergeSectionsDialog } from './MergeSectionsDialog'
import { FormQuestionCard, type FieldValues } from './FormQuestionCard'
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core'
import { FormSectionCard, type FormSectionCardHandle } from './FormSectionCard'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type {
  FormField,
  FieldCategory,
  UpdateFieldItem,
  CreateFieldData,
  CreateFieldOptionData,
  UpdateFieldOptionData,
  SectionWithFields,
} from '@/src/types'
import { useRouter } from 'next/navigation'

interface FormPageContentProps {
  formId: number
  title?: string
  description?: string
  initialFavorite?: boolean
  initialSections?: SectionWithFields[]
  fieldCategories?: FieldCategory[]
}

export function FormPageContent({
  formId,
  title,
  description,
  initialFavorite = false,
  fieldCategories = [],
  initialSections = [],
}: FormPageContentProps) {
  const router = useRouter()
  const [reorderOpen, setReorderOpen] = useState(false)
  const [mergeOpen, setMergeOpen] = useState(false)
  const [favorite, setFavorite] = useState(initialFavorite)
  const [formFields, setFormFields] = useState<FormField[]>([])
  const [exception, setException] = useState<string | null>(null)
  const sectionRefs = useRef<Map<number, FormSectionCardHandle>>(new Map())
  const [sections, setSections] = useState<SectionWithFields[]>(initialSections)
  const sectionsRef = useRef(sections)

  useEffect(() => {
    sectionsRef.current = sections
  }, [sections])

  useEffect(() => {
    getFieldsForForm()
  }, [formId])

  useEffect(() => {
    if (!mergeOpen) return
    SectionApi.getSectionsByFormId(formId)
      .then(setSections)
      .catch(error => setException((error as Error).message))
  }, [mergeOpen])

  function handlePreviewForm() {
    router.push(`/form/preview?id=${formId}`)
  }

  async function handleToggleFavorite() {
    const newValue = !favorite
    setFavorite(newValue)
    try {
      await Form.favoriteForm(formId)
    } catch (error) {
      setFavorite(!newValue)
      setException((error as Error).message)
    }
  }

  async function getFieldsForForm() {
    try {
      const fields = await Field.getFieldsByFormId(formId)
      setFormFields(fields)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleAddSection() {
    try {
      const current = sectionsRef.current
      const order = current.length > 0 ? Math.max(...current.map(s => s.order)) + 1 : 1

      const data = { order, title: 'Seção sem título', description: 'Sem descrição' }
      await SectionApi.createSection(formId, data)

      const updated = await SectionApi.getSectionsByFormId(formId)
      setSections(updated)
      await getFieldsForForm()
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleAddQuestion() {
    try {
      const defaultCategory = fieldCategories[0]
      const defaultType = defaultCategory?.fieldTypes[0]
      if (!defaultCategory || !defaultType) return

      const allOrders = [...formFields.map(f => f.order), ...sections.flatMap(s => (s.fields ?? []).map(f => f.order))]
      const order = allOrders.length > 0 ? Math.max(...allOrders) + 1 : 1

      const data: CreateFieldData = {
        label: 'Pergunta',
        order,
        type_id: defaultType.id,
        required: false,
        category_id: defaultCategory.id,
      }

      const field = await Field.createField(formId, data)
      if (field.section_id) sectionRefs.current.get(field.section_id)?.refreshFields()
      await getFieldsForForm()
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleDeleteFormField(fieldId: number) {
    try {
      await Field.deleteField(formId, fieldId)
      await getFieldsForForm()
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleDuplicateFormField(fieldId: number) {
    try {
      await Field.cloneField(formId, fieldId)
      await getFieldsForForm()
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleUpdateFormField(fieldId: number, values: FieldValues) {
    try {
      const category = fieldCategories.find(cat => cat.fieldTypes.some(t => String(t.id) === values.typeId))
      if (!category) throw new Error('Categoria não encontrada.')

      const data: UpdateFieldItem = {
        id: fieldId,
        label: values.label,
        category_id: category.id,
        required: values.required,
        type_id: Number(values.typeId),
      }

      await Field.updateFields(formId, [data])
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleLoadFieldOptions(fieldId: number) {
    try {
      return await Field.getFieldOptions(formId, fieldId)
    } catch (error) {
      setException((error as Error).message)
      return []
    }
  }

  async function handleCreateFieldOption(fieldId: number, data: CreateFieldOptionData) {
    try {
      return await Field.createFieldOption(formId, fieldId, data)
    } catch (error) {
      setException((error as Error).message)
      throw error
    }
  }

  async function handleDeleteFieldOption(fieldId: number, optionId: number) {
    try {
      await Field.deleteFieldOption(formId, fieldId, optionId)
    } catch (error) {
      setException((error as Error).message)
      throw error
    }
  }

  async function handleUpdateFieldOption(fieldId: number, optionId: number, data: UpdateFieldOptionData) {
    try {
      await Field.updateFieldOption(formId, fieldId, optionId, data)
    } catch (error) {
      setException((error as Error).message)
      throw error
    }
  }

  async function handleFormFieldDragEnd(event: DragEndEvent) {
    try {
      const { active, over } = event
      if (!over || active.id === over.id) return
      const oldIndex = formFields.findIndex(f => f.id === active.id)
      const newIndex = formFields.findIndex(f => f.id === over.id)

      const reordered = arrayMove(formFields, oldIndex, newIndex)
      setFormFields(reordered)

      const payload = reordered.map((f, i) => ({ id: f.id, order: i + 1 }))
      await Field.updateFields(formId, payload)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleDeleteSection(sectionId: number) {
    try {
      await SectionApi.deleteSection(formId, sectionId)
      const updated = await SectionApi.getSectionsByFormId(formId)
      setSections(updated)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleDuplicateSection(sectionId: number) {
    try {
      await SectionApi.cloneSection(formId, sectionId)
      const updated = await SectionApi.getSectionsByFormId(formId)
      setSections(updated)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleMergeSections(sourceId: number, destinationId: number) {
    try {
      await SectionApi.mergeSections(formId, sourceId, destinationId)
      const updated = await SectionApi.getSectionsByFormId(formId)

      setSections(updated)
      sectionRefs.current.get(destinationId)?.refreshFields()
    } catch (error) {
      setException((error as Error).message)
      throw error
    }
  }

  async function handleReorderSave(reordered: SectionWithFields[]) {
    try {
      const payload = reordered.map((s, i) => ({ id: s.id, order: i + 1 }))
      await SectionApi.updateSections(formId, payload)
      setSections(reordered)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100/70 pb-24">
      {exception && (
        <Alert variant="destructive" className="mb-4 rounded-none py-3.5">
          <TriangleAlert className="size-5" />
          <AlertTitle>Oops! Tivemos um problema</AlertTitle>
          <AlertDescription>
            {exception}
            <button
              type="button"
              onClick={() => setException(null)}
              aria-label="Fechar alerta"
              className="absolute top-5 right-3 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="size-5" />
            </button>
          </AlertDescription>
        </Alert>
      )}
      <div className="mx-auto max-w-2xl space-y-4 px-4 pt-5">
        <FormHeaderCard
          title={title}
          formId={formId}
          description={description}
          onError={setException}
          onAddSection={handleAddSection}
          onAddQuestion={handleAddQuestion}
          onReorder={sections.length > 1 ? () => setReorderOpen(true) : undefined}
          onMergeSections={sections.length > 1 ? () => setMergeOpen(true) : undefined}
        />
        <div className="space-y-4">
          {sections.map((section, index) => (
            <FormSectionCard
              order={index + 1}
              key={section.id}
              formId={formId}
              section={section}
              onError={setException}
              totalSections={sections.length}
              fieldCategories={fieldCategories}
              onDelete={() => handleDeleteSection(section.id)}
              onDuplicate={() => handleDuplicateSection(section.id)}
              ref={handle => {
                if (handle) sectionRefs.current.set(section.id, handle)
                else sectionRefs.current.delete(section.id)
              }}
            />
          ))}
        </div>
        {formFields.length > 0 && (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleFormFieldDragEnd}
            modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
          >
            <SortableContext items={formFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-4">
                {formFields.map(field => (
                  <FormQuestionCard
                    key={field.id}
                    id={field.id}
                    onError={setException}
                    initialLabel={field.label}
                    initialRequired={field.required}
                    fieldCategories={fieldCategories}
                    initialTypeId={String(field.type_id)}
                    onDelete={() => handleDeleteFormField(field.id)}
                    onDuplicate={() => handleDuplicateFormField(field.id)}
                    onUpdate={values => handleUpdateFormField(field.id, values)}
                    onLoadOptions={() => handleLoadFieldOptions(field.id)}
                    onCreateOption={data => handleCreateFieldOption(field.id, data)}
                    onDeleteOption={optionId => handleDeleteFieldOption(field.id, optionId)}
                    onUpdateOption={(optionId, data) => handleUpdateFieldOption(field.id, optionId, data)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
      <FormCommandMobile
        favorite={favorite}
        onPreview={handlePreviewForm}
        onAddSection={handleAddSection}
        onAddQuestion={handleAddQuestion}
        onToggleFavorite={handleToggleFavorite}
      />
      <ReorderSectionsDialog
        open={reorderOpen}
        sections={sections}
        onSave={handleReorderSave}
        onOpenChange={setReorderOpen}
      />
      <MergeSectionsDialog
        open={mergeOpen}
        sections={sections}
        onMerge={handleMergeSections}
        onOpenChange={setMergeOpen}
      />
    </div>
  )
}
