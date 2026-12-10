import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../lib/motion'

/** Custom scrollbar: a hairline rail with a draggable orange thumb and a live percentage readout. */
export default function ScrollRail() {
  const rail = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const r = rail.current!
    const th = thumb.current!
    let raf = 0
    let idle = 0
    const max = () => document.documentElement.scrollHeight - innerHeight

    const paint = () => {
      const h = r.clientHeight
      const ratio = Math.min(1, innerHeight / document.documentElement.scrollHeight)
      const size = Math.max(48, h * ratio)
      const p = max() > 0 ? scrollY / max() : 0
      th.style.height = `${size}px`
      th.style.transform = `translate3d(0, ${(h - size) * p}px, 0)`
      pct.current!.textContent = String(Math.round(p * 100)).padStart(2, '0')
      r.classList.toggle('is-hidden', ratio >= 1)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(paint)
      r.classList.add('is-active')
      window.clearTimeout(idle)
      idle = window.setTimeout(() => r.classList.remove('is-active'), 900)
    }

    let dragging = false
    let startY = 0
    let startScroll = 0
    const onDown = (e: PointerEvent) => {
      dragging = true
      startY = e.clientY
      startScroll = scrollY
      th.setPointerCapture(e.pointerId)
      r.classList.add('is-drag')
      e.preventDefault()
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const h = r.clientHeight - th.clientHeight
      const target = startScroll + ((e.clientY - startY) / h) * max()
      const l = getLenis()
      if (l) l.scrollTo(target, { immediate: true })
      else window.scrollTo(0, target)
    }
    const onUp = () => {
      dragging = false
      r.classList.remove('is-drag')
    }
    const onTrack = (e: MouseEvent) => {
      if (e.target !== r) return
      const p = (e.clientY - r.getBoundingClientRect().top) / r.clientHeight
      const l = getLenis()
      if (l) l.scrollTo(p * max(), { duration: 1.2 })
      else window.scrollTo({ top: p * max(), behavior: 'smooth' })
    }

    paint()
    const ro = new ResizeObserver(paint)
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    th.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    r.addEventListener('click', onTrack)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      th.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      r.removeEventListener('click', onTrack)
    }
  }, [pathname])

  return (
    <div className="rail" ref={rail} aria-hidden="true">
      <div className="rail-thumb" ref={thumb}>
        <span className="rail-pct mono" ref={pct}>00</span>
      </div>
    </div>
  )
}
