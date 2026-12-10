import { useLayoutEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18n'
import { gsap, lockScroll, reduced } from '../lib/motion'
import { markIntroDone } from '../lib/ready'

/** Full intro: counter, logo strike, split curtain. Plays once per browser session. */
export default function Preloader() {
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(() => sessionStorage.getItem('mzx-intro') === '1' || reduced())

  useLayoutEffect(() => {
    if (gone) {
      markIntroDone()
      return
    }
    const el = root.current!
    lockScroll(true)
    const counter = el.querySelector('.pl-count')!
    const n = { v: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('mzx-intro', '1')
          lockScroll(false)
          setGone(true)
        },
      })
      tl.from('.pl-mark-wrap', { clipPath: 'inset(100% 0 0 0)', duration: 1, ease: 'expo.inOut' })
        .to(n, { v: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: () => (counter.textContent = String(Math.round(n.v)).padStart(3, '0')) }, 0)
        .to('.pl-bar-fill', { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0)
        .from('.pl-line > span', { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'expo.out' }, 0.3)
        .from('.pl-tag', { opacity: 0, y: 10, duration: 0.6 }, 0.8)
        // glitch strike on the mark
        .to('.pl-mark', { x: 8, skewX: -12, filter: 'drop-shadow(-6px 0 0 #fff) drop-shadow(6px 0 0 #fa6400)', duration: 0.06, repeat: 5, yoyo: true }, 1.5)
        .to('.pl-mark', { x: 0, skewX: 0, filter: 'drop-shadow(0 0 40px rgba(250,100,0,.6))', duration: 0.2 })
        .to('.pl-flash', { opacity: 1, duration: 0.08 }, 2.15)
        .to('.pl-flash', { opacity: 0, duration: 0.4 })
        .add(markIntroDone, 2.35)
        .to('.pl-inner', { scale: 0.92, opacity: 0, duration: 0.5, ease: 'power3.in' }, 2.25)
        .to('.pl-top', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.45)
        .to('.pl-bottom', { yPercent: 100, duration: 1, ease: 'expo.inOut' }, 2.45)
        .to('.pl-slash', { scaleX: 1, duration: 0.5, ease: 'expo.out' }, 2.3)
        .to('.pl-slash', { opacity: 0, duration: 0.4 }, 2.8)
    }, el)
    return () => ctx.revert()
  }, [gone])

  if (gone) return null
  return (
    <div className="pl" ref={root} role="status" aria-label="Loading">
      <div className="pl-top" />
      <div className="pl-bottom" />
      <div className="pl-slash" />
      <div className="pl-flash" />
      <div className="pl-inner">
        <div className="pl-mark-wrap">
          <img className="pl-mark" src="/img/brand/mark.webp" alt="Marwan ZX" width={376} height={310} />
        </div>
        <div className="pl-text">
          <div className="pl-line"><span>{t.preloader.line1}</span></div>
          <div className="pl-line pl-line--o"><span>{t.preloader.line2}</span></div>
        </div>
        <div className="pl-foot">
          <span className="pl-tag mono">{t.preloader.tag}</span>
          <span className="pl-count mono">000</span>
        </div>
        <div className="pl-bar"><span className="pl-bar-fill" /></div>
      </div>
    </div>
  )
}
