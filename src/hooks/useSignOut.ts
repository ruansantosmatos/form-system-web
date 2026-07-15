'use client'
import { toast } from 'sonner'
import { useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useRouter } from 'next/navigation'

export function useSignOut() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function signOut() {
    setIsLoading(true)
    const result = await Auth.logout()

    result.success ? router.push('/login') : toast.error(result.message)

    setIsLoading(false)
  }

  return { signOut, isLoading }
}
