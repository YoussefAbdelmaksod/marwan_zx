import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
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
  const [hover, setHover] = useState(0)
  useScrollFx(ref, [lang])

  useLayoutEffect(() => {
    const el = ref.current!
    const ctx = gsap.context(() => {
      if (reduced()) return
      gsap.from('.ahero-phone', { y: 200, rotate: 12, opacity: 0, duration: 1.6, ease: 'expo.out', delay: 0.2 })
      gsap.from('.ahero-orbit span', { scale: 0, opacity: 0, duration: 1, stagger: 0.08, ease: 'back.out(2)', delay: 0.6 })
      // Pinned, drag-free horizontal gallery of the store screens.
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const track = el.querySelector<HTMLElement>('.agal-track')!
        const dist = () => track.scrollWidth - innerWidth + 60
        gsap.to(track, { x: () => -dist() * dirSign(), ease: 'none', scrollTrigger: { trigger: '.agal', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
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
            <span>EN</span>
            <span>عربي</span>
            <span>kcal</span>
            <span>PR</span>
          </div>
          <div className="ahero-tilt" ref={tilt}>
            <Phone className="ahero-phone" screens={a.features.map((f) => f.img)} active={hover} />
          </div>
        </div>
      </header>

      <section className="feats wrap">
        <div className="feats-grid">
          {a.features.map((f, i) => (
            <button
              key={f.t}
              className={`feat ${hover === i ? 'is-on' : ''}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setHover(i)}
              data-reveal="up"
              data-delay={(i % 4) * 0.06}
            >
              <span className="feat-n mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
              <span className="feat-thumb" aria-hidden="true">
                <img src={`/img/app/${f.img}.webp`} alt="" loading="lazy" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="agal">
        <div className="agal-head wrap">
          <h2 className="h-xl" data-split>
            {a.galleryTitle}
          </h2>
          <span className="mono">{a.gallerySub} →</span>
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
