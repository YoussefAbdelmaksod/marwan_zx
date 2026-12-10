import { useLayoutEffect, useRef } from 'react'
import FinalCta from '../components/FinalCta'
import Marquee from '../components/Marquee'
import { coachShots } from '../data/transformations'
import { useScrollFx } from '../hooks/useScrollFx'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'
import { dirSign, gsap, reduced } from '../lib/motion'

export default function Coach() {
  const { t, lang } = useI18n()
  const c = t.coachPage
  useTitle(t.meta.coach)
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref, [lang])

  useLayoutEffect(() => {
    const el = ref.current!
    const ctx = gsap.context(() => {
      if (reduced()) return
      const s = dirSign()
      gsap.from('.chero-first', { xPercent: -30 * s, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.1 })
      gsap.from('.chero-last', { xPercent: 30 * s, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.2 })
      gsap.from('.chero-photo', { clipPath: 'inset(50% 50% 50% 50%)', duration: 1.6, ease: 'expo.inOut', delay: 0.15 })
      gsap.to('.chero-first', { xPercent: -15 * s, ease: 'none', scrollTrigger: { trigger: '.chero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.chero-last', { xPercent: 15 * s, ease: 'none', scrollTrigger: { trigger: '.chero', start: 'top top', end: 'bottom top', scrub: true } })
      // Gallery: cards fan in from a stack.
      gsap.utils.toArray<HTMLElement>('.cgal-item').forEach((it, i) => {
        gsap.fromTo(it, { y: 160, rotate: (i - 2) * 6 }, { y: 0, rotate: (i - 2) * 2, ease: 'none', scrollTrigger: { trigger: '.cgal', start: 'top bottom', end: 'center center', scrub: true } })
      })
    }, el)
    return () => ctx.revert()
  }, [lang])

  return (
    <div ref={ref}>
      <header className="chero">
        <span className="kicker mono wrap" data-reveal="fade">
          {c.kicker}
        </span>
        <h1 className="chero-name" aria-label={`${c.first} ${c.last}`}>
          <span className="chero-first">{c.first}</span>
          <span className="chero-last outline">{c.last}</span>
        </h1>
        <div className="chero-photo">
          <img src="/img/coach/hero.webp" alt="Coach Marwan Abozaid" />
        </div>
        <p className="chero-intro wrap" data-reveal="up" data-delay="0.4">
          {c.intro}
        </p>
      </header>

      <section className="story wrap">
        <h2 className="h-xl" data-split>
          {c.storyTitle}
        </h2>
        <div className="story-body">
          {c.story.map((p, i) => (
            <p key={i} data-scrub-words className={i === 0 ? 'story-lead' : ''}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <div className="bands bands--flat" aria-hidden="true">
        <Marquee items={c.principles.map((p) => p.t)} variant="solid" />
      </div>

      <section className="rules wrap">
        <h2 className="h-xl" data-split>
          {c.principlesTitle}
        </h2>
        <div className="rules-grid" data-stagger>
          {c.principles.map((p, i) => (
            <article className="rule" key={p.t}>
              <span className="rule-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cgal wrap">
        <h2 className="h-xl" data-split>
          {c.galleryTitle}
        </h2>
        <div className="cgal-row">
          {coachShots.map((s) => (
            <figure className="cgal-item" key={s}>
              <img src={s} alt="Coach Marwan Abozaid physique" loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  )
}
