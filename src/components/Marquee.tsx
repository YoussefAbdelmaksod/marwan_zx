import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, dirSign, reduced } from '../lib/motion'

/** Infinite ticker that speeds up and flips direction with scroll velocity. */
export default function Marquee({ items, reverse = false, variant = 'solid', tilt = 0 }: { items: string[]; reverse?: boolean; variant?: 'solid' | 'outline' | 'dark'; tilt?: number }) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el || reduced()) return
    const sign = (reverse ? 1 : -1) * dirSign()
    const half = el.scrollWidth / 2
    const tween = gsap.fromTo(el, { x: sign < 0 ? 0 : -half }, { x: sign < 0 ? -half : 0, duration: 28, ease: 'none', repeat: -1 })
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity() / 300
        const dir = self.direction
        gsap.to(tween, { timeScale: dir * (1 + Math.min(Math.abs(v), 4)), duration: 0.2, overwrite: true })
        gsap.to(tween, { timeScale: dir, duration: 1, delay: 0.25 })
      },
    })
    return () => {
      tween.kill()
      st.kill()
    }
  }, [reverse, items])

  const row = (k: string) => (
    <div className="mq-row" key={k} aria-hidden={k === 'b'}>
      {items.map((it, i) => (
        <span className="mq-item" key={i}>
          {it}
          <svg className="mq-bolt" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 2 4 14h7l-2 8 11-13h-7l1-7Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`mq mq--${variant}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="mq-track" ref={track}>
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
