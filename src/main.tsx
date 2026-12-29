import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app/App'
import { db } from './infrastructure/database/db'
import './app/styles/globals.css'

document.title = import.meta.env.VITE_APP_NAME || 'Roozchino'

db.open().catch((error) => {
  console.error('Failed to open Roozchino database:', error)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
