import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Transformation } from '../data/transformations'
import { useI18n } from '../i18n/I18n'

/**
 * The transformation frame. Every client photo — pair or single — sits in the same
 * dossier chrome: corner brackets, client code, tag, and either a draggable
 * before/after divider or a "Result" stamp.
 */
export default function Frame({ item, onOpen, eager = false }: { item: Transformation; onOpen?: () => void; eager?: boolean }) {
  const { t, dir } = useI18n()
  const r = t.resultsPage
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)

  const setFrom = useCallback(
    (clientX: number) => {
      const b = box.current!.getBoundingClientRect()
      let p = ((clientX - b.left) / b.width) * 100
      if (dir === 'rtl') p = 100 - p
      setPos(Math.max(2, Math.min(98, p)))
    },
    [dir],
  )

  const down = (e: PointerEvent) => {
    drag.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setFrom(e.clientX)
  }
  const move = (e: PointerEvent) => drag.current && setFrom(e.clientX)
  const up = () => (drag.current = false)
  const key = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4
    const fwd = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const back = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
    if (e.key === fwd) setPos((p) => Math.min(98, p + step))
    if (e.key === back) setPos((p) => Math.max(2, p - step))
  }

  const loading = eager ? 'eager' : 'lazy'

  return (
    <figure className={`frame frame--${item.kind}`} data-tag={item.tag}>
      <i className="frame-corner tl" />
      <i className="frame-corner tr" />
      <i className="frame-corner bl" />
      <i className="frame-corner br" />
      <header className="frame-head mono">
        <span>
          {r.client} #{item.id}
        </span>
        <span className="frame-tag">{r.tags[item.tag]}</span>
      </header>

      {item.kind === 'pair' ? (
        <div
          className="frame-compare"
          ref={box}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          data-cursor={t.proof.drag}
          style={{ ['--pos' as string]: `${pos}%` }}
        >
          <img className="frame-img frame-after" src={item.after} alt={`${r.client} ${item.id} — ${r.after}`} loading={loading} decoding="async" draggable={false} style={{ objectPosition: item.focus }} />
          <div className="frame-before-clip">
            <img className="frame-img frame-before" src={item.before} alt={`${r.client} ${item.id} — ${r.before}`} loading={loading} decoding="async" draggable={false} style={{ objectPosition: item.focus }} />
          </div>
          <span className="frame-label frame-label--b mono">{r.before}</span>
          <span className="frame-label frame-label--a mono">{r.after}</span>
          <div
            className="frame-handle"
            role="slider"
            tabIndex={0}
            aria-label={`${r.before} / ${r.after}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={key}
          >
            <span className="frame-knob">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </span>
          </div>
        </div>
      ) : (
        <button className="frame-single" onClick={onOpen} data-cursor={r.open} aria-label={`${r.open} ${r.client} ${item.id}`}>
          <img className="frame-img" src={item.img} alt={`${r.client} ${item.id} — ${r.result}`} loading={loading} decoding="async" style={{ objectPosition: item.focus }} />
          <span className="frame-stamp mono">
            <b>{r.result}</b>
            <em>ZX</em>
          </span>
        </button>
      )}

      <footer className="frame-foot mono">
        <span className="frame-bar">
          <i style={{ width: item.kind === 'pair' ? `${pos}%` : '100%' }} />
        </span>
        {onOpen && item.kind === 'pair' && (
          <button className="frame-open" onClick={onOpen} aria-label={`${r.open} ${r.client} ${item.id}`}>
            {r.open} ↗
          </button>
        )}
      </footer>
    </figure>
  )
}
