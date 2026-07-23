interface FormErrorProps {
  message?: string | null
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null

  return (
    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-600">
      {message}
    </p>
  )
}
