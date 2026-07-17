'use client'
import type { PublicFieldOption } from '@/src/types'
import { DateField } from '@/src/components/DateField'
import { TimeField } from '@/src/components/TimeField'
import { CheckboxField } from '@/src/components/CheckboxField'
import { DateTimeField } from '@/src/components/DateTimeField'
import { LongTextField } from '@/src/components/LongTextField'
import { SimpleTextField } from '@/src/components/SimpleTextField'
import { MultipleChoiceField } from '@/src/components/MultipleChoiceField'

interface FieldInputProps {
  typeName?: string
  options?: PublicFieldOption[]
  value?: string
  optionIds?: number[]
  hasError?: boolean
  readOnly?: boolean
  onChange?: (value?: string, optionIds?: number[]) => void
}

export function FieldInput({
  typeName,
  options = [],
  value = '',
  optionIds = [],
  hasError,
  readOnly = false,
  onChange,
}: FieldInputProps) {
  switch (typeName) {
    case 'Data':
      return <DateField value={value} readOnly={readOnly} onChange={onChange} />
    case 'Hora':
      return <TimeField value={value} readOnly={readOnly} onChange={onChange} />
    case 'Data e Hora':
      return <DateTimeField value={value} readOnly={readOnly} onChange={onChange} />
    case 'Campo Simples':
      return <SimpleTextField value={value} hasError={hasError} readOnly={readOnly} onChange={onChange} />
    case 'Campo Longo':
      return <LongTextField value={value} hasError={hasError} readOnly={readOnly} onChange={onChange} />
    case 'Multipla Escolha':
      return (
        <MultipleChoiceField
          value={value}
          options={options}
          readOnly={readOnly}
          onChange={onChange}
          optionIds={optionIds}
        />
      )
    case 'Caixa de Seleção':
      return (
        <CheckboxField 
          value={value} 
          options={options} 
          readOnly={readOnly} 
          onChange={onChange} 
          optionIds={optionIds} 
        />
      )
    default:
      return null
  }
}
