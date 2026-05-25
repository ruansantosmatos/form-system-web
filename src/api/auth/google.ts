'use server'
import { redirect } from 'next/navigation'
import { BASE_URL } from '../config'

export async function loginWithGoogle(): Promise<void> {
  const response = await fetch(`${BASE_URL}/auth/google`, { redirect: 'manual' })

  const location = response.headers.get('location')

  if (!location) throw new Error('Falha ao realizar login com Google.')

  redirect(location)
}
