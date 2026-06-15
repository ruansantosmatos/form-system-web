'use client'
import { X, TriangleAlert } from 'lucide-react'
import { FormHeaderCard } from './FormHeaderCard'
import { useRef, useState, useEffect } from 'react'
import { useFormCommands } from './FormCommandsContext'
import { Section as SectionApi } from '@/src/api/section'
import { FormCommandsSidebar } from './FormCommandsSidebar'
import { ReorderSectionsDialog } from './ReorderSectionsDialog'
import type { FieldCategory, Section } from '@/src/types'
import { FormSectionCard, type FormSectionCardHandle } from './FormSectionCard'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'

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
  const [reorderOpen, setReorderOpen] = useState(false)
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
      const data = { order, title: 'Seção sem título', description: 'Sem descrição' }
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

  async function handleReorderSave(reordered: Section[]) {
    try {
      const payload = reordered.map((s, i) => ({ id: s.id, order: i + 1 }))
      await SectionApi.updateSections(formId, payload)
      setSections(reordered)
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
          onReorder={() => setReorderOpen(true)}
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
            />
          ))}
        </div>
      </div>
      <FormCommandsSidebar onAddSection={handleAddSection} onAddQuestion={handleSidebarAddQuestion} />
      <ReorderSectionsDialog
        open={reorderOpen}
        sections={sections}
        onSave={handleReorderSave}
        onOpenChange={setReorderOpen}
      />
    </div>
  )
}
