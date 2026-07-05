import { ShieldAlert } from 'lucide-react'

export function SensitiveDataNotice() {
  return (
    <div className="space-y-2 px-4 pt-2 text-center">
      <div className="text-muted-foreground flex flex-col items-center justify-center gap-1 text-xs sm:flex-row sm:gap-1.5">
        <ShieldAlert className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Nunca inclua senhas, dados de cartão ou outras informações sensíveis neste formulário.</span>
      </div>
      <div className="text-muted-foreground text-xs">
        Ao enviar suas respostas, você concorda com os{' '}
        <a href="/terms" className="text-indigo-600 hover:underline">
          Termos de Uso
        </a>{' '}
        e a{' '}
        <a href="/privacy" className="text-indigo-600 hover:underline">
          Política de Privacidade
        </a>
        .
      </div>
    </div>
  )
}
