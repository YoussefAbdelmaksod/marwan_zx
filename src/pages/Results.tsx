import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import Btn from '../components/Btn'
import Voices from '../components/Voices'
import Frame from '../components/Frame'
import Lightbox from '../components/Lightbox'
import Marquee from '../components/Marquee'
import { posters, transformations, type Tag } from '../data/transformations'
import { useScrollFx } from '../hooks/useScrollFx'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'
import { gsap, reduced, ScrollTrigger, scrollTo } from '../lib/motion'

type Filter = 'all' | Tag

export default function Results() {
  const { t, lang } = useI18n()
  const r = t.resultsPage
  useTitle(t.meta.results)
  const ref = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(null)
  useScrollFx(ref, [lang])

  const list = useMemo(() => (filter === 'all' ? transformations : transformations.filter((x) => x.tag === filter)), [filter])
  const filters: Filter[] = ['all', 'cut', 'build', 'stage']

  // Filter: every frame stays mounted (images stay loaded); hidden ones are display:none.
  const pick = (f: Filter) => {
    if (f === filter) return
    setFilter(f)
    const top = grid.current?.getBoundingClientRect().top ?? 0
    if (top < 0) scrollTo(grid.current!.getBoundingClientRect().top + scrollY - 170)
  }
  useLayoutEffect(() => {
    const cells = grid.current?.querySelectorAll('.wall-cell:not([hidden])')
    ScrollTrigger.refresh()
    if (!cells?.length || reduced()) return
    const tw = gsap.fromTo(cells, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', stagger: 0.03, clearProps: 'transform,opacity,visibility' })
    return () => void tw.kill()
  }, [filter])

  return (
    <div ref={ref}>
      <header className="phero wrap">
        <span className="kicker mono" data-reveal="fade">
          {r.kicker}
        </span>
        <h1 className="h-hero">
          <span data-split>{r.title}</span>
        </h1>
        <p className="phero-sub" data-reveal="up" data-delay="0.2">
          {r.sub}
        </p>
        <span className="phero-count" aria-hidden="true">
          {String(transformations.length).padStart(2, '0')}
        </span>
      </header>

      <div className="wall-filters wrap" role="tablist" aria-label="Filter">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => pick(f)}>
            {r.filters[f]}
            <sup className="mono">{f === 'all' ? transformations.length : transformations.filter((x) => x.tag === f).length}</sup>
          </button>
        ))}
      </div>

      <section className="wall wrap" ref={grid}>
        {transformations.map((item) => {
          const shown = filter === 'all' || item.tag === filter
          return (
            <div className={`wall-cell ${item.kind === 'pair' ? 'wall-cell--pair' : ''}`} key={item.id} hidden={!shown}>
              <Frame item={item} onOpen={() => setOpen(list.indexOf(item))} />
            </div>
          )
        })}
      </section>

      <div className="bands bands--flat" aria-hidden="true">
        <Marquee items={t.marquee} variant="dark" />
      </div>

      <Voices />

      <section className="posters wrap">
        <h2 className="h-xl" data-split>
          {r.postersTitle}
        </h2>
        <div className="posters-grid">
          {posters.map((p, i) => (
            <div className="poster" key={p} data-reveal="clip" data-delay={i * 0.12}>
              <img src={p} alt="Coach Marwan with Team ZX clients" loading="lazy" data-parallax="0.12" />
            </div>
          ))}
        </div>
        <div className="posters-cta">
          <Btn to="/apply" size="lg">
            {r.cta}
          </Btn>
        </div>
      </section>

      <Lightbox items={list} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  )
}
