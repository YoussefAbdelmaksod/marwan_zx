import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { gsap, lockScroll, reduced } from '../lib/motion'
import Btn from './Btn'
import { TLink, useTransition } from './Transition'

const LINKS = [
  { to: '/', key: 'home', img: '/img/coach/portrait.webp' },
  { to: '/programs', key: 'programs', img: '/img/t/poster11.webp' },
  { to: '/results', key: 'results', img: '/img/t/p3-after.webp' },
  { to: '/app', key: 'app', img: '/img/app/screen6.webp' },
  { to: '/coach', key: 'coach', img: '/img/coach/solo-12.webp' },
] as const

export default function Nav() {
  const { t, toggle, lang } = useI18n()
  const { run } = useTransition()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [preview, setPreview] = useState<string>(LINKS[0].img)
  const menu = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = scrollY
    const on = () => {
      const y = scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 300)
      last = y
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const el = menu.current!
    tl.current = gsap
      .timeline({ paused: true })
      .set(el, { visibility: 'visible' })
      .fromTo(el, { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: reduced() ? 0.01 : 0.8, ease: 'expo.inOut' })
      .fromTo(el.querySelectorAll('.menu-link-inner'), { yPercent: 120, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=0.35')
      .fromTo(el.querySelectorAll('.menu-fade'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }, '-=0.6')
    return () => {
      tl.current?.revert()
    }
  }, [lang])

  useEffect(() => {
    if (open) {
      tl.current?.timeScale(1).play()
      lockScroll(true)
    } else {
      tl.current?.timeScale(1.6).reverse()
      lockScroll(false)
    }
  }, [open])

  // Any navigation (including buttons inside the menu) closes it.
  useEffect(() => setOpen(false), [pathname, lang])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const switchLang = () => run(toggle)

  return (
    <>
      <a href="#main" className="skip">
        {t.nav.skip}
      </a>
      <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <TLink to="/" className="nav-logo" aria-label="Marwan ZX" onClick={() => setOpen(false)}>
          <img src="/img/brand/mark.webp" alt="" width={46} height={38} />
          <span className="nav-word">
            MARWAN<b>ZX</b>
          </span>
        </TLink>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.slice(1).map((l) => (
            <TLink key={l.to} to={l.to} className={`nav-link ${pathname === l.to ? 'is-current' : ''}`} aria-current={pathname === l.to ? 'page' : undefined}>
              <span data-text={t.nav[l.key]}>{t.nav[l.key]}</span>
            </TLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="nav-lang" onClick={switchLang} aria-label={t.nav.langLabel}>
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
            <i />
            <span className={lang === 'ar' ? 'on' : ''}>ع</span>
          </button>
          <Btn to="/apply" size="md" className="nav-cta">
            {t.nav.apply}
          </Btn>
          <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu" aria-label={open ? t.nav.close : t.nav.menu}>
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="menu" id="menu" ref={menu} aria-hidden={!open}>
        <div className="menu-grid">
          <ol className="menu-list">
            {LINKS.map((l, i) => (
              <li key={l.to}>
                <TLink to={l.to} className={`menu-link ${pathname === l.to ? 'is-current' : ''}`} onClick={() => setOpen(false)} onMouseEnter={() => setPreview(l.img)} tabIndex={open ? 0 : -1}>
                  <span className="menu-num mono">0{i + 1}</span>
                  <span className="menu-link-mask">
                    <span className="menu-link-inner">{t.nav[l.key]}</span>
                  </span>
                </TLink>
              </li>
            ))}
          </ol>
          <div className="menu-side">
            <div className="menu-preview menu-fade">
              <img key={preview} src={preview} alt="" />
            </div>
            <div className="menu-fade">
              <Btn to="/apply" size="lg" className="menu-cta">
                {t.nav.apply}
              </Btn>
            </div>
            <p className="menu-fade mono menu-meta">Marwan ZX · {t.footer.tagline}</p>
          </div>
        </div>
      </div>
    </>
  )
}
