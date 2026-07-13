export type GetMySubmissionResponse = {
  id: number
  form_id: number
  respondent_id: number
}

export type SubmissionAnswerOption = {
  option_id: number
  label: string
  value: string
}

export type SubmissionAnswer = {
  id: number
  field_id: number
  field_label: string
  value: string | null
  options: SubmissionAnswerOption[]
}

export type SubmissionDetailResult = {
  id: number
  form_id: number
  respondent_id: number | null
  submitted_at: Date
  answers: SubmissionAnswer[]
}

export type SubmissionRespondent = {
  id: number
  name: string
  email: string
}

export type SubmissionListItem = {
  id: number
  form_id: number
  submitted_at: Date
  answer_count: number
  respondent: SubmissionRespondent | null
}

export type GetAllSubmissionsParams = {
  page?: number
  limit?: number
  sort?: 'asc' | 'desc'
}

export type SubmissionListResult = {
  data: SubmissionListItem[]
  meta: {
    total: number
    page: number
    limit: number
    total_pages: number
  }
}

export interface SubmissionExportResult {
  success: boolean
  message: string
}
