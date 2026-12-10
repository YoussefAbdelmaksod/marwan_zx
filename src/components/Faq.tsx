import { useRef, useState } from 'react'
import { useI18n } from '../i18n/I18n'
import { gsap, ScrollTrigger } from '../lib/motion'

function Item({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const toggle = () => {
    const el = body.current!
    const next = !open
    setOpen(next)
    gsap.to(el, {
      height: next ? 'auto' : 0,
      duration: 0.6,
      ease: 'expo.inOut',
      onComplete: () => ScrollTrigger.refresh(),
    })
  }
  const id = `faq-${i}`
  return (
    <div className={`faq-item ${open ? 'is-open' : ''}`}>
      <button className="faq-q" onClick={toggle} aria-expanded={open} aria-controls={id}>
        <span className="faq-n mono">{String(i + 1).padStart(2, '0')}</span>
        <span className="faq-text">{q}</span>
        <span className="faq-x" aria-hidden="true" />
      </button>
      <div className="faq-a" id={id} ref={body} role="region">
        <p>{a}</p>
      </div>
    </div>
  )
}

export default function Faq({ limit }: { limit?: number }) {
  const { t } = useI18n()
  const items = limit ? t.faq.items.slice(0, limit) : t.faq.items
  return (
    <section className="faq wrap">
      <div className="sec-head">
        <span className="kicker mono" data-reveal="fade">
          {t.faq.kicker}
        </span>
        <h2 className="h-xl" data-split>
          {t.faq.title}
        </h2>
      </div>
      <div className="faq-list" data-stagger>
        {items.map((it, i) => (
          <Item key={it.q} q={it.q} a={it.a} i={i} />
        ))}
      </div>
    </section>
  )
}
