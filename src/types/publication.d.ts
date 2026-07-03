export type CreatePublicationData = {
  allow_anonymous?: boolean
  expires_at?: Date
  max_responses?: number
}

export type Publication = {
  id: number
  form_id: number
  hash: string
  allow_anonymous: boolean
  is_active: boolean
  expires_at: Date | null
  max_responses: number | null
  published_at: Date
}

export type CreatePublicationResponse = Publication

export type GetPublicationResponse = Publication

export type PublicationConfigStatus = {
  auth_required: boolean
  not_started: boolean
  expired: boolean
  is_open: boolean
  max_reached: boolean
  accepting_responses: boolean
  single_response: boolean
  allow_edit_response: boolean
}

export type GetPublicationByHashResponse = {
  id: number
  form_id: number
  hash: string
  published_at: string
  is_active: boolean
  config_status: PublicationConfigStatus
}

export type PublicFieldOption = {
  id: number
  label: string
  value: string
}

export type PublicField = {
  id: number
  label: string
  required: boolean
  order: number
  type: string
  category: string
  options: PublicFieldOption[]
}

export type PublicSection = {
  id: number
  title: string | null
  description: string | null
  order: number
  fields: PublicField[]
}

export type PublicFormInfo = {
  id: number
  title: string
  description: string
}

export type PublicationInfo = {
  id: number
  hash: string
  form_id: number
  published_at: Date
  is_active: boolean
  config_status: PublicationConfigStatus
}

export type FormPublicResponse = {
  publication: PublicationInfo
  form: PublicFormInfo
  sections: PublicSection[]
  fields: PublicField[]
}
