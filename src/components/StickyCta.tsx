import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { INTAKE } from '../config'
import { useI18n } from '../i18n/I18n'
import { TLink } from './Transition'

/** Mobile-first bottom bar that appears after the hero and hides on the application page. */
export default function StickyCta() {
  const { t, lang } = useI18n()
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const on = () => {
      const nearEnd = innerHeight + scrollY > document.documentElement.scrollHeight - 900
      setShow(scrollY > innerHeight * 0.9 && !nearEnd)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [pathname])

  if (pathname.startsWith('/apply')) return null
  return (
    <div className={`sticky ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <span className="sticky-dot" aria-hidden="true" />
      <span className="sticky-text">
        {t.common.sticky} · <b className="mono">{INTAKE.total - INTAKE.taken}</b>
      </span>
      <TLink to="/apply" className="sticky-btn" tabIndex={show ? 0 : -1}>
        {t.common.apply} {lang === 'ar' ? '←' : '→'}
      </TLink>
    </div>
  )
}
