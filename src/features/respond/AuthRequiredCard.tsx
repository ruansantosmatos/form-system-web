'use client'
import Link from 'next/link'
import { Lock } from 'lucide-react'
import { Button } from '@/src/components/ui/button'

interface AuthRequiredCardProps {
  hash: string
}

export function AuthRequiredCard({ hash }: AuthRequiredCardProps) {
  const redirect = encodeURIComponent(`/form/respond?hash=${hash}`)

  return (
    <main className="flex min-h-screen flex-col bg-indigo-50/60 p-4">
      <div className="mx-auto my-auto w-full max-w-md rounded-lg bg-white px-8 py-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-indigo-50">
          <Lock className="size-6 text-indigo-500" />
        </div>
        <h2 className="text-xl font-medium">Acesso restrito</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Este formulário é exclusivo para usuários autenticados. Faça login na sua conta para visualizá-lo e enviar
          suas respostas.
        </p>
        <Button asChild className="mt-6 cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700">
          <Link href={`/login?redirect=${redirect}`}>Fazer login</Link>
        </Button>
      </div>
    </main>
  )
}
