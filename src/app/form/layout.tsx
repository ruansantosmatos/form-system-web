'use client'
import Link from 'next/link'
import { cn } from '@/src/lib/utils'
import { Button } from '@/src/components/ui/button'
import { useParams, usePathname } from 'next/navigation'
import { Star, Eye, NotepadText, Palette } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'

type Tab = {
    label: string
    segment: string
}

const TABS: Tab[] = [
    { label: 'Formulário', segment: '' },
    { label: 'Dashboard', segment: 'dashboard' },
    { label: 'Configurações', segment: 'config' },
]

export default function FormLayout({ children }: { children: React.ReactNode }) {
    const { id } = useParams<{ id: string }>()
    const pathname = usePathname()

    function tabHref(segment: string) {
        return segment ? `/form/${id}/${segment}` : `/form/${id}`
    }

    function isActive(segment: string) {
        const href = tabHref(segment)
        return segment === '' ? pathname === href : pathname.startsWith(href)
    }

    return (
        <div className="flex h-screen w-screen flex-col overflow-hidden">
            <header className="z-50 shrink-0 border-b bg-white">
                <div className="flex h-14 min-w-0 items-center justify-between gap-2 px-3">
                    <Link href="/home">
                        <NotepadText className="size-6 shrink-0 cursor-pointer text-indigo-600 sm:size-8" />
                    </Link>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">Teste de UX e UI</span>
                    <div className="ml-auto flex shrink-0 items-center gap-1">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className="text-muted-foreground hover:text-foreground shrink-0 rounded p-0.5 transition-colors cursor-pointer">
                                    <Star className="size-5" />
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>Favoritar</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className="text-muted-foreground hover:text-foreground rounded p-1.5 transition-colors sm:flex cursor-pointer">
                                    <Palette className="size-5" />
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>Personalizar Tema</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className="text-muted-foreground hover:text-foreground rounded p-1.5 transition-colors cursor-pointer">
                                    <Eye className="size-5" />
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>Visualizar</TooltipContent>
                        </Tooltip>
                        <Button size="default" className=" bg-indigo-600 text-white hover:bg-indigo-700 rounded-sm cursor-pointer">
                            Publicar
                        </Button>
                    </div>
                </div>
                <nav className="flex justify-center">
                    {TABS.map(tab => (
                        <Link
                            key={tab.segment}
                            href={tabHref(tab.segment)}
                            className={cn(
                                'border-b-2 px-6 py-2.5 text-sm transition-colors',
                                isActive(tab.segment)
                                    ? 'border-indigo-600 font-medium text-indigo-600'
                                    : 'border-transparent text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {tab.label}
                        </Link>
                    ))}
                </nav>
            </header>
            <main className="flex-1 overflow-y-auto overflow-x-hidden">{children}</main>
        </div>
    )
}
