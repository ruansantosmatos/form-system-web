import { notFound } from 'next/navigation'
import { getSessionInfo } from '@/src/utils'
import { Publication } from '@/src/api/publication'
import { RespondForm } from '@/src/features/respond/RespondForm'

type Props = { searchParams: Promise<{ hash?: string }> }

export default async function RespondFormPage({ searchParams }: Props) {
  const { hash } = await searchParams

  if (!hash) notFound()

  const [{ publication, form, sections, fields }, { access_token }] = await Promise.all([
    Publication.getPublicationByHash(hash).catch(() => notFound()),
    getSessionInfo(),
  ])

  const isAuthenticated = !!access_token

  return (
    <RespondForm
      hash={hash}
      form={form}
      fields={fields}
      sections={sections}
      formId={publication.form_id}
      isAuthenticated={isAuthenticated}
      configStatus={publication.config_status}
    />
  )
}
