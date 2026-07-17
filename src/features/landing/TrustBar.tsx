import { Lock, KeyRound, ShieldCheck } from 'lucide-react'

const ITEMS = [
  { icon: ShieldCheck, label: 'Conforme a LGPD' },
  { icon: KeyRound, label: 'Login com Google e GitHub' },
  { icon: Lock, label: 'Cookies de sessão seguros' },
]

export function TrustBar() {
  return (
    <section className="border-y bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 py-8 sm:px-6 lg:px-8">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
            <Icon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            {label}
          </div>
        ))}
      </div>
    </section>
  )
}
