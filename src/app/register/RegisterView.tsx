'use client'
import { Suspense } from 'react'
import { AuthLayout } from '@/src/components/AuthLayout'
import { RegisterForm } from '@/src/features/register/RegisterForm'

export function RegisterView() {
  return (
    <Suspense>
      <AuthLayout subtitle="Crie sua conta para começar">
        <RegisterForm />
      </AuthLayout>
    </Suspense>
  )
}
