import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Textarea } from '@/src/components/ui/textarea'
import { Checkbox } from '@/src/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/src/components/ui/radio-group'
import type { FieldOption } from '@/src/types'

const PLACEHOLDER_OPTIONS = ['Opção 1', 'Opção 2', 'Opção 3']

const underlineInput =
  'h-auto rounded-none border-0 border-b border-gray-300 px-0 py-1.5 text-sm :bg-transparent :opacity-100 focus-visible:ring-0'

const optionLabel = 'flex cursor-default items-center gap-2.5 text-sm font-normal text-gray-700'

function SimpleTextField() {
  return <Input type="text" placeholder="Resposta curta" className={underlineInput} />
}

function LongTextField() {
  return <Textarea placeholder="Resposta longa" className={`${underlineInput} min-h-0 resize-none`} />
}

function MultipleChoiceField({ options }: { options?: FieldOption[] }) {
  const items = options?.length ? options.map(o => o.label) : PLACEHOLDER_OPTIONS
  return (
    <RadioGroup className="gap-2.5">
      {items.map(opt => (
        <Label key={opt} className={optionLabel}>
          <RadioGroupItem
            value={opt}
            className="shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:text-indigo-500"
          />
          {opt}
        </Label>
      ))}
    </RadioGroup>
  )
}

function CheckboxField({ options }: { options?: FieldOption[] }) {
  const items = options?.length ? options.map(o => o.label) : PLACEHOLDER_OPTIONS
  return (
    <div className="grid gap-2.5">
      {items.map(opt => (
        <Label key={opt} className={optionLabel}>
          <Checkbox className="shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500" />
          {opt}
        </Label>
      ))}
    </div>
  )
}

function DateField() {
  return <Input type="date" className="w-fit cursor-pointer rounded-md border-gray-300 text-sm" />
}

function TimeField() {
  return <Input type="time" className="w-fit cursor-pointer rounded-md border-gray-300 text-sm" />
}

function DateTimeField() {
  return <Input type="datetime-local" className="w-fit cursor-pointer rounded-md border-gray-300 text-sm" />
}

export function FieldTypePreview({ typeName, options }: { typeName?: string; options?: FieldOption[] }) {
  switch (typeName) {
    case 'Campo Simples':
      return <SimpleTextField />
    case 'Campo Longo':
      return <LongTextField />
    case 'Multipla Escolha':
      return <MultipleChoiceField options={options} />
    case 'Caixa de Seleção':
      return <CheckboxField options={options} />
    case 'Data':
      return <DateField />
    case 'Hora':
      return <TimeField />
    case 'Data e Hora':
      return <DateTimeField />
    default:
      return null
  }
}
