'use server'
import { getSessionInfo } from '@/src/utils'
import { getMySubmission } from './getMySubmission'
import { getSubmission } from './getSubmission'
import type { GetSubmissionResponse } from '@/src/types'

export async function getUserSubmission(formId: number): Promise<GetSubmissionResponse | null> {
  const { access_token } = await getSessionInfo()
  if (!access_token) return null

  try {
    const mySubmission = await getMySubmission(formId)
    return await getSubmission(formId, mySubmission.id)
  } catch {
    return null
  }
}
