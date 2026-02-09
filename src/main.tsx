import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import ComplexTimer from './ComplexTimer'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ComplexTimer/>
  </StrictMode>,
)
