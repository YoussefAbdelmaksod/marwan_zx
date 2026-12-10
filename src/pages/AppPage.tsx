import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import Btn from '../components/Btn'
import FinalCta from '../components/FinalCta'
import Phone from '../components/Phone'
import { CONTACT } from '../config'
import { useScrollFx } from '../hooks/useScrollFx'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'
import { dirSign, gsap, reduced, ScrollTrigger } from '../lib/motion'

const STORE = Array.from({ length: 8 }, (_, i) => `/img/app/ss0${i + 1}.webp`)
const TABLET = ['/img/app/ss13.webp', '/img/app/ss12.webp', '/img/app/ss14.webp', '/img/app/ss16.webp']

export default function AppPage() {
  const { t, lang } = useI18n()
  const a = t.appPage
  useTitle(t.meta.app)
  const ref = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const [heroScreen, setHeroScreen] = useState(0)
  const [step, setStep] = useState(0)
  useScrollFx(ref, [lang])

  // Hero phone cycles through the real app screens.
  useEffect(() => {
    if (reduced()) return
    const id = window.setInterval(() => setHeroScreen((i) => (i + 1) % a.features.length), 2600)
    return () => window.clearInterval(id)
  }, [a.features.length])

  useLayoutEffect(() => {
    const el = ref.current!
    const ctx = gsap.context(() => {
      if (reduced()) return
      gsap.from('.ahero-phone', { y: 200, rotate: 12, opacity: 0, duration: 1.6, ease: 'expo.out', delay: 0.2 })
      gsap.from('.ahero-phone--back', { y: 260, rotate: -20, opacity: 0, duration: 1.8, ease: 'expo.out', delay: 0.35 })
      gsap.from('.ahero-orbit span', { scale: 0, opacity: 0, duration: 1, stagger: 0.08, ease: 'back.out(2)', delay: 0.6 })
      // Pinned, drag-free horizontal gallery of the store screens.
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const track = el.querySelector<HTMLElement>('.agal-track')!
        const dist = () => track.scrollWidth - innerWidth + 60
        gsap.to(track, { x: () => -dist() * dirSign(), ease: 'none', scrollTrigger: { trigger: '.agal', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      })
      // Scroll story: the sticky phone follows the feature in view.
      gsap.utils.toArray<HTMLElement>('.inside-step').forEach((st, i) => {
        ScrollTrigger.create({ trigger: st, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && setStep(i) })
      })
      gsap.utils.toArray<HTMLElement>('.tablet').forEach((tb, i) => {
        gsap.fromTo(tb, { y: 100 + i * 40, rotate: i % 2 ? 4 : -4 }, { y: -40, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.tabs', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, el)
    const id = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => {
      clearTimeout(id)
      ctx.revert()
    }
  }, [lang])

  const onTilt = (e: PointerEvent) => {
    const b = tilt.current!.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5
    const y = (e.clientY - b.top) / b.height - 0.5
    gsap.to(tilt.current, { rotateY: x * 18, rotateX: -y * 14, duration: 0.8, ease: 'power3.out' })
  }
  const offTilt = () => gsap.to(tilt.current, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,0.5)' })

  return (
    <div ref={ref}>
      <header className="ahero wrap">
        <div className="ahero-copy">
          <span className="kicker mono" data-reveal="fade">
            {a.kicker}
          </span>
          <h1 className="h-hero">
            <span data-split>{a.title}</span>
            <span className="o" data-split data-delay="0.1">
              {a.title2}
            </span>
          </h1>
          <p className="phero-sub" data-reveal="up" data-delay="0.2">
            {a.sub}
          </p>
          <div className="ahero-ctas" data-reveal="up" data-delay="0.3">
            <Btn href={CONTACT.playStore} size="lg" icon="play">
              {a.download}
            </Btn>
            <Btn to="/apply" variant="ghost" size="lg">
              {t.nav.apply}
            </Btn>
          </div>
          <p className="ahero-note mono" data-reveal="fade" data-delay="0.4">
            ⓘ {a.note}
          </p>
        </div>
        <div className="ahero-visual" onPointerMove={onTilt} onPointerLeave={offTilt}>
          <div className="ahero-orbit" aria-hidden="true">
            {a.orbit.map((o) => (
              <span key={o}>{o}</span>
            ))}
          </div>
          <Phone className="ahero-phone--back" screens={['screen8']} eager />
          <div className="ahero-tilt" ref={tilt}>
            <Phone className="ahero-phone" screens={a.features.map((f) => f.img)} active={heroScreen} eager />
          </div>
          <div className="ahero-dots" aria-hidden="true">
            {a.features.map((f, i) => (
              <i key={f.img} className={i === heroScreen ? 'on' : ''} />
            ))}
          </div>
        </div>
      </header>

      <section className="inside wrap">
        <div className="inside-head">
          <span className="kicker mono">{a.insideKicker}</span>
          <h2 className="h-xl" data-split>
            {a.insideTitle}
          </h2>
        </div>
        <div className="inside-grid">
          <div className="inside-stage" aria-hidden="true">
            <Phone screens={a.features.map((f) => f.img)} active={step} />
            <span className="inside-count mono">
              {String(step + 1).padStart(2, '0')} / {String(a.features.length).padStart(2, '0')}
            </span>
          </div>
          <ol className="inside-steps">
            {a.features.map((f, i) => (
              <li key={f.t} className={`inside-step ${step === i ? 'is-on' : ''}`}>
                <span className="inside-n mono">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </div>
                <img className="inside-shot" src={`/img/app/${f.img}.webp`} alt={f.t} loading="lazy" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="week wrap">
        <div className="sec-head">
          <span className="kicker mono">{a.weekKicker}</span>
          <h2 className="h-xl" data-split>
            {a.weekTitle}
          </h2>
        </div>
        <div className="week-loop" data-stagger>
          {a.week.map((w, i) => (
            <article className="week-card" key={w.t}>
              <header>
                <span className="mono">{w.d}</span>
                <b>{String(i + 1).padStart(2, '0')}</b>
              </header>
              <h3>{w.t}</h3>
              <p>{w.x}</p>
              <div className="week-shot">
                <img src={`/img/app/${w.img}.webp`} alt="" loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="agal">
        <div className="agal-head wrap">
          <h2 className="h-xl" data-split>
            {a.galleryTitle}
          </h2>
          <span className="mono">{a.gallerySub} {lang === 'ar' ? '←' : '→'}</span>
        </div>
        <div className="agal-track">
          {STORE.map((s, i) => (
            <figure className="agal-item" key={s} style={{ ['--r' as string]: `${(i % 2 ? 1 : -1) * 2}deg` }}>
              <img src={s} alt={`Marwan ZX app — screen ${i + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="tabs wrap">
        <div className="sec-head sec-head--split">
          <h2 className="h-xl" data-split>
            {a.tabletTitle}
          </h2>
          <p className="pill mono" data-reveal="up">
            🌐 {a.bilingual}
          </p>
        </div>
        <div className="tabs-row">
          {TABLET.map((s) => (
            <figure className="tablet" key={s}>
              <img src={s} alt="Marwan ZX on tablet" loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  )
}
