import { createContext, useCallback, useContext, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, reduced, scrollTo, ScrollTrigger } from '../lib/motion'

type Ctx = { go: (to: string) => void; run: (mid: () => void) => void }
const TransitionCtx = createContext<Ctx>({ go: () => {}, run: (m) => m() })
export const useTransition = () => useContext(TransitionCtx)

const BARS = 6

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const overlay = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const run = useCallback((mid: () => void) => {
    const el = overlay.current
    if (!el || reduced() || busy.current) {
      mid()
      return
    }
    busy.current = true
    const bars = el.querySelectorAll('.pt-bar')
    const mark = el.querySelector('.pt-mark')
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      .set(el, { visibility: 'visible' })
      .fromTo(bars, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.55, ease: 'expo.inOut', stagger: 0.045 })
      .fromTo(mark, { opacity: 0, scale: 0.7, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.4, ease: 'back.out(2)' }, '-=0.25')
      .add(() => {
        mid()
        scrollTo(0, true)
        requestAnimationFrame(() => ScrollTrigger.refresh())
      })
      .to(mark, { opacity: 0, scale: 1.2, duration: 0.3, ease: 'power2.in' }, '+=0.15')
      .to(bars, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.6, ease: 'expo.inOut', stagger: 0.045 }, '-=0.1')
      .set(el, { visibility: 'hidden' })
  }, [])

  const go = useCallback(
    (to: string) => {
      if (to === pathname) {
        scrollTo(0)
        return
      }
      run(() => navigate(to))
    },
    [navigate, pathname, run],
  )

  return (
    <TransitionCtx.Provider value={{ go, run }}>
      {children}
      <div className="pt" ref={overlay} aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => (
          <span className="pt-bar" key={i} />
        ))}
        <img className="pt-mark" src="/img/brand/mark.webp" alt="" width={188} height={155} />
      </div>
    </TransitionCtx.Provider>
  )
}

type TLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children: ReactNode; ref?: Ref<HTMLAnchorElement> }

/** Router link that plays the page transition. Modifier-clicks still open new tabs. */
export function TLink({ to, children, onClick, ...rest }: TLinkProps) {
  const { go } = useTransition()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    go(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
