'use client'
import { useContext } from 'react'
import { FormTitleContext } from '@/src/contexts'

export function useFormTitle() {
  const context = useContext(FormTitleContext)
  if (!context) throw new Error('useFormTitle deve ser usado dentro de um FormTitleProvider')
  return context
}
