import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import YtbApp from './YtbApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <YtbApp />
  </StrictMode>,
)
