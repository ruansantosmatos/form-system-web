'use client'
import { Input } from '@/src/components/ui/input'
import { UNDERLINE_INPUT_CLASS } from '@/src/utils/field-input-styles'
import type { FieldValueProps } from '@/src/types'

export function SimpleTextField({ value, hasError, readOnly = false, onChange }: FieldValueProps) {
  return (
    <Input
      type="text"
      value={value}
      disabled={readOnly}
      placeholder="Sua resposta"
      onChange={e => onChange?.(e.target.value)}
      className={UNDERLINE_INPUT_CLASS + (hasError ? ' border-b-red-400' : '')}
    />
  )
}
