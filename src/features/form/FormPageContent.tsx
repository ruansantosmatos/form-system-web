'use client'
import { X, TriangleAlert } from 'lucide-react'
import { FormHeaderCard } from './FormHeaderCard'
import { useRef, useState, useEffect } from 'react'
import { useFormCommands } from './FormCommandsContext'
import { Section as SectionApi } from '@/src/api/section'
import { FormCommandsSidebar } from './FormCommandsSidebar'
import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core'
import type { CreateSectionData, FieldCategory, Section } from '@/src/types'
import { FormSectionCard, type FormSectionCardHandle } from './FormSectionCard'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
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
  const { register } = useFormCommands()
  const [exception, setException] = useState<string | null>(null)
  const [sections, setSections] = useState<Section[]>(initialSections)
  const sectionRefs = useRef<Map<number, FormSectionCardHandle>>(new Map())
  const sectionsRef = useRef(sections)

  useEffect(() => {
    sectionsRef.current = sections
  }, [sections])

  useEffect(() => {
    register({ onAddSection: handleAddSection, onAddQuestion: handleSidebarAddQuestion })
  }, [])

  async function handleAddSection() {
    try {
      const current = sectionsRef.current
      const order = current.length > 0 ? Math.max(...current.map(s => s.order)) + 1 : 1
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
      const exception = (error as Error).message
      setException(exception)
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    try {
      const { active, over } = event
      if (!over || active.id === over.id) return
  
      const oldIndex = sections.findIndex(s => s.id === active.id)
      const newIndex = sections.findIndex(s => s.id === over.id)
  
      const reordered = arrayMove(sections, oldIndex, newIndex)
      setSections(reordered)
      const reorderedPayload = reordered.map((section, index) => ({ id: section.id, order: index + 1 }))
      await SectionApi.updateSections(formId, reorderedPayload)
    } catch (error) {
      const exception = (error as Error).message
      setException(exception)
    }
  }

  function handleSidebarAddQuestion() {
    if (sections.length === 0) return
    const lastSection = sections[sections.length - 1]
    sectionRefs.current.get(lastSection.id)?.addQuestion()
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
        />
        <DndContext collisionDetection={closestCenter} modifiers={[restrictToVerticalAxis, restrictToWindowEdges]} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {sections.map((section, index) => (
                <FormSectionCard
                  order={index + 1}
                  key={section.id}
                  formId={formId}
                  section={section}
                  totalSections={sections.length}
                  fieldCategories={fieldCategories}
                  onDelete={() => handleDeleteSection(section.id)}
                  onError={setException}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      <FormCommandsSidebar onAddSection={handleAddSection} onAddQuestion={handleSidebarAddQuestion} />
    </div>
  )
}
