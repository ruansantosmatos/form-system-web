export type Section = {
  id: number
  title: string | null
  description: string | null
  created_at: Date | null
  updated_at: Date | null
  form_id: number
  order: number
}

export type CreateSectionData = {
  order: number
  title: string
  description: string
}

export type UpdateSectionItem = {
  id: number
  title?: string
  description?: string
  order?: number
}

export type CreateSectionResponse = Section

export type SectionField = {
  id: number
  form_id: number | null
  section_id: number
  category_id: number
  type_id: number
  label: string
  required: boolean
  order: number
  created_at: string | null
  updated_at: string | null
}

export type SectionWithFields = Section & {
  fields: SectionField[]
}

export type GetSectionsResponse = SectionWithFields[]

export type CreateFieldData = {
  category_id: number
  type_id: number
  label: string
  required: boolean
  order: number
}

export type CreateFieldResponse = SectionField

export type UpdateFieldItem = {
  id: number
  category_id?: number
  type_id?: number
  label?: string
  required?: boolean
  order?: number
}

export type CreateFieldOptionData = {
  label: string
  value: string
}

export type UpdateFieldOptionData = {
  label: string
  value: string
}

export type FieldOption = {
  id: number
  field_id: number
  label: string
  value: string
  created_at: string | null
  updated_at: string | null
}

export type CreateFieldOptionResponse = FieldOption
