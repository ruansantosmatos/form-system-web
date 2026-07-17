import type { PublicFieldOption } from './publication'

export type FieldValueProps = {
  value?: string
  hasError?: boolean
  readOnly?: boolean
  onChange?: (value?: string, optionIds?: number[]) => void
}

export type FieldOptionsProps = {
  options: PublicFieldOption[]
  value?: string
  optionIds: number[]
  readOnly?: boolean
  onChange?: (value?: string, optionIds?: number[]) => void
}
