'use client'
import { toast } from 'sonner'
import { useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useRouter } from 'next/navigation'

export function useSignOut() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function signOut() {
    try {
      setIsLoading(true)
      await Auth.logout()
      router.push('/login')
    } catch (err) {
      toast.error((err as Error).message ?? 'Falha ao encerrar a sessão.')
    } finally {
      setIsLoading(false)
    }
  }

  return { signOut, isLoading }
}
