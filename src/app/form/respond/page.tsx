import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSessionInfo, unwrapOrNotFound } from '@/src/utils'
import { Publication } from '@/src/api/publication'
import { RespondForm } from '@/src/features/respond/RespondForm'

type Props = { searchParams: Promise<{ hash?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { hash } = await searchParams
  if (!hash) return {}

  const result = await Publication.getPublicationByHash(hash)
  if (!result.success) return {}

  const { form } = result.data
  return {
    title: form.title,
    description: form.description || undefined,
    robots: { index: false, follow: false },
  }
}

export default async function RespondFormPage({ searchParams }: Props) {
  const { hash } = await searchParams

  if (!hash) notFound()

  const [publicationResult, { access_token }] = await Promise.all([
    Publication.getPublicationByHash(hash),
    getSessionInfo(),
  ])

  const { publication, form, sections, fields } = unwrapOrNotFound(publicationResult)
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
