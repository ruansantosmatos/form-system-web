'use client'
import { Suspense, useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { AuthLayout } from '@/src/components/AuthLayout'
import { CredentialsForm } from '@/src/features/login/CredentialsForm'
import { TwoFactorChallengeForm } from '@/src/features/login/TwoFactorChallengeForm'

export function LoginView() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}

function LoginForm() {
  const [step, setStep] = useState<'credentials' | 'twofactor'>('credentials')
  const [challengeToken, setChallengeToken] = useState<string | null>(null)
  const [bounceNotice, setBounceNotice] = useState<string | null>(null)

  function handleChallenge(token: string) {
    setChallengeToken(token)
    setStep('twofactor')
  }

  function handleExpire(message: string) {
    setChallengeToken(null)
    setBounceNotice(message)
    setStep('credentials')
  }

  function handleBack() {
    setChallengeToken(null)
    setBounceNotice(null)
    setStep('credentials')
  }

  return (
    <AuthLayout
      icon={step === 'twofactor' ? <ShieldCheck className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" /> : undefined}
      subtitle={step === 'twofactor' ? 'Confirme sua identidade para continuar' : 'Entre na sua conta para continuar'}
    >
      {step === 'twofactor' && challengeToken ? (
        <TwoFactorChallengeForm 
          onBack={handleBack} 
          onExpire={handleExpire} 
          challengeToken={challengeToken} 
        />
      ) : (
        <CredentialsForm 
          initialError={bounceNotice} 
          onChallenge={handleChallenge} 
        />
      )}
    </AuthLayout>
  )
}
