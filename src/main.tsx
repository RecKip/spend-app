import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/latin-400.css'
import '@fontsource/plus-jakarta-sans/latin-500.css'
import '@fontsource/plus-jakarta-sans/latin-600.css'
import '@fontsource/plus-jakarta-sans/latin-700.css'
import '@fontsource/plus-jakarta-sans/latin-800.css'
import './index.css'
import App from './App.tsx'
import { initTheme } from './theme'

initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Offline support + "Install app" on the hosted website (not needed inside the Android app).
const isNative = !!(window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
// After a new release the old page may ask for a file that no longer exists
// (e.g. the sign-in code). Reload once to pick up the new version.
window.addEventListener('vite:preloadError', (e) => {
  if (sessionStorage.getItem('reloaded-for-update')) return
  sessionStorage.setItem('reloaded-for-update', '1')
  e.preventDefault()
  location.reload()
})
window.addEventListener('load', () => setTimeout(() => sessionStorage.removeItem('reloaded-for-update'), 10000))

if ('serviceWorker' in navigator && import.meta.env.PROD && import.meta.env.MODE !== 'single' && !isNative && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => undefined)
  })
}
