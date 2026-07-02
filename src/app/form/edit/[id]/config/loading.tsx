import { Skeleton } from '@/src/components/ui/skeleton'

function SectionCardSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-6 py-4">
        <Skeleton className="size-4 rounded" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="divide-y divide-gray-100 px-6">{children}</div>
    </div>
  )
}

function ToggleRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-3 w-56" />
      </div>
      <Skeleton className="h-5 w-9 shrink-0 rounded-full" />
    </div>
  )
}

function DateRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-52" />
      </div>
      <Skeleton className="h-9 w-36 shrink-0 rounded-md" />
    </div>
  )
}

export default function ConfigLoading() {
  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      <div className="mx-auto max-w-2xl space-y-4">
        <SectionCardSkeleton>
          <ToggleRowSkeleton />
          <ToggleRowSkeleton />
          <ToggleRowSkeleton />
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <ToggleRowSkeleton />
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <DateRowSkeleton />
          <DateRowSkeleton />
        </SectionCardSkeleton>
        <div className="flex justify-end">
          <Skeleton className="h-9 w-36 rounded-md" />
        </div>
      </div>
    </div>
  )
}
