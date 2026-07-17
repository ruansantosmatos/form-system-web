import Link from 'next/link'
import { ClipboardList } from 'lucide-react'
import { Button } from '@/src/components/ui/button'

export function LandingHeader() {
  return (
    <header className="bg-background sticky top-0 z-50 flex h-14 w-full shrink-0 items-center justify-between border-b px-4 shadow-sm sm:h-16 sm:px-6">
      <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
        <div className="rounded-lg bg-indigo-600 p-1.5 text-white sm:rounded-xl sm:p-2">
          <ClipboardList className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-gray-900 sm:text-base">FormSystem</span>
      </Link>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" className="h-9 px-3 text-sm">
          <Link href="/login">Entrar</Link>
        </Button>
        <Button asChild className="h-9 bg-indigo-600 px-3 text-sm text-white hover:bg-indigo-700">
          <Link href="/register">Criar conta</Link>
        </Button>
      </div>
    </header>
  )
}
