'use server'

import { notFound } from 'next/navigation'
import { Submission } from '@/src/api/submission'
import { SubmissionsDashboard } from '@/src/features/dashboard/SubmissionsDashboard'

const PAGE_LIMIT = 10

export default async function DashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const formId = Number(id)

  if (!id || isNaN(formId)) notFound()

  const initialResult = await Submission.getAllSubmissions(formId, { page: 1, limit: PAGE_LIMIT }).catch(() =>
    notFound(),
  )

  return <SubmissionsDashboard formId={formId} initialResult={initialResult} />
}
