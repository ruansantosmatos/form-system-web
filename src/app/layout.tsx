import '@/src/styles/globals.css'
import { Geist } from 'next/font/google'
import { cn } from '@/src/lib/utils'
import type { Metadata, Viewport } from 'next'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/src/utils/site-config'
const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Crie e gerencie formulários online`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ['formulários online', 'criador de formulários', 'form builder', 'pesquisas online', 'coleta de respostas'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Crie e gerencie formulários online`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: `${SITE_NAME} — Crie e gerencie formulários online`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#4F46E5',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-br" className={cn('font-sans', geist.variable)}>
      <body className="flex h-screen w-full flex-col bg-white">{children}</body>
    </html>
  )
}
