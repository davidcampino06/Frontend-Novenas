import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { warmUpServer } from './api/client'
import UpdateBanner from './components/UpdateBanner'
import WakeBanner from './components/WakeBanner'
import { AuthProvider } from './context/AuthContext'
import '@fontsource/anton/400.css'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/fraunces'
import './styles/theme.css'
import { registerServiceWorker } from './utils/pwa'

registerServiceWorker()
warmUpServer()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <WakeBanner />
        <UpdateBanner />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
