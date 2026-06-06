'use client'
import { Form } from '@/src/api/form'
import { useUser } from '@/src/hooks'
import { useState, useEffect } from 'react'
import type { FormSummary } from '@/src/types'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { AccountPopover } from '@/src/features/home/AccountPopover'
import { NewFormSection } from '@/src/features/home/NewFormSection'
import { LinearProgress } from '@/src/components/ui/linear-progress'
import { Blocks, Search, LayoutGrid, X, TriangleAlert } from 'lucide-react'
import { RecentFormsSection } from '@/src/features/home/RecentFormsSection'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'

export default function Home() {
  const { user } = useUser()
  const [isLoading, setIsLoading] = useState(true)
  const [forms, setForms] = useState<FormSummary[]>([])
  const [exception, setException] = useState<string | null>(null)

  useEffect(() => {
    getForms()
  }, [])

  async function getForms() {
    try {
      setIsLoading(true)
      const response = await Form.getAllForms()

      setForms(response.data)
      setTimeout(() => setIsLoading(false), 1000)
    } catch (err) {
      const exception = (err as Error).message
      setException(exception)
      setIsLoading(false)
    }
  }

  return (
    <>
      <header className="bg-background flex h-14 w-full items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <div className="flex shrink-0 items-center gap-1 pl-2 sm:gap-2 sm:pl-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Blocks className="size-5 shrink-0 text-indigo-500 sm:size-6" />
            <span className="hidden text-sm font-semibold tracking-tight sm:inline sm:text-base">Formulários</span>
          </div>
        </div>
        <div className="mx-3 flex max-w-xs flex-1 sm:mx-6 sm:max-w-lg lg:mx-8">
          <div className="relative w-full">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              className="h-9 rounded-full border-0 bg-[#f0f4f9] pl-9 focus-visible:ring-1 sm:h-10"
              placeholder="Pesquisa"
            />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Button variant="ghost" size="icon" className="text-muted-foreground hidden cursor-pointer sm:flex">
            <LayoutGrid className="size-5" />
          </Button>
          <AccountPopover user={user} />
        </div>
      </header>
      {isLoading && <LinearProgress />}
      {exception && (
        <Alert variant="destructive" className="rounded-none py-3.5">
          <TriangleAlert className="size-5" />
          <AlertTitle>Oops! Tivemos um problema</AlertTitle>
          <AlertDescription>
            {exception}
            <button
              type="button"
              onClick={() => setException(null)}
              aria-label="Fechar alerta"
              className="absolute top-5 right-3 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="size-5" />
            </button>
          </AlertDescription>
        </Alert>
      )}
      <main className="flex-1 overflow-y-auto">
        <NewFormSection 
          onError={setException} 
          onSuccess={getForms} 
        />
        <RecentFormsSection 
          forms={forms} 
          isLoading={isLoading} 
          onError={setException} 
          onSuccess={getForms} 
        />
      </main>
    </>
  )
}
