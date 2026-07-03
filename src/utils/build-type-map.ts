import type { FieldCategory } from '@/src/types'

export function buildTypeMap(categories: FieldCategory[]): Record<number, string> {
  const map: Record<number, string> = {}
  for (const cat of categories) {
    for (const type of cat.fieldTypes) {
      map[type.id] = type.name
    }
  }
  return map
}
