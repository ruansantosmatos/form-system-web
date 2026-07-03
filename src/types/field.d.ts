export type FieldType = {
  id: number
  name: string
}

export type FieldCategory = {
  id: number
  name: string
  fieldTypes: FieldType[]
}

export type GetFieldCategoriesResponse = FieldCategory[]

export type FormField = {
  id: number
  form_id: number | null
  section_id: number | null
  category_id: number
  type_id: number
  label: string
  required: boolean
  order: number
  created_at: string | null
  updated_at: string | null
}

export type GetFormFieldsResponse = FormField[]

export type SubmitAnswer = {
  field_id: number
  value?: string
  option_ids?: number[]
}

export type SubmitFormData = {
  answers: SubmitAnswer[]
  respondent_id?: number
}
