'use client'
import { useState } from 'react'
import { useSignOut } from '@/src/hooks'
import type { SessionUser } from '@/src/types'
import { Button } from '@/src/components/ui/button'
import { LogOut, TriangleAlert, X } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '@/src/components/ui/popover'

interface AccountPopoverProps {
  user: SessionUser | null
  onManageAccount?: () => void
}

export function AccountPopover({ user, onManageAccount }: AccountPopoverProps) {
  const [open, setOpen] = useState(false)
  const { signOut, isLoading } = useSignOut()
  const [showRecoveryWarning, setShowRecoveryWarning] = useState(true)

  const fallback = user?.name?.[0]?.toUpperCase() ?? '?'

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Avatar className="size-8 cursor-pointer ring-2 ring-transparent transition-all hover:ring-indigo-200 sm:size-9">
          <AvatarFallback className="bg-indigo-600 text-sm font-semibold text-white">{fallback}</AvatarFallback>
        </Avatar>
      </PopoverTrigger>
      <PopoverContent className="w-85 overflow-hidden p-0" align="end" sideOffset={8}>
        <div className="flex items-center justify-between border-b px-4 py-3 dark:bg-indigo-950/20">
          <span className="truncate text-sm text-indigo-700 dark:text-indigo-300">{user?.email}</span>
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => setOpen(false)}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive ml-2 shrink-0 cursor-pointer rounded-full p-1 transition-colors dark:hover:bg-indigo-900/40"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex flex-col items-center gap-3 px-4 pt-5 pb-4">
          <Avatar className="size-16 ring-4 ring-indigo-100 dark:ring-indigo-900/40">
            <AvatarFallback className="bg-indigo-600 text-2xl font-semibold text-white">{fallback}</AvatarFallback>
          </Avatar>
          <p className="text-lg font-medium">{user ? `Olá, ${user.name}!` : 'Olá!'}</p>
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer rounded-full border-indigo-200 px-5 text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950/40"
            onClick={onManageAccount}
          >
            Gerenciar sua Conta
          </Button>
          {showRecoveryWarning && (
            <div className="w-full space-y-2 rounded-xl border border-amber-200 bg-amber-50/80 p-3 dark:border-amber-800 dark:bg-amber-950/20">
              <div className="flex items-start gap-2">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-500" />
                <div className="space-y-1">
                  <p className="text-xs leading-snug font-medium">
                    Evite o bloqueio da conta com um e-mail de recuperação
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Adicione um e-mail de recuperação como backup caso tenha problemas de login
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowRecoveryWarning(false)}
                  className="cursor-pointer text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-800 dark:text-indigo-400"
                >
                  Dispensar
                </button>
                <Button
                  size="sm"
                  className="h-7 cursor-pointer rounded-full bg-indigo-600 px-3 text-xs text-white hover:bg-indigo-700"
                >
                  Adicionar e-mail de recuperação
                </Button>
              </div>
            </div>
          )}
        </div>
        <div className="border-t" />
        <div className="p-3">
          <button
            type="button"
            onClick={signOut}
            disabled={isLoading}
            className="border-border text-muted-foreground flex w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-50 dark:hover:border-red-900 dark:hover:bg-red-950/20 dark:hover:text-red-400"
          >
            <LogOut className="size-4 shrink-0" />
            {isLoading ? 'Saindo...' : 'Sair'}
          </button>
        </div>
        <div className="text-muted-foreground flex items-center justify-center gap-1 pb-3 text-[11px]">
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
          >
            Política de Privacidade
          </button>
          <span>·</span>
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
          >
            Termos de Serviço
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
