import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster 
      position="top-right" 
      toastOptions={{
        duration: 4000,
        style: {
          background: '#ffffff',
          color: '#111225',
          border: '1px solid #e2e2eb',
          borderRadius: '12px',
          fontSize: '14px',
          fontFamily: 'Inter, sans-serif'
        }
      }}
    />
    <App />
  </StrictMode>,
)
