'use server'

import { notFound } from 'next/navigation'
import { unwrapOrNotFound } from '@/src/utils'
import { Submission } from '@/src/api/submission'
import { SubmissionsDashboard } from '@/src/features/dashboard/SubmissionsDashboard'

const PAGE_LIMIT = 10

export default async function DashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  if (!id || isNaN(formId)) notFound()

  const initialResult = unwrapOrNotFound(await Submission.getAllSubmissions(formId, { page: 1, limit: PAGE_LIMIT }))

  return <SubmissionsDashboard formId={formId} initialResult={initialResult} />
}
