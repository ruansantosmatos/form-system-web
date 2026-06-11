'use client'
import { useRef, useState } from 'react'
import { X, TriangleAlert } from 'lucide-react'
import { FormHeaderCard } from './FormHeaderCard'
import { Section as SectionApi } from '@/src/api/section'
import { FormCommandsSidebar } from './FormCommandsSidebar'
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core'
import { FormSectionCard, type FormSectionCardHandle } from './FormSectionCard'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'
import type { CreateSectionData, FieldCategory, Section, SectionWithFields } from '@/src/types'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'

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
  
  const [exception, setException] = useState<string | null>(null)
  const [sections, setSections] = useState<Section[]>(initialSections)
  const sectionRefs = useRef<Map<number, FormSectionCardHandle>>(new Map())

  async function handleAddSection() {
    try {
      const order = sections.length + 1
      const data: CreateSectionData = { order, title: 'Seção sem título', description: 'Sem descrição' }
      const section = await SectionApi.createSection(formId, data)
      setSections(prev => [...prev, { ...section, fields: [] }])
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

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = sections.findIndex(s => s.id === active.id)
    const newIndex = sections.findIndex(s => s.id === over.id)

    const reordered = arrayMove(sections, oldIndex, newIndex)
    setSections(reordered)

    try {
      const reorderedPayload = reordered.map((section, index) => ({ id: section.id, order: index + 1 }))
      await SectionApi.updateSections(formId, reorderedPayload)
    } catch (error) {
      setException((error as Error).message)
    }
  }

  function handleSidebarAddQuestion() {
    if (sections.length === 0) return
    const lastSection = sections[sections.length - 1]
    sectionRefs.current.get(lastSection.id)?.addQuestion()
  }

  return (
    <div className="h-screen bg-gray-100/70 px-4 pt-8 pb-24">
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
          formId={formId}
          title={title}
          description={description}
          onError={setException}
        />
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {sections.map(section => (
                <FormSectionCard
                  key={section.id}
                  ref={handle => {
                    if (handle) sectionRefs.current.set(section.id, handle)
                    else sectionRefs.current.delete(section.id)
                  }}
                  formId={formId}
                  section={section}
                  fieldCategories={fieldCategories}
                  onDelete={() => handleDeleteSection(section.id)}
                  onError={setException}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      <FormCommandsSidebar
        onAddSection={handleAddSection}
        onAddQuestion={handleSidebarAddQuestion}
      />
    </div>
  )
}
