export function FormThumbnail() {
  return (
    <div className="flex aspect-4/3 w-full flex-col gap-2 bg-violet-50 p-3">
      <div className="h-2.5 w-3/5 rounded bg-indigo-500" />
      <div className="h-1.5 w-full rounded bg-indigo-200" />
      <div className="h-1.5 w-4/5 rounded bg-indigo-200" />
      <div className="mt-1 h-1.5 w-full rounded bg-indigo-100" />
      <div className="h-1.5 w-2/3 rounded bg-indigo-100" />
    </div>
  )
}
