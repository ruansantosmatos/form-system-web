'use client'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/src/components/ui/button'

interface SubmittedCardProps {
  allowEditResponse: boolean
  onEdit: () => void
}

export function SubmittedCard({ allowEditResponse, onEdit }: SubmittedCardProps) {
  return (
    <main className="flex min-h-screen flex-col bg-indigo-50/60 p-4">
      <div className="mx-auto my-auto w-full max-w-md rounded-lg bg-white px-8 py-10 text-center shadow-sm">
        <CheckCircle className="mx-auto mb-4 size-12 text-indigo-500" />
        <h2 className="text-xl font-medium">Resposta enviada!</h2>
        <p className="text-muted-foreground mt-2 text-sm">Suas respostas foram registradas com sucesso.</p>
        {allowEditResponse && (
          <Button variant="outline" className="mt-6 cursor-pointer" onClick={onEdit}>
            Editar resposta
          </Button>
        )}
      </div>
    </main>
  )
}
