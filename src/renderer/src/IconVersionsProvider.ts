import { createContext, useContext, useState } from 'react'


type IconVersionsContextValue = {
  versions: Record<string, number>
  bumpVersion: (key: string) => void
}

const IconVersionsContext = createContext<IconVersionsContextValue | null>(null)
