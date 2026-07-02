import { notFound } from 'next/navigation'
import { Form } from '@/src/api/form'
import { Field } from '@/src/api/field'
import { Section } from '@/src/api/section'
import { Publication } from '@/src/api/publication'
import { getSessionInfo } from '@/src/utils'
import { RespondForm } from '@/src/features/respond/RespondForm'
import type { FieldCategory, FieldOption } from '@/src/types'

type Props = { searchParams: Promise<{ hash?: string }> }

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

export default async function RespondFormPage({ searchParams }: Props) {
  const { hash } = await searchParams

  if (!hash) notFound()

  const [publication, { access_token }] = await Promise.all([
    Publication.getPublicationByHash(hash).catch(() => notFound()),
    getSessionInfo(),
  ])

  const isAuthenticated = !!access_token
  const formId = publication.form_id

  const [form, sections, fieldCategories, formFields] = await Promise.all([
    Form.getFormById(formId),
    Section.getSectionsByFormId(formId),
    Field.getFieldCategories(),
    Field.getFieldsByFormId(formId),
  ]).catch(() => notFound())

  const typeMap = buildTypeMap(fieldCategories)

  const allFields = [...sections.flatMap(s => s.fields), ...formFields]
  const optionFieldIds = allFields.filter(f => OPTION_TYPE_NAMES.has(typeMap[f.type_id])).map(f => f.id)

  const optionResults = await Promise.all(
    optionFieldIds.map(fieldId => Field.getFieldOptions(formId, fieldId).catch(() => [] as FieldOption[])),
  )

  const optionsMap: Record<number, FieldOption[]> = Object.fromEntries(
    optionFieldIds.map((fieldId, i) => [fieldId, optionResults[i]]),
  )

  return (
    <RespondForm
      form={form}
      formId={formId}
      typeMap={typeMap}
      sections={sections}
      formFields={formFields}
      optionsMap={optionsMap}
      configStatus={publication.config_status}
      isAuthenticated={isAuthenticated}
    />
  )
}
