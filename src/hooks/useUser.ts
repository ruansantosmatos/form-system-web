'use client'
import { Auth } from '@/src/api/auth'
import { useState, useEffect } from 'react'
import type { SessionUser } from '@/src/types'

export function useUser() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => { getUser() }, [])

  async function getUser() {
    const result = await Auth.getMe()
    setUser(result.success ? result.data : null)
    setIsLoading(false)
  }

  return { user, isLoading }
}
