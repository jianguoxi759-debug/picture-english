import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const worker = new URL('sw.js', document.baseURI)
    const scope = new URL('./', document.baseURI)
    navigator.serviceWorker.register(worker.href, { scope: scope.href }).catch(() => undefined)
  })
}
