export type FormConfig = {
  starts_at: string | null
  expires_at: string | null
  max_responses: number | null
  allow_anonymous: boolean
  single_response_per_user: boolean
  allow_edit_response: boolean
}

export type UpdateFormConfigData = Partial<FormConfig>
