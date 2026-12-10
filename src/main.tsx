import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/big-shoulders-display/700'
import '@fontsource/big-shoulders-display/900'
import '@fontsource-variable/sora'
import '@fontsource/alexandria/400.css'
import '@fontsource/alexandria/600.css'
import '@fontsource/alexandria/800.css'
import '@fontsource/alexandria/900.css'
import '@fontsource/jetbrains-mono/500'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import App from './App'
import { I18nProvider } from './i18n/I18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <App />
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
)
