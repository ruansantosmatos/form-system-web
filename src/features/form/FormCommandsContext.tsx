'use client'
import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react'

interface FormCommandsContextValue {
  onAddSection: () => void
  onAddQuestion: () => void
  register: (handlers: { onAddSection: () => void; onAddQuestion: () => void }) => void
}

const FormCommandsContext = createContext<FormCommandsContextValue>({
  onAddSection: () => {},
  onAddQuestion: () => {},
  register: () => {},
})

export function FormCommandsProvider({ children }: { children: ReactNode }) {
  const handlersRef = useRef<{ onAddSection?: () => void; onAddQuestion?: () => void }>({})

  const register = useCallback((next: { onAddSection: () => void; onAddQuestion: () => void }) => {
    handlersRef.current = next
  }, [])

  const onAddSection = useCallback(() => {
    handlersRef.current.onAddSection?.()
  }, [])

  const onAddQuestion = useCallback(() => {
    handlersRef.current.onAddQuestion?.()
  }, [])

  return (
    <FormCommandsContext.Provider value={{ onAddSection, onAddQuestion, register }}>
      {children}
    </FormCommandsContext.Provider>
  )
}

export function useFormCommands() {
  return useContext(FormCommandsContext)
}
