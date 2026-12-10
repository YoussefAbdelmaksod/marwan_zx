import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import ScrollRail from './components/ScrollRail'
import StickyCta from './components/StickyCta'
import { TransitionProvider } from './components/Transition'
import { useI18n } from './i18n/I18n'
import { ScrollTrigger, startLenis } from './lib/motion'
import Home from './pages/Home'

const Programs = lazy(() => import('./pages/Programs'))
const Results = lazy(() => import('./pages/Results'))
const AppPage = lazy(() => import('./pages/AppPage'))
const Coach = lazy(() => import('./pages/Coach'))
const Apply = lazy(() => import('./pages/Apply'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const { lang } = useI18n()
  const location = useLocation()

  useEffect(() => {
    startLenis()
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [lang])

  const bare = location.pathname.startsWith('/apply')

  return (
    <TransitionProvider>
      <Preloader />
      <Cursor />
      <ScrollRail />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main" className={bare ? 'is-bare' : ''}>
        <Suspense fallback={<div className="page-fallback" />}>
          {/* Keyed by language so every page re-splits its text for the new script. */}
          <Routes location={location} key={`${location.pathname}-${lang}`}>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/results" element={<Results />} />
            <Route path="/app" element={<AppPage />} />
            <Route path="/coach" element={<Coach />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!bare && <Footer />}
      <StickyCta />
    </TransitionProvider>
  )
}
