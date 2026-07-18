'use client'
import { Input } from '@/src/components/ui/input'
import type { FieldValueProps } from '@/src/types'

export function DateTimeField({ value, readOnly = false, onChange }: FieldValueProps) {
  return (
    <Input
      value={value}
      disabled={readOnly}
      type="datetime-local"
      onChange={e => onChange?.(e.target.value)}
      className="w-full sm:w-fit cursor-pointer rounded-md border-gray-300 text-sm"
    />
  )
}
