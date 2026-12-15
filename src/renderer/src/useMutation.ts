import { useCallback, useEffect, useRef, useState } from 'react'

type Method = 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface MutationState<TData> {
  data: TData | null
  loading: boolean
  error: Error | null
}

interface UseMutationResult<TData, TBody> extends MutationState<TData> {
  mutate: (body?: TBody) => Promise<TData | null>
  reset: () => void
}

export function useMutation<TData = unknown, TBody = unknown>(
  url: string,
  method: Method = 'POST'
): UseMutationResult<TData, TBody> {
  const [state, setState] = useState<MutationState<TData>>({
    data: null,
    error: null,
    loading: false
  })
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  const mutate = useCallback(
    async (body?: TBody): Promise<TData | null> => {
      controllerRef.current?.abort()
      const controller = new AbortController()
      controllerRef.current = controller

      setState({ data: null, error: null, loading: true })
      try {
        const res = await fetch(url, {
          method,
          headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
          body: body !== undefined ? JSON.stringify(body) : undefined,
          signal: controller.signal
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        const text = await res.text()
        const data = (text ? JSON.parse(text) : null) as TData | null

        setState({ data, error: null, loading: false })
        return data
      } catch (err) {
        if ((err as Error).name === 'AbortError') return null
        setState({ data: null, error: err as Error, loading: false })
        return null
      }
    },
    [url, method]
  )

  const reset = useCallback(() => setState({ data: null, error: null, loading: false }), [])
  return { ...state, mutate, reset }
}
