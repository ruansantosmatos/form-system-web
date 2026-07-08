'use client'
import { createContext } from 'react'

export interface FormTitleContextValue {
  title: string
  setTitle: (title: string) => void
}

export const FormTitleContext = createContext<FormTitleContextValue | null>(null)
