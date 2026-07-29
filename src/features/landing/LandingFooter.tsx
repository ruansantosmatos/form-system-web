import Link from 'next/link'
import { ClipboardList } from 'lucide-react'

const LINKS = [
  { href: '/login', label: 'Entrar' },
  { href: '/register', label: 'Criar conta' },
  { href: '/terms', label: 'Termos de Uso' },
  { href: '/privacy', label: 'Política de Privacidade' },
]

export function LandingFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5">
          <div className="rounded-lg bg-indigo-600 p-1.5 text-white">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-gray-900">FormSystem</span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} FormSystem. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
