import Link from 'next/link'
import { Form } from '@/src/api/form'
import { Field } from '@/src/api/field'
import { notFound } from 'next/navigation'
import { Section } from '@/src/api/section'
import { Publication } from '@/src/api/publication'
import { Button } from '@/src/components/ui/button'
import { ArrowLeft, Globe, TriangleAlert } from 'lucide-react'
import { FieldTypePreview } from '@/src/features/form/FieldTypePreview'
import type { SectionField, FormField, FieldCategory, FieldOption } from '@/src/types'

type Props = { searchParams: Promise<{ id?: string }> }

const OPTION_TYPE_NAMES = new Set(['Multipla Escolha', 'Caixa de Seleção'])

function buildTypeMap(categories: FieldCategory[]): Record<number, string> {
  const map: Record<number, string> = {}
  for (const cat of categories) {
    for (const type of cat.fieldTypes) {
      map[type.id] = type.name
    }
  }
  return map
}

function QuestionCard({ field, typeName, options }: { field: SectionField | FormField, typeName?: string, options?: FieldOption[] }) {
  return (
    <div className="rounded-md border bg-white px-6 py-5 shadow-sm">
      <p className="mb-3 text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-0.5 text-red-500">*</span>}
      </p>
      <FieldTypePreview typeName={typeName} options={options} />
    </div>
  )
}

export default async function FormPreviewPage({ searchParams }: Props) {
  const { id } = await searchParams

  if (!id || isNaN(Number(id))) notFound()

  const formId = Number(id)

  const [form, sections, fieldCategories, formFields, publication] = await Promise.all([
    Form.getFormById(formId),
    Section.getSectionsByFormId(formId),
    Field.getFieldCategories(),
    Field.getFieldsByFormId(formId),
    Publication.getPublicationByFormId(formId),
  ]).catch(() => notFound())

  const typeMap = buildTypeMap(fieldCategories)

  const isPublished = publication?.is_active ?? false

  const allFields: Array<SectionField | FormField> = [...sections.flatMap(s => s.fields), ...formFields]

  const optionFieldIds = allFields.filter(f => OPTION_TYPE_NAMES.has(typeMap[f.type_id])).map(f => f.id)

  const optionResults = await Promise.all(optionFieldIds.map(fieldId => Field.getFieldOptions(formId, fieldId).catch(() => [] as FieldOption[])) )

  const optionsMap: Record<number, FieldOption[]> = Object.fromEntries(optionFieldIds.map((fieldId, i) => [fieldId, optionResults[i]]) )


  return (
    <div className="fixed inset-0 z-60 flex flex-col overflow-hidden bg-indigo-50/60">
      <header className="z-10 flex h-14 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Link
            href={`/form/edit/${formId}`}
            className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-sm transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Modo de visualização</span>
          </Link>
        </div>
        <div
          className={`flex items-center gap-1.5 text-sm font-medium ${isPublished ? 'text-indigo-600' : 'text-muted-foreground'}`}
        >
          <Globe className="size-4" />
          {isPublished ? 'Publicado' : 'Não publicado'}
        </div>
      </header>
      {!isPublished && (
        <div className="flex shrink-0 items-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800">
          <TriangleAlert className="size-4 shrink-0" />
          Este formulário não está aceitando respostas.
        </div>
      )}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl space-y-4 px-4 py-8 pb-24">
          <div className="overflow-hidden rounded-md border bg-white shadow-sm">
            <div className="h-2.5 bg-indigo-600" />
            <div className="px-6 py-6">
              <h1 className="text-2xl font-normal">{form.title}</h1>
              {form.description && <p className="text-muted-foreground mt-2 text-sm">{form.description}</p>}
            </div>
          </div>
          {sections.map(section =>
            section.fields
              .slice()
              .sort((a, b) => a.order - b.order)
              .map(field => (
                <QuestionCard
                  field={field}
                  key={`s-${field.id}`}
                  typeName={typeMap[field.type_id]}
                  options={optionsMap[field.id]}
                />
              )),
          )}
          {formFields
            .slice()
            .sort((a, b) => a.order - b.order)
            .map(field => (
              <QuestionCard
                field={field}
                key={`f-${field.id}`}
                typeName={typeMap[field.type_id]}
                options={optionsMap[field.id]}
              />
            ))}
          <div className="flex items-center justify-between pt-1">
            <Button variant="outline" size="default" disabled className="cursor-default">
              Enviar
            </Button>
            <button type="button" className="text-muted-foreground cursor-default text-sm">
              Limpar formulário
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
