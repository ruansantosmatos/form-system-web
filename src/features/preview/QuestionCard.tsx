import type { SectionField, FormField, FieldOption } from '@/src/types'
import { FieldInput, FieldImageView } from '@/src/components'

export function QuestionCard({
  field,
  typeName,
  options,
  formId,
}: {
  field: SectionField | FormField
  typeName?: string
  options?: FieldOption[]
  formId: number
}) {
  return (
    <div className="rounded-lg bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6">
      <p className="mb-3 text-base font-medium">
        {field.label}
        {field.required && <span className="ml-0.5 text-red-500">*</span>}
      </p>
      <FieldInput typeName={typeName} options={options} />
      <FieldImageView formId={formId} fieldId={field.id} />
    </div>
  )
}
