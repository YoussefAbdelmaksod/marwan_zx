import { useEffect, useRef } from 'react'
import type { Transformation } from '../data/transformations'
import { useI18n } from '../i18n/I18n'
import { gsap, lockScroll } from '../lib/motion'
import Frame from './Frame'

export default function Lightbox({ items, index, onClose, onIndex }: { items: Transformation[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const { t, dir } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.35 })
    gsap.fromTo(ref.current!.querySelector('.lb-stage'), { y: 40, scale: 0.96 }, { y: 0, scale: 1, duration: 0.6, ease: 'expo.out' })
    const prevFocus = document.activeElement as HTMLElement | null
    ref.current!.querySelector<HTMLElement>('.lb-close')?.focus()
    return () => {
      lockScroll(false)
      prevFocus?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const n = items.length
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      const next = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
      const prev = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
      if (e.key === next) onIndex((index! + 1) % n)
      if (e.key === prev) onIndex((index! - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onClose, onIndex, dir])

  if (!open) return null
  const item = items[index!]
  const n = items.length
  return (
    <div className="lb" ref={ref} role="dialog" aria-modal="true" aria-label={`${t.resultsPage.client} ${item.id}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lb-close mono" onClick={onClose}>
        {t.resultsPage.close} ✕
      </button>
      <button className="lb-nav lb-prev" onClick={() => onIndex((index! - 1 + n) % n)} aria-label={t.resultsPage.prev}>
        ←
      </button>
      <div className="lb-stage" key={item.id}>
        <Frame item={item} eager />
      </div>
      <button className="lb-nav lb-next" onClick={() => onIndex((index! + 1) % n)} aria-label={t.resultsPage.next}>
        →
      </button>
      <span className="lb-count mono">
        {String(index! + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
      </span>
    </div>
  )
}
