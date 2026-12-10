import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger, SplitText, reduced } from '../lib/motion'

/**
 * Declarative scroll animations. Inside `ref`, mark elements with:
 *  data-split            → masked line/word(/char) reveal (chars only for Latin; Arabic letters must stay joined)
 *  data-reveal="up|fade|scale|clip|left"  (+ data-delay)
 *  data-stagger          → children reveal in sequence
 *  data-parallax="0.2"   → scrubbed vertical drift
 *  data-scrub-words      → words light up as you scroll (reading effect)
 *  data-count="24"       → counts up when visible
 */
export function useScrollFx(ref: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const rtl = document.documentElement.dir === 'rtl'
    const still = reduced()

    const ctx = gsap.context(() => {
      if (still) {
        root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => (el.textContent = el.dataset.count!))
        return
      }

      root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
        const split = SplitText.create(el, {
          type: rtl ? 'lines,words' : 'lines,words,chars',
          mask: 'lines',
          linesClass: 'split-line',
        })
        const targets = rtl ? split.words : split.chars
        gsap.from(targets, {
          yPercent: 110,
          rotate: rtl ? 0 : 6,
          duration: 1.05,
          ease: 'expo.out',
          stagger: rtl ? 0.06 : 0.018,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        const kind = el.dataset.reveal
        const delay = Number(el.dataset.delay || 0)
        const st = { trigger: el, start: 'top 90%', once: true }
        if (kind === 'clip') {
          gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', delay, scrollTrigger: st })
        } else if (kind === 'scale') {
          gsap.from(el, { scale: 0.86, opacity: 0, duration: 1.1, ease: 'expo.out', delay, scrollTrigger: st })
        } else if (kind === 'fade') {
          gsap.from(el, { opacity: 0, duration: 1.2, ease: 'power2.out', delay, scrollTrigger: st })
        } else if (kind === 'left') {
          gsap.from(el, { x: rtl ? 60 : -60, opacity: 0, duration: 1, ease: 'expo.out', delay, scrollTrigger: st })
        } else {
          gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', delay, scrollTrigger: st })
        }
      })

      root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax || 0.15)
        gsap.fromTo(el, { yPercent: -amt * 50 }, { yPercent: amt * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      root.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((el) => {
        const split = SplitText.create(el, { type: 'words', wordsClass: 'scrub-word' })
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: true } },
        )
      })

      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const obj = { v: 0 }
        const fmt = new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar-EG' : 'en-US')
        el.textContent = fmt.format(0)
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = fmt.format(Math.round(obj.v))),
        })
      })
    }, root)

    // Images change layout as they load — keep trigger positions honest.
    const imgs = Array.from(root.querySelectorAll('img'))
    let pending = imgs.filter((i) => !i.complete).length
    const onLoad = () => {
      pending -= 1
      if (pending <= 0) ScrollTrigger.refresh()
    }
    imgs.forEach((i) => !i.complete && i.addEventListener('load', onLoad, { once: true }))
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400)

    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
