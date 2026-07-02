'use server'

import { Form } from '@/src/api/form'
import { ConfigForm } from '@/src/features/config/ConfigForm'

export default async function ConfigPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  const config = await Form.getFormConfig(formId)

  return <ConfigForm formId={formId} initialConfig={config} />
}
