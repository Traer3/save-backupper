import './assets/main.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { IconVersionsProvider } from './IconVersionProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IconVersionsProvider>
      <App />
    </IconVersionsProvider>
  </StrictMode>
)
