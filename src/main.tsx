import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource-variable/sora'
import '@fontsource/space-mono'
import 'lenis/dist/lenis.css'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>)
