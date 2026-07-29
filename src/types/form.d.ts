import type { SectionWithFields } from './section'

export type Form = {
  id: number
  user_id: number
  title: string
  description?: string
  is_favorite: boolean
  created_at: string
  updated_at: string | null
  last_opened_at: string | null
}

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

export type GenerateFormData = {
  prompt: string
}

export type GenerateFormResponse = Form & {
  sections: SectionWithFields[]
}

export type GetAllFormsParams = {
  page?: number
  limit?: number
  sort?: 'asc' | 'desc'
  search?: string
  status: 'all' | 'published' | 'unpublished' | 'favorite'
}

export type GetAllFormsResponse = {
  data: Form[]
  meta: {
    total: number
    page: number
    limit: number
    total_pages: number
  }
}
