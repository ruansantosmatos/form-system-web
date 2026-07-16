'use client'
import { Textarea } from '@/src/components/ui/textarea'
import { UNDERLINE_INPUT_CLASS } from '@/src/utils/field-input-styles'
import type { FieldValueProps } from '@/src/types'

export function LongTextField({ value, hasError, readOnly = false, onChange }: FieldValueProps) {
  return (
    <Textarea
      value={value}
      disabled={readOnly}
      placeholder="Sua resposta"
      onChange={e => onChange?.(e.target.value)}
      className={`${UNDERLINE_INPUT_CLASS}${hasError ? 'border-b-red-400' : ''} min-h-0 resize-none`}
    />
  )
}
