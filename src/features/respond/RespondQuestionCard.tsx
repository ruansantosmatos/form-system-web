'use client'
import type { PublicField } from '@/src/types'
import { FieldInput, FieldImageView } from '@/src/components'

interface RespondQuestionCardProps {
  field: PublicField
  formId: number
  value?: string
  optionIds?: number[]
  hasError?: boolean
  onChange: (value?: string, optionIds?: number[]) => void
}

export function RespondQuestionCard({ field, formId, value, optionIds, hasError, onChange }: RespondQuestionCardProps) {
  return (
    <div className="rounded-lg bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6">
      <p className="mb-3 text-base font-medium">
        {field.label}
        {field.required && <span className="ml-0.5 text-red-500">*</span>}
      </p>
      <FieldInput
        value={value}
        options={field.options}
        typeName={field.type}
        optionIds={optionIds}
        hasError={hasError}
        onChange={onChange}
      />
      <FieldImageView formId={formId} fieldId={field.id} />
      {hasError && (
        <p className="mt-2 flex items-center gap-1 text-xs text-red-500">
          <span className="inline-block size-1.5 shrink-0 rounded-full bg-red-500" />
          Este campo é obrigatório.
        </p>
      )}
    </div>
  )
}
