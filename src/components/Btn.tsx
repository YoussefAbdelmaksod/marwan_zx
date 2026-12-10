import { useEffect, useRef, type ReactNode } from 'react'
import { finePointer, gsap } from '../lib/motion'
import { TLink } from './Transition'

type Props = {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'ghost' | 'line'
  size?: 'md' | 'lg'
  icon?: 'arrow' | 'wa' | 'play' | 'none'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  cursor?: string
}

function Icon({ kind }: { kind: Props['icon'] }) {
  if (kind === 'none') return null
  if (kind === 'wa')
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
      </svg>
    )
  if (kind === 'play')
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M4 2.8v18.4c0 .6.7 1 1.2.7l15.4-9.2a.8.8 0 0 0 0-1.4L5.2 2.1c-.5-.3-1.2.1-1.2.7Z" />
      </svg>
    )
  return (
    <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  )
}

/** Signature button: chamfered corners, rolling label, wipe fill, magnetic pull. */
export default function Btn({ children, to, href, onClick, variant = 'solid', size = 'md', icon = 'arrow', className = '', type = 'button', disabled, cursor }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      xTo((e.clientX - b.left - b.width / 2) * 0.25)
      yTo((e.clientY - b.top - b.height / 2) * 0.35)
    }
    const leave = () => {
      xTo(0)
      yTo(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  const cls = `btn btn--${variant} btn--${size} ${className}`
  const inner = (
    <>
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label">
        <span className="btn-roll" data-text={typeof children === 'string' ? children : undefined}>
          {children}
        </span>
      </span>
      <span className="btn-icon">
        <Icon kind={icon} />
      </span>
    </>
  )

  if (to)
    return (
      <TLink to={to} className={cls} ref={ref as never} data-cursor={cursor}>
        {inner}
      </TLink>
    )
  if (href)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" ref={ref as never} data-cursor={cursor}>
        {inner}
      </a>
    )
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} ref={ref as never} data-cursor={cursor}>
      {inner}
    </button>
  )
}
