import type { SectionField, FormField, FieldOption } from '@/src/types'
import { FieldTypePreview } from '@/src/features/form/FieldTypePreview'

export function QuestionCard({
  field,
  typeName,
  options,
}: {
  field: SectionField | FormField
  typeName?: string
  options?: FieldOption[]
}) {
  return (
    <div className="rounded-lg bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6">
      <p className="mb-3 text-base font-medium">
        {field.label}
        {field.required && <span className="ml-0.5 text-red-500">*</span>}
      </p>
      <FieldTypePreview typeName={typeName} options={options} />
    </div>
  )
}
