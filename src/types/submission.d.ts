export type GetMySubmissionResponse = {
  id: number
  form_id: number
  respondent_id: number
}

export type SubmissionAnswerOption = {
  option_id: number
  option: {
    label: string
    value: string
  }
}

export type SubmissionAnswer = {
  id: number
  submission_id: number
  field_id: number
  value: string | null
  field: {
    id: number
    label: string
  }
  options: SubmissionAnswerOption[]
}

export type GetSubmissionResponse = {
  id: number
  form_id: number
  respondent_id: number | null
  submitted_at: Date
  answers: SubmissionAnswer[]
}
