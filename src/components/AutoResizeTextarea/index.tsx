'use client'

interface AutoResizeTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function AutoResizeTextarea({ className, ...props }: AutoResizeTextareaProps) {
  function handleInput(e: React.SyntheticEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }

  return (
    <textarea
      rows={1}
      onInput={handleInput}
      className={`block w-full resize-none overflow-hidden ${className}`}
      {...props}
    />
  )
}
