import { useRef } from 'react'
import { CONTACT, waLink } from '../config'
import { useScrollFx } from '../hooks/useScrollFx'
import { useI18n } from '../i18n/I18n'
import { scrollTo } from '../lib/motion'
import { TLink } from './Transition'

export default function Footer() {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  useScrollFx(ref, [lang])

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-top wrap">
        <div className="footer-brand" data-reveal="up">
          <img src="/img/brand/mark.webp" alt="Marwan ZX" width={120} height={99} loading="lazy" />
          <p>{t.footer.tagline}</p>
        </div>
        <div className="footer-col" data-reveal="up" data-delay="0.1">
          <h3 className="mono">{t.footer.explore}</h3>
          <TLink to="/programs">{t.nav.programs}</TLink>
          <TLink to="/results">{t.nav.results}</TLink>
          <TLink to="/app">{t.nav.app}</TLink>
          <TLink to="/coach">{t.nav.coach}</TLink>
          <TLink to="/apply">{t.nav.apply}</TLink>
        </div>
        <div className="footer-col" data-reveal="up" data-delay="0.2">
          <h3 className="mono">{t.footer.connect}</h3>
          <a href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noopener noreferrer">
            {t.common.instagram} ↗
          </a>
          <a href={waLink('Hi Coach Marwan 👋')} target="_blank" rel="noopener noreferrer">
            {t.common.whatsapp} ↗
          </a>
          <a href={CONTACT.playStore} target="_blank" rel="noopener noreferrer">
            Google Play ↗
          </a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <button className="footer-top-btn" onClick={() => scrollTo(0)} aria-label={t.footer.top} data-reveal="scale">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M12 20V5M5 11l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span className="mono">{t.footer.top}</span>
        </button>
      </div>
      <div className="footer-giant" aria-hidden="true">
        <span data-text={t.footer.big}>{t.footer.big}</span>
      </div>
      <div className="footer-bottom wrap mono">
        <span>
          © {new Date().getFullYear()} Marwan ZX. {t.footer.rights}
        </span>
        <span>@{CONTACT.instagram}</span>
      </div>
    </footer>
  )
}
