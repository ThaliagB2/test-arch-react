import { createRoot } from 'react-dom/client'

import { App } from './app'
import '@/infra/i18n'

const root = document.getElementById('root')!
createRoot(root).render(<App />)
