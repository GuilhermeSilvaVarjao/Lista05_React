import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Ola from './componentes/Alo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Ola/>
  </StrictMode>,
)
