'use client'
import { Input } from '@/src/components/ui/input'
import type { FieldValueProps } from '@/src/types'

export function DateField({ value, readOnly = false, onChange }: FieldValueProps) {
  return (
    <Input
      type="date"
      value={value}
      disabled={readOnly}
      onChange={e => onChange?.(e.target.value)}
      className="w-full cursor-pointer rounded-md border-gray-300 text-sm sm:w-fit"
    />
  )
}
