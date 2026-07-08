'use client'

import { useEffect } from 'react'
import { TriangleAlert } from 'lucide-react'
import { Button } from '@/src/components/ui/button'

interface ErrorStateProps {
  error: Error & { digest?: string }
  reset: () => void
  title?: string
  description?: string
}

export function ErrorState({ error, reset, title, description }: ErrorStateProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <div className="bg-destructive/10 flex size-12 items-center justify-center rounded-full">
        <TriangleAlert className="text-destructive size-6" />
      </div>
      <div className="max-w-sm space-y-1.5">
        <h2 className="text-base font-semibold tracking-tight">{title ?? 'Ops! Algo deu errado'}</h2>
        <p className="text-muted-foreground text-sm">
          {description ?? 'Ocorreu um erro inesperado ao carregar esta página. Tente novamente em instantes.'}
        </p>
      </div>
      <Button onClick={reset} className="mt-1 cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700">
        Tentar novamente
      </Button>
    </div>
  )
}
