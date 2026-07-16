'use server'

import { Form } from '@/src/api/form'
import { notFound } from 'next/navigation'
import { ConfigForm } from '@/src/features/config/ConfigForm'

export default async function ConfigPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  const result = await Form.getFormConfig(formId)
  if (!result.success) notFound()

  return <ConfigForm formId={formId} initialConfig={result.data} />
}
