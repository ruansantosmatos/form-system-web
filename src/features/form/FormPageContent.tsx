'use client'
import { X, TriangleAlert } from 'lucide-react'
import { Field } from '@/src/api/field'
import { FormHeaderCard } from './FormHeaderCard'
import { useRef, useState, useEffect } from 'react'
import { useFormCommands } from './FormCommandsContext'
import { Section as SectionApi } from '@/src/api/section'
import { FormCommandMobile } from './FormCommandMobile'
import { ReorderSectionsDialog } from './ReorderSectionsDialog'
import { FormQuestionCard, type FieldValues } from './FormQuestionCard'
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core'
import { FormSectionCard, type FormSectionCardHandle } from './FormSectionCard'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type {
  CreateFieldData,
  CreateFieldOptionData,
  FieldCategory,
  FormField,
  Section,
  UpdateFieldItem,
  UpdateFieldOptionData,
} from '@/src/types'

interface FormPageContentProps {
  formId: number
  title?: string
  description?: string
  fieldCategories?: FieldCategory[]
  initialSections?: Section[]
}

export function FormPageContent({
  formId,
  title,
  description,
  fieldCategories = [],
  initialSections = [],
}: FormPageContentProps) {
  const { register } = useFormCommands()
  const [exception, setException] = useState<string | null>(null)
  const [sections, setSections] = useState<Section[]>(initialSections)
  const [formFields, setFormFields] = useState<FormField[]>([])
  const [reorderOpen, setReorderOpen] = useState(false)
  const sectionRefs = useRef<Map<number, FormSectionCardHandle>>(new Map())
  const sectionsRef = useRef(sections)

  useEffect(() => {
    sectionsRef.current = sections
  }, [sections])

  useEffect(() => {
    register({ onAddSection: handleAddSection, onAddQuestion: handleAddQuestion })
  }, [])

  useEffect(() => {
    getFieldsForForm()
  }, [formId])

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

      const order = formFields.length > 0 ? Math.max(...formFields.map(f => f.order)) + 1 : 1
      const data: CreateFieldData = {
        label: 'Pergunta',
        order,
        type_id: defaultType.id,
        required: false,
        category_id: defaultCategory.id,
      }

      const field = await Field.createField(formId, data)
      if (field.section_id) {
        sectionRefs.current.get(field.section_id)?.refreshFields()
      } else {
        setFormFields(prev => [...prev, field as unknown as FormField])
      }
    } catch (error) {
      setException((error as Error).message)
    }
  }

  async function handleDeleteFormField(fieldId: number) {
    try {
      await Field.deleteField(formId, fieldId)
      getFieldsForForm()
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

  async function handleReorderSave(reordered: Section[]) {
    try {
      const payload = reordered.map((s, i) => ({ id: s.id, order: i + 1 }))
      await SectionApi.updateSections(formId, payload)
      setSections(reordered)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      {exception && (
        <Alert variant="destructive" className="rounded-none py-3.5">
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
      <div className="mx-auto max-w-2xl space-y-4">
        <FormHeaderCard
          title={title}
          formId={formId}
          description={description}
          onError={setException}
          onAddSection={handleAddSection}
          onAddQuestion={handleAddQuestion}
          onReorder={sections.length > 1 ? () => setReorderOpen(true) : undefined}
        />
        <div className="space-y-4">
          {sections.map((section, index) => (
            <FormSectionCard
              ref={handle => {
                if (handle) sectionRefs.current.set(section.id, handle)
                else sectionRefs.current.delete(section.id)
              }}
              order={index + 1}
              key={section.id}
              formId={formId}
              section={section}
              onError={setException}
              totalSections={sections.length}
              fieldCategories={fieldCategories}
              onDelete={() => handleDeleteSection(section.id)}
            />
          ))}
        </div>
        {formFields.length > 0 && (
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
            onDragEnd={handleFormFieldDragEnd}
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
        onAddSection={handleAddSection} 
        onAddQuestion={handleAddQuestion} 
      />
      <ReorderSectionsDialog
        open={reorderOpen}
        sections={sections}
        onSave={handleReorderSave}
        onOpenChange={setReorderOpen}
      />
    </div>
  )
}
