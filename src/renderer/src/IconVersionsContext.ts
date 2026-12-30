import { createContext, useContext } from 'react'

export type IconVersionsContextValue = {
  versions: Record<string, number>
  bumpVersion: (key: string) => void
}

export const IconVersionsContext = createContext<IconVersionsContextValue | null>(null)

export function useIconVersions(): IconVersionsContextValue {
  const ctx = useContext(IconVersionsContext)
  if (!ctx) {
    throw new Error(`useIconVersion must be used inside Provider`)
  }
  return ctx
}
