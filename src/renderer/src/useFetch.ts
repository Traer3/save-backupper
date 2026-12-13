import { useCallback, useEffect, useState } from 'react'
interface FetchState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}
interface UseFetchResult<T> extends FetchState<T> {
  refetch: () => void
}
interface Settled<T> {
  key: string
  data: T | null
  error: Error | null
}

export function useFetch<T>(url: string | null): UseFetchResult<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null)
  const [tick, setTick] = useState(0)

  const requestKey = url ? `${tick}:${url}` : null

  useEffect(() => {
    if (!url || requestKey === null) return
    const controller = new AbortController()

    ;(async () => {
      try {
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = (await res.json()) as T
        setSettled({ key: requestKey, data, error: null })
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setSettled({ key: requestKey, data: null, error: err as Error })
      }
    })()

    return () => controller.abort()
  }, [url, requestKey])
  const refetch = useCallback(() => setTick((t) => t + 1), [])
  const isCurrent = settled !== null && settled.key === requestKey
  return {
    data: isCurrent ? settled.data : null,
    error: isCurrent ? settled.error : null,
    loading: requestKey !== null && !isCurrent,
    refetch
  }
}
