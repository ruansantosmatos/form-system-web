'use server'
import { Form } from '@/src/api/form'
import { Field } from '@/src/api/field'
import { Section } from '@/src/api/section'
import { notFound } from 'next/navigation'
import { FormPageContent } from '@/src/features/form/FormPageContent'

export default async function FormPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  const [formResult, sectionsResult, fieldCategoriesResult] = await Promise.all([
    Form.getFormById(formId),
    Section.getSectionsByFormId(formId),
    Field.getFieldCategories(),
  ])

  const hasFailedAction = !formResult.success || !sectionsResult.success || !fieldCategoriesResult.success

  if (hasFailedAction) notFound()

  return (
    <FormPageContent
      formId={formResult.data.id}
      title={formResult.data.title}
      initialSections={sectionsResult.data}
      description={formResult.data.description}
      fieldCategories={fieldCategoriesResult.data}
      initialFavorite={formResult.data.is_favorite}
    />
  )
}
