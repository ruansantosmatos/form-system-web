import { useRef, useState } from 'react'

type SaveStatus = 'idle' | 'saving' | 'saved'

interface UseAutoSaveOptions {
  delay?: number
  onError?: (message: string) => void
}

export function useAutoSave<T>({ onError, delay = 1000 }: UseAutoSaveOptions = {}) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function scheduleUpdate(saveFn: (values: T) => Promise<unknown>, values: T) {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setSaveStatus('saving')
      try {
        await saveFn(values)
        setSaveStatus('saved')
      } catch (error) {
        setSaveStatus('idle')
        onError?.((error as Error).message)
      }
    }, delay)
  }

  return { saveStatus, scheduleUpdate }
}
