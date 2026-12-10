import type { ReactNode } from 'react'

/** Hand-built device shell so real app screens can be swapped and animated inside it. */
export default function Phone({ screens, active = 0, className = '', eager = false, children }: { screens: string[]; active?: number; className?: string; eager?: boolean; children?: ReactNode }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-body">
        <div className="phone-island" />
        <div className="phone-screen">
          {screens.map((s, i) => (
            <img key={s} src={`/img/app/${s}.webp`} alt="" className={i === active ? 'is-on' : ''} loading={eager ? 'eager' : 'lazy'} decoding="async" />
          ))}
          <div className="phone-glare" />
        </div>
      </div>
      <span className="phone-btn phone-btn--a" />
      <span className="phone-btn phone-btn--b" />
      {children}
    </div>
  )
}
