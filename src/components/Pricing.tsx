import { useRef, useState, type PointerEvent } from 'react'
import { formatPrice, monthly, PRICES, TERM_DISCOUNT, type Currency, type Term, type TierId } from '../config'
import { useI18n } from '../i18n/I18n'
import Btn from './Btn'

const TIERS: TierId[] = ['ignite', 'forge', 'apex']
const TERMS: Term[] = [1, 3, 6]

export function usePricingState() {
  const [term, setTerm] = useState<Term>(3)
  const [cur, setCur] = useState<Currency>(() => (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Cairo' ? 'EGP' : 'USD'))
  return { term, setTerm, cur, setCur }
}

export function PricingControls({ term, setTerm, cur, setCur }: ReturnType<typeof usePricingState>) {
  const { t } = useI18n()
  const p = t.packages
  return (
    <div className="pc">
      <div className="seg" role="radiogroup" aria-label="Term" style={{ ['--i' as string]: TERMS.indexOf(term), ['--n' as string]: TERMS.length }}>
        <span className="seg-pill" aria-hidden="true" />
        {TERMS.map((tm) => (
          <button key={tm} role="radio" aria-checked={term === tm} className={term === tm ? 'on' : ''} onClick={() => setTerm(tm)}>
            {p.term[tm]}
            {TERM_DISCOUNT[tm] > 0 && (
              <em className="mono">
                -{Math.round(TERM_DISCOUNT[tm] * 100)}%
              </em>
            )}
          </button>
        ))}
      </div>
      <div className="seg seg--sm" role="radiogroup" aria-label={p.currency} style={{ ['--i' as string]: cur === 'EGP' ? 0 : 1, ['--n' as string]: 2 }}>
        <span className="seg-pill" aria-hidden="true" />
        {(['EGP', 'USD'] as Currency[]).map((c) => (
          <button key={c} role="radio" aria-checked={cur === c} className={cur === c ? 'on' : ''} onClick={() => setCur(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

function Card({ id, term, cur, i }: { id: TierId; term: Term; cur: Currency; i: number }) {
  const { t, lang } = useI18n()
  const p = t.packages
  const tier = p.tiers[id]
  const ref = useRef<HTMLElement>(null)
  const price = monthly(id, term, cur)
  const full = PRICES[id][cur]
  const featured = id === 'forge'

  const move = (e: PointerEvent) => {
    const el = ref.current!
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width
    const y = (e.clientY - b.top) / b.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
  }
  const leave = () => {
    ref.current!.style.setProperty('--rx', '0deg')
    ref.current!.style.setProperty('--ry', '0deg')
  }

  return (
    <article className={`tier ${featured ? 'tier--hot' : ''}`} ref={ref} onPointerMove={move} onPointerLeave={leave} data-reveal="up" data-delay={i * 0.1}>
      <div className="tier-glow" aria-hidden="true" />
      {featured && <span className="tier-badge mono">★ {p.popular}</span>}
      <header>
        <span className="tier-idx mono">0{i + 1}</span>
        <h3 className="tier-name">{tier.name}</h3>
        <p className="tier-tag mono">{tier.tag}</p>
      </header>
      <div className="tier-price">
        {term > 1 && <s className="mono">{formatPrice(full, cur, lang)}</s>}
        <strong key={`${price}${cur}`} className="tier-num">
          {formatPrice(price, cur, lang)}
        </strong>
        <span className="tier-per">{p.perMonth}</span>
        <small className="mono">
          {p.billed}: {formatPrice(price * term, cur, lang)} · {p.term[term]}
          {term > 1 && ` · ${p.save} ${formatPrice((full - price) * term, cur, lang)}`}
        </small>
      </div>
      <p className="tier-desc">{tier.desc}</p>
      <ul className="tier-list">
        {tier.features.map((f) => (
          <li key={f}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" strokeWidth="2.6" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <Btn to={`/apply?tier=${id}&term=${term}`} variant={featured ? 'solid' : 'line'} className="tier-cta">
        {`${p.choose} ${tier.name}`}
      </Btn>
    </article>
  )
}

export function PricingCards({ term, cur }: { term: Term; cur: Currency }) {
  return (
    <div className="tiers">
      {TIERS.map((id, i) => (
        <Card key={id} id={id} term={term} cur={cur} i={i} />
      ))}
    </div>
  )
}
