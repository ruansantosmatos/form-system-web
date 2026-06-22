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
