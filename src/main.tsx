import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const isFbPage = window.location.pathname === '/fb'
const FB_CTA_URL = 'https://ship.samcart.com/products/substack-starter-sprint'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App withFbPixel={isFbPage} ctaUrl={isFbPage ? FB_CTA_URL : undefined} />
  </StrictMode>,
)
