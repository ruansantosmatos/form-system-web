import { Skeleton } from '@/src/components/ui/skeleton'

function SectionCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-6 py-4">
        <Skeleton className="size-4 rounded" />
        <Skeleton className="h-4 w-52" />
      </div>
      <div className="px-6">
        <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-48" />
            <Skeleton className="h-3 w-64" />
          </div>
          <Skeleton className="h-9 w-24 shrink-0 rounded-md" />
        </div>
      </div>
    </div>
  )
}

export default function AccountLoading() {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden">
      <header className="bg-background flex h-14 w-full shrink-0 items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <div className="flex items-center gap-2.5 pl-2 sm:pl-0">
          <Skeleton className="size-4 rounded" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="size-8 shrink-0 rounded-full sm:size-9" />
      </header>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100/70 px-4 pt-8 pb-24">
        <div className="mx-auto max-w-2xl space-y-8">
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-56" />
          </div>
          <div className="space-y-4">
            <SectionCardSkeleton />
            <SectionCardSkeleton />
          </div>
        </div>
      </main>
    </div>
  )
}
