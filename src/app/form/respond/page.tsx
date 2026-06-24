type Props = {
  searchParams: Promise<{ hash?: string }>
}

export default async function RespondFormPage({ searchParams }: Props) {
  const { hash } = await searchParams

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <p className="text-muted-foreground text-sm">{hash}</p>
    </main>
  )
}
