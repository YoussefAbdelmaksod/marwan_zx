import { useLayoutEffect, useRef } from 'react'
import Btn from '../components/Btn'
import FinalCta from '../components/FinalCta'
import Marquee from '../components/Marquee'
import { coachSolo, coachWithClients } from '../data/transformations'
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
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.from('.co-first', { yPercent: 100, duration: 1.3 })
        .from('.co-last', { yPercent: 100, duration: 1.3 }, 0.1)
        .from('.co-photo', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, 0)
        .from('.co-photo img', { scale: 1.3, duration: 2 }, 0)
        .from('.co-frame', { x: -30 * s, y: 30, autoAlpha: 0, duration: 1.2 }, 0.6)
        .from('.co-badge', { scale: 0.6, autoAlpha: 0, duration: 0.9, ease: 'back.out(2)' }, 1)
        .from('.co-hero-text > *:not(.co-name)', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5)

      gsap.to('.co-photo img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.co-hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.co-hero-zx', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.co-hero', start: 'top top', end: 'bottom top', scrub: true } })

      // "With his clients": pinned horizontal run on desktop.
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const sec = el.querySelector<HTMLElement>('.co-corner')!
        const track = sec.querySelector<HTMLElement>('.co-corner-track')!
        const dist = () => Math.max(0, track.scrollWidth - innerWidth + 80)
        gsap.to(track, {
          x: () => -dist() * s,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        })
      })

      // Lineup: cards rise in sequence.
      gsap.from('.co-lineup figure', { y: 120, autoAlpha: 0, stagger: 0.1, duration: 1.2, scrollTrigger: { trigger: '.co-lineup', start: 'top 80%' } })
    }, el)
    return () => ctx.revert()
  }, [lang])

  return (
    <div ref={ref}>
      <header className="co-hero">
        <span className="co-hero-zx" aria-hidden="true">
          ZX
        </span>
        <div className="co-hero-inner wrap">
          <div className="co-hero-text">
            <span className="kicker mono">{c.kicker}</span>
            <h1 className="co-name" aria-label={`${c.first} ${c.last}`}>
              <span className="co-line">
                <span className="co-first">{c.first}</span>
              </span>
              <span className="co-line">
                <span className="co-last">{c.last}</span>
              </span>
            </h1>
            <p className="co-role mono">{c.role}</p>
            <p className="co-intro">{c.intro}</p>
            <div className="co-ctas">
              <Btn to="/apply" size="lg">
                {c.ctaApply}
              </Btn>
              <Btn to="/results" variant="ghost" size="lg">
                {c.ctaResults}
              </Btn>
            </div>
          </div>

          <div className="co-hero-visual">
            <div className="co-frame" aria-hidden="true" />
            <figure className="co-photo">
              <img src="/img/coach/portrait.webp" alt="Coach Marwan Abozaid" width={1200} height={1600} fetchPriority="high" />
            </figure>
            <div className="co-badge">
              <img src="/img/brand/mark.webp" alt="" width={40} height={40} />
              <span>
                <b>{c.badge}</b>
                <small className="mono">MARWAN ZX</small>
              </span>
            </div>
          </div>
        </div>

        <ul className="co-facts wrap" data-stagger>
          {c.facts.map((f) => (
            <li key={f.l}>
              <b>{f.n}</b>
              <span>{f.l}</span>
            </li>
          ))}
        </ul>
      </header>

      <section className="co-story wrap">
        <figure className="co-story-photo" data-reveal="clip">
          <img src="/img/coach/photo-arms.webp" alt="Coach Marwan Abozaid" loading="lazy" />
          <figcaption className="mono">MZX / {c.badge}</figcaption>
        </figure>
        <div className="co-story-body">
          <h2 className="h-xl" data-split>
            {c.storyTitle}
          </h2>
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

      <section className="co-corner">
        <div className="co-corner-head wrap">
          <span className="kicker mono">{c.cornerKicker}</span>
          <h2 className="h-xl" data-split>
            {c.cornerTitle}
          </h2>
          <p data-reveal="up">{c.cornerSub}</p>
        </div>
        <div className="co-corner-track">
          {coachWithClients.map((x, i) => (
            <figure className={`co-shot ${x.cap === 'team' ? 'co-shot--sq' : ''}`} key={x.img}>
              <img src={x.img} alt={`Coach Marwan Abozaid. ${c.caps[x.cap]}`} loading={i < 4 ? 'eager' : 'lazy'} />
              <figcaption className="mono">
                <span>{String(i + 1).padStart(2, '0')}</span> {c.caps[x.cap]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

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

      <section className="co-gal wrap">
        <div className="co-gal-head">
          <h2 className="h-xl" data-split>
            {c.galleryTitle}
          </h2>
          <p data-reveal="up">{c.gallerySub}</p>
        </div>
        <div className="co-lineup">
          {coachSolo.map((s) => (
            <figure key={s}>
              <img src={s} alt="Coach Marwan Abozaid" loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  )
}
