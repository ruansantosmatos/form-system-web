'use client'
import { useState, type ReactNode } from 'react'
import { FormTitleContext } from '@/src/contexts'

export function FormTitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState('')

  return <FormTitleContext.Provider value={{ title, setTitle }}>{children}</FormTitleContext.Provider>
}
