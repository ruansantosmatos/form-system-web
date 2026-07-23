import { SectionImageView } from '@/src/components'

export function SectionHeader({
  section,
  formId,
}: {
  section: { id: number; title?: string | null; description?: string | null }
  formId: number
}) {
  return (
    <div className="overflow-hidden rounded-lg border-t-6 border-t-indigo-600 bg-white shadow-sm">
      <div className="px-6 py-5 sm:px-8 sm:py-6">
        <h2 className="text-xl font-medium">{section.title || 'Seção sem título'}</h2>
        {section.description && <p className="text-muted-foreground mt-1.5 text-sm">{section.description}</p>}
        <SectionImageView formId={formId} sectionId={section.id} />
      </div>
    </div>
  )
}
