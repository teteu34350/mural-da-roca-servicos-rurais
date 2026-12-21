import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource-variable/plus-jakarta-sans'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

// Funcionamento sem internet (PWA): só na versão publicada, não durante o desenvolvimento
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => {
        // Pede para guardar já os arquivos carregados nesta primeira visita
        const urls = performance
          .getEntriesByType('resource')
          .map((r) => r.name)
          .filter((u) => u.startsWith(location.origin))
        reg.active?.postMessage({ tipo: 'guardar', urls: [location.href.split('#')[0], ...urls] })
      })
      .catch(() => { /* sem PWA, o site continua funcionando normalmente */ })
  })
}
