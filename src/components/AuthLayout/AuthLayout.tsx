import Link from 'next/link'
import type { ReactNode } from 'react'
import { ClipboardList } from 'lucide-react'

interface AuthLayoutProps {
  subtitle: string
  icon?: ReactNode
  children: ReactNode
}

export function AuthLayout({ subtitle, icon, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-y-auto bg-indigo-50 px-3 py-6 sm:px-6 sm:py-10 md:px-8 md:py-12">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2 sm:mb-8 sm:gap-3">
          <Link href="/" className="flex flex-col items-center gap-2 transition-opacity hover:opacity-80 sm:gap-3">
            <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-md sm:rounded-2xl sm:p-3">
              {icon ?? <ClipboardList className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">FormSystem</h1>
          </Link>
          <p className="text-muted-foreground text-xs sm:text-sm">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  )
}
