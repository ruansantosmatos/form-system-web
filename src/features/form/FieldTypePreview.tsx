import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Textarea } from '@/src/components/ui/textarea'
import { Checkbox } from '@/src/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/src/components/ui/radio-group'

const PLACEHOLDER_OPTIONS = ['Opção 1', 'Opção 2', 'Opção 3']

const underlineInput =
  'h-auto rounded-none border-0 border-b border-gray-300 px-0 py-1.5 text-sm :bg-transparent :opacity-100 focus-visible:ring-0'

const optionLabel = 'cursor-default gap-2.5 text-sm font-normal text-muted-foreground/60'

function SimpleTextField() {
  return <Input type="text" placeholder="Resposta curta" className={underlineInput} />
}

function LongTextField() {
  return <Textarea placeholder="Resposta longa" className={`${underlineInput} min-h-0 resize-none`} />
}

function MultipleChoiceField() {
  return (
    <RadioGroup>
      {PLACEHOLDER_OPTIONS.map(opt => (
        <Label key={opt} className={optionLabel}>
          <RadioGroupItem value={opt} className=":opacity-100 size-4 border-gray-300" />
          {opt}
        </Label>
      ))}
    </RadioGroup>
  )
}

function CheckboxField() {
  return (
    <div className="grid gap-2">
      {PLACEHOLDER_OPTIONS.map(opt => (
        <Label key={opt} className={optionLabel}>
          <Checkbox className=":opacity-100 size-4 rounded-lg border-gray-300 data-[state=checked]:border-indigo-600 data-[state=checked]:bg-indigo-600" />
          {opt}
        </Label>
      ))}
    </div>
  )
}

function DateField() {
  return <Input type="date" className="w-fit rounded-md border-gray-300 text-sm" />
}

function TimeField() {
  return <Input type="time" className="w-fit rounded-md border-gray-300 text-sm" />
}

function DateTimeField() {
  return <Input type="datetime-local" className="w-fit rounded-md border-gray-300 text-sm" />
}

const FIELD_RENDERERS: Record<string, () => React.JSX.Element> = {
  'Campo Simples': SimpleTextField,
  'Campo Longo': LongTextField,
  'Multipla Escolha': MultipleChoiceField,
  'Caixa de Seleção': CheckboxField,
  Data: DateField,
  Hora: TimeField,
  'Data e Hora': DateTimeField,
}

export function FieldTypePreview({ typeName }: { typeName?: string }) {
  const Renderer = typeName ? FIELD_RENDERERS[typeName] : null
  if (!Renderer) return null
  return <Renderer />
}
