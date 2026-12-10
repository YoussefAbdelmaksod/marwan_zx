import Voices from '../components/Voices'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Btn from '../components/Btn'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import Frame from '../components/Frame'
import Marquee from '../components/Marquee'
import Phone from '../components/Phone'
import { PricingCards, PricingControls, usePricingState } from '../components/Pricing'
import { TLink } from '../components/Transition'
import { transformations } from '../data/transformations'
import { useScrollFx } from '../hooks/useScrollFx'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'
import { dirSign, finePointer, gsap, reduced, ScrollTrigger, SplitText } from '../lib/motion'
import { introDone } from '../lib/ready'

function Hero() {
  const { t, lang } = useI18n()
  const h = t.hero
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current!
    const rtl = lang === 'ar'
    const ctx = gsap.context(() => {
      if (reduced()) return
      const lines = gsap.utils.toArray<HTMLElement>('.hero-line > span')
      const splits = lines.map((l) => SplitText.create(l, { type: rtl ? 'words' : 'chars' }))
      gsap.set('.hero-chip, .hero-sub, .hero-ctas, .hero-kicker, .hero-scroll', { autoAlpha: 0 })
      gsap.set(splits.flatMap((s) => (rtl ? s.words : s.chars)), { yPercent: 115 })
      gsap.set('.hero-photo', { autoAlpha: 0, yPercent: 14 })
      gsap.set('.hero-slab', { scaleY: 0 })
      gsap.set('.hero-name', { autoAlpha: 0, yPercent: 20 })
      gsap.set('.hero-plate', { autoAlpha: 0, x: 30 * dirSign() })

      introDone.then(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        splits.forEach((s, i) => tl.to(rtl ? s.words : s.chars, { yPercent: 0, duration: 1.2, stagger: rtl ? 0.08 : 0.035 }, i * 0.12))
        tl.to('.hero-slab', { scaleY: 1, duration: 1.2, ease: 'expo.inOut' }, 0)
          .to('.hero-name', { autoAlpha: 1, yPercent: 0, duration: 1.4 }, 0.3)
          .to('.hero-photo', { autoAlpha: 1, yPercent: 0, duration: 1.6 }, 0.35)
          .to('.hero-plate', { autoAlpha: 1, x: 0, duration: 1 }, 1.1)
          .to('.hero-kicker', { autoAlpha: 1, duration: 0.8 }, 0.5)
          .fromTo('.hero-chip', { autoAlpha: 0, y: 30, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: 'back.out(1.8)' }, 0.9)
          .fromTo('.hero-sub, .hero-ctas', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.8)
          .to('.hero-scroll', { autoAlpha: 1, duration: 0.6 }, 1.3)
      })

      // Scroll: headline lines drift apart, photo sinks.
      const s = dirSign()
      gsap.to('.hero-line--1', { xPercent: -12 * s, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-line--2', { xPercent: 18 * s, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-line--3', { xPercent: -8 * s, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-photo img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-slab', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-name', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-ring', { rotate: 360, duration: 24, ease: 'none', repeat: -1 })
    }, el)

    // Pointer depth for the HUD chips.
    const move = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5
      const y = e.clientY / innerHeight - 0.5
      el.querySelectorAll<HTMLElement>('[data-depth]').forEach((n) => {
        const d = Number(n.dataset.depth)
        gsap.to(n, { x: x * d, y: y * d, duration: 1, ease: 'power3.out' })
      })
    }
    if (finePointer()) window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      ctx.revert()
    }
  }, [lang])

  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <span className="hero-zx">ZX</span>
      </div>

      <div className="hero-inner wrap">
        <p className="hero-kicker mono">
          <i /> {h.kicker}
        </p>
        <h1 className="hero-title">
          <span className="hero-line hero-line--1">
            <span>{h.l1}</span>
          </span>
          <span className="hero-line hero-line--2 outline">
            <span>{h.l2}</span>
          </span>
          <span className="hero-line hero-line--3 o">
            <span>{h.l3}</span>
          </span>
        </h1>

        <div className="hero-visual">
          <div className="hero-slab" aria-hidden="true" />
          <span className="hero-name" aria-hidden="true">
            MARWAN
          </span>
          <div className="hero-photo" data-depth="-10">
            <img src="/img/coach/hero-cut.webp" alt="Coach Marwan Abozaid" width={1028} height={1600} fetchPriority="high" />
          </div>
          <div className="hero-plate">
            <b>{h.plateName}</b>
            <small className="mono">{h.plateRole}</small>
          </div>
          <svg className="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
            </defs>
            <text>
              <textPath href="#ring">{h.ring.repeat(2)}</textPath>
            </text>
          </svg>
          <div className="hero-chip hero-chip--a" data-depth="40">
            <span className="chip-ic">✓</span>
            <div>
              <b className="mono">{h.hud1}</b>
              <small className="mono">{h.hud2}</small>
            </div>
          </div>
          <div className="hero-chip hero-chip--b" data-depth="-30">
            <span className="chip-ring" />
            <div>
              <b className="mono">437 / 2,000</b>
              <small className="mono">kcal</small>
            </div>
          </div>
          <div className="hero-chip hero-chip--c" data-depth="24">
            <span className="chip-live" />
            <b className="mono">{h.hud3}</b>
          </div>
        </div>

        <div className="hero-bottom">
          <p className="hero-sub">{h.sub}</p>
          <div className="hero-ctas">
            <Btn to="/apply" size="lg">
              {h.cta}
            </Btn>
            <Btn to="/results" variant="ghost" size="lg">
              {h.cta2}
            </Btn>
          </div>
        </div>
        <div className="hero-scroll mono" aria-hidden="true">
          <span>{h.scroll}</span>
          <i />
        </div>
      </div>
    </section>
  )
}

function Proof() {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const pairs = transformations.filter((x) => x.kind === 'pair')

  useLayoutEffect(() => {
    const el = ref.current!
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const track = el.querySelector<HTMLElement>('.proof-track')!
      const dist = () => track.scrollWidth - innerWidth + 80
      gsap.to(track, {
        x: () => -dist() * dirSign(),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.to('.proof-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, scrub: true } })
    })
    return () => mm.revert()
  }, [lang])

  return (
    <section className="proof" ref={ref}>
      <div className="proof-head wrap">
        <div>
          <span className="kicker mono">{t.proof.kicker}</span>
          <h2 className="h-xl" data-split>
            {t.proof.title}
          </h2>
        </div>
        <div className="proof-side">
          <p data-reveal="up">{t.proof.sub}</p>
          <TLink to="/results" className="link-arrow mono">
            {t.proof.all} {lang === 'ar' ? '←' : '→'}
          </TLink>
        </div>
      </div>
      <div className="proof-track">
        {pairs.map((p) => (
          <div className="proof-cell" key={p.id}>
            <Frame item={p} eager />
          </div>
        ))}
        <TLink to="/results" className="proof-more" data-cursor="→">
          <span className="mono">+{transformations.length - pairs.length}</span>
          <b>{t.proof.all}</b>
        </TLink>
      </div>
      <div className="proof-progress wrap" aria-hidden="true">
        <i />
      </div>
    </section>
  )
}

function System() {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const screens = ['screen3', 'screen4', 'screen2', 'screen8']

  useLayoutEffect(() => {
    const el = ref.current!
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pillar').forEach((p, i) => {
        ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) })
      })
      if (!reduced())
        gsap.fromTo('.sys-phone', { rotate: -6, y: 60 }, { rotate: 4, y: -60, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [lang])

  return (
    <section className="sys" ref={ref}>
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker mono">{t.system.kicker}</span>
          <h2 className="h-xl" data-split>
            {t.system.title}
          </h2>
        </div>
        <div className="sys-grid">
          <div className="sys-list">
            {t.system.pillars.map((p, i) => (
              <article className={`pillar ${active === i ? 'is-on' : ''}`} key={p.k}>
                <span className="pillar-k">{p.k}</span>
                <div className="pillar-body">
                  <span className="mono pillar-n">0{i + 1} / 04</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
                <Phone className="pillar-phone" screens={[screens[i]]} active={0} />
              </article>
            ))}
          </div>
          <div className="sys-stage">
            <div className="sys-sticky">
              <span className="sys-word" key={active} aria-hidden="true">
                {t.system.pillars[active].k}
              </span>
              <div className="sys-dots" aria-hidden="true">
                {screens.map((s, i) => (
                  <i key={s} className={i === active ? 'on' : ''} />
                ))}
              </div>
              <Phone className="sys-phone" screens={screens} active={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    const ctx = gsap.context(() => {
      gsap.fromTo('.proc-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.proc-list', start: 'top 70%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.proc-step').forEach((s) => {
        ScrollTrigger.create({ trigger: s, start: 'top 65%', onEnter: () => s.classList.add('is-on'), onLeaveBack: () => s.classList.remove('is-on') })
      })
    }, el)
    return () => ctx.revert()
  }, [lang])
  return (
    <section className="proc wrap" ref={ref}>
      <div className="sec-head">
        <span className="kicker mono">{t.process.kicker}</span>
        <h2 className="h-xl" data-split>
          {t.process.title}
        </h2>
      </div>
      <ol className="proc-list">
        <span className="proc-line" aria-hidden="true">
          <i />
        </span>
        {t.process.steps.map((s, i) => (
          <li className="proc-step" key={s.t}>
            <span className="proc-n">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Home() {
  const { t, lang } = useI18n()
  useTitle(t.meta.home)
  const ref = useRef<HTMLDivElement>(null)
  const pricing = usePricingState()
  useScrollFx(ref, [lang])

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div ref={ref}>
      <Hero />

      <div className="bands" aria-hidden="true">
        <Marquee items={t.marquee} tilt={-3} />
        <Marquee items={t.marquee} reverse variant="outline" tilt={2} />
      </div>

      <section className="problem wrap">
        <span className="kicker mono" data-reveal="fade">
          {t.problem.kicker}
        </span>
        <p className="problem-text" data-scrub-words>
          {t.problem.text}
        </p>
      </section>

      <Proof />
      <Voices compact />
      <System />

      <section className="stats wrap" data-stagger>
        {t.stats.map((s) => (
          <div className="stat" key={s.l}>
            <span className="stat-n">
              <span data-count={s.n}>{s.n}</span>
              <em>{s.s}</em>
            </span>
            <span className="stat-l mono">{s.l}</span>
          </div>
        ))}
      </section>

      <Process />

      <section className="pkg wrap">
        <div className="sec-head sec-head--split">
          <div>
            <span className="kicker mono">{t.packages.kicker}</span>
            <h2 className="h-xl" data-split>
              {t.packages.title}
            </h2>
          </div>
          <p data-reveal="up">{t.packages.sub}</p>
        </div>
        <PricingControls {...pricing} />
        <PricingCards term={pricing.term} cur={pricing.cur} />
        <div className="pkg-more">
          <TLink to="/programs" className="link-arrow mono">
            {t.packages.compare} {lang === 'ar' ? '←' : '→'}
          </TLink>
        </div>
      </section>

      <section className="stage">
        <div className="wrap stage-grid">
          <div className="stage-imgs">
            <div className="stage-img stage-img--a" data-reveal="clip">
              <img src="/img/t/s21.webp" alt="Athlete 182 on stage day" loading="lazy" data-parallax="0.15" />
            </div>
            <div className="stage-img stage-img--b" data-reveal="clip" data-delay="0.15">
              <img src="/img/t/s22.webp" alt="Athlete 182 with medal" loading="lazy" />
            </div>
            <span className="stage-num" aria-hidden="true">
              182
            </span>
          </div>
          <div className="stage-copy">
            <span className="kicker mono">{t.stage.kicker}</span>
            <h2 className="h-xl" data-split>
              {t.stage.title}
            </h2>
            <p data-reveal="up">{t.stage.body}</p>
            <span className="pill mono" data-reveal="up">
              🏅 {t.stage.tag}
            </span>
          </div>
        </div>
      </section>

      <section className="cteaser">
        <div className="wrap cteaser-grid">
          <div className="cteaser-img" data-reveal="clip">
            <img src="/img/coach/solo-11.webp" alt="Coach Marwan Abozaid" loading="lazy" data-parallax="0.2" />
          </div>
          <div className="cteaser-copy">
            <span className="kicker mono">{t.coachTeaser.kicker}</span>
            <h2 className="h-xl" data-split>
              {t.coachTeaser.title}
            </h2>
            <p className="cteaser-quote" data-scrub-words>
              {t.coachTeaser.quote}
            </p>
            <p data-reveal="up">{t.coachTeaser.body}</p>
            <Btn to="/coach" variant="line">
              {t.coachTeaser.cta}
            </Btn>
          </div>
        </div>
      </section>

      <Faq limit={5} />
      <FinalCta />
    </div>
  )
}
