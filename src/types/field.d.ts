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
