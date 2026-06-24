import { Suspense } from 'react'
import { Form } from '@/src/api/form'
import { Field } from '@/src/api/field'
import { Section } from '@/src/api/section'
import { FormPageContent } from '@/src/features/form/FormPageContent'

export default async function FormPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  const [form, sections, fieldCategories] = await Promise.all([
    Form.getFormById(formId),
    Section.getSectionsByFormId(formId),
    Field.getFieldCategories(),
  ])

  return (
    <Suspense fallback={<p>carregando..</p>}>
      <FormPageContent
        formId={form.id}
        title={form.title}
        initialSections={sections}
        description={form.description}
        fieldCategories={fieldCategories}
        initialFavorite={form.is_favorite}
      />
    </Suspense>
  )
}
