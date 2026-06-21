export type Form = {
  id: number
  user_id: number
  title: string
  description?: string
  published: boolean
  is_favorite: boolean
  created_at: string
  updated_at: string | null
  last_opened_at: string | null
}

export type FormSummary = Pick<
  Form,
  'id' | 'title' | 'description' | 'published' | 'is_favorite' | 'created_at' | 'updated_at' | 'last_opened_at'
>

export type CreateFormData = {
  title: string
  description?: string
}

export type CreateFormResponse = {
  id: number
  title: string
  user_id: number
  description?: string
}

export type GetFormByIdResponse = Form

export type GetAllFormsParams = {
  page?: number
  limit?: number
  sort?: 'asc' | 'desc'
}

export type GetAllFormsResponse = {
  data: FormSummary[]
  meta: {
    total: number
    page: number
    limit: number
    total_pages: number
  }
}
