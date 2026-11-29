import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import 'leaflet/dist/leaflet.css'
import '@/lib/pwa'
import { initRuntimeAssetUrlPatch } from '@/lib/runtimeAssetUrlPatch'
import { initSiteAssetsR2 } from '@/lib/siteAssets'
import { initTheme, ThemeProvider } from '@/hooks/useTheme'

const isTauriWebview = () => {
  const { protocol, hostname } = window.location
  return protocol === 'tauri:' || hostname === 'tauri.localhost' || hostname.endsWith('.tauri.localhost')
}

initRuntimeAssetUrlPatch()
initSiteAssetsR2()
initTheme()

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
)

if ('serviceWorker' in navigator && !isTauriWebview()) {
  if (import.meta.env.DEV) {
    // In dev, unregister any stale service workers and clear caches
    // to prevent stale JS chunks from causing React null errors
    window.addEventListener('load', () => {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      });
      if (caches) {
        caches.keys().then((keys) => {
          keys.forEach((k) => caches.delete(k));
        });
      }
    });
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then((reg) => {
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                newWorker.postMessage({ type: 'SKIP_WAITING' });
              }
            });
          }
        });
      }).catch(() => {});
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    });
  }
}