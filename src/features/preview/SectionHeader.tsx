import type { SectionWithFields } from '@/src/types'

export function SectionHeader({ section }: { section: SectionWithFields }) {
  return (
    <div className="overflow-hidden rounded-lg border-t-6 border-t-indigo-600 bg-white shadow-sm">
      <div className="px-6 py-5 sm:px-8 sm:py-6">
        <h2 className="text-xl font-medium">{section.title || 'Seção sem título'}</h2>
        {section.description && <p className="text-muted-foreground mt-1.5 text-sm">{section.description}</p>}
      </div>
    </div>
  )
}
