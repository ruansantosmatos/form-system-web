'use client'
import { Input } from '@/src/components/ui/input'
import type { FieldValueProps } from '@/src/types'

export function DateTimeField({ value, readOnly = false, onChange }: FieldValueProps) {
  return (
    <Input
      type="datetime-local"
      value={value}
      disabled={readOnly}
      onChange={e => onChange?.(e.target.value)}
      className="w-fit cursor-pointer rounded-md border-gray-300 text-sm"
    />
  )
}
