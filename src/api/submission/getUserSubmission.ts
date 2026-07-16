'use server'
import { getSessionInfo } from '@/src/utils'
import { getMySubmission } from './getMySubmission'
import { getSubmission } from './getSubmission'
import type { SubmissionDetailResult } from '@/src/types'

export async function getUserSubmission(formId: number): Promise<SubmissionDetailResult | null> {
  const { access_token } = await getSessionInfo()
  if (!access_token) return null

  const mySubmissionResult = await getMySubmission(formId)
  if (!mySubmissionResult.success) return null

  const submissionResult = await getSubmission(formId, mySubmissionResult.data.id)
  if (!submissionResult.success) return null

  return submissionResult.data
}
