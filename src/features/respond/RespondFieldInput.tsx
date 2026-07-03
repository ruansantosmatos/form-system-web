'use client'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Textarea } from '@/src/components/ui/textarea'
import { Checkbox } from '@/src/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/src/components/ui/radio-group'
import type { PublicFieldOption } from '@/src/types'

const underlineInput = 'h-auto rounded-none border-0 border-b border-gray-300 px-0 py-1.5 text-sm focus-visible:ring-0'

const optionLabel = 'flex cursor-pointer items-center gap-2.5 text-sm font-normal text-gray-700'

interface RespondFieldInputProps {
  typeName?: string
  options?: PublicFieldOption[]
  value?: string
  optionIds?: number[]
  hasError?: boolean
  onChange: (value?: string, optionIds?: number[]) => void
}

export function RespondFieldInput({
  typeName,
  options = [],
  value = '',
  optionIds = [],
  hasError,
  onChange,
}: RespondFieldInputProps) {
  const errorInput = hasError ? ' border-b-red-400' : ''

  switch (typeName) {
    case 'Campo Simples':
      return (
        <Input
          type="text"
          value={value}
          placeholder="Sua resposta"
          className={underlineInput + errorInput}
          onChange={e => onChange(e.target.value)}
        />
      )

    case 'Campo Longo':
      return (
        <Textarea
          value={value}
          placeholder="Sua resposta"
          onChange={e => onChange(e.target.value)}
          className={`${underlineInput}${errorInput} min-h-0 resize-none`}
        />
      )

    case 'Multipla Escolha':
      return (
        <RadioGroup
          className="gap-2.5"
          value={String(optionIds[0] ?? '')}
          onValueChange={v => onChange(undefined, [Number(v)])}
        >
          {options.map(opt => (
            <Label key={opt.id} className={optionLabel}>
              <RadioGroupItem
                value={String(opt.id)}
                className="shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:text-indigo-500"
              />
              {opt.label}
            </Label>
          ))}
        </RadioGroup>
      )

    case 'Caixa de Seleção':
      return (
        <div className="grid gap-2.5">
          {options.map(opt => (
            <Label key={opt.id} className={optionLabel}>
              <Checkbox
                checked={optionIds.includes(opt.id)}
                onCheckedChange={checked => {
                  const next = checked ? [...optionIds, opt.id] : optionIds.filter(id => id !== opt.id)
                  onChange(undefined, next)
                }}
                className="shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500"
              />
              {opt.label}
            </Label>
          ))}
        </div>
      )

    case 'Data':
      return (
        <Input
          type="date"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-fit cursor-pointer rounded-md border-gray-300 text-sm"
        />
      )

    case 'Hora':
      return (
        <Input
          type="time"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-fit cursor-pointer rounded-md border-gray-300 text-sm"
        />
      )

    case 'Data e Hora':
      return (
        <Input
          type="datetime-local"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-fit cursor-pointer rounded-md border-gray-300 text-sm"
        />
      )

    default:
      return null
  }
}
