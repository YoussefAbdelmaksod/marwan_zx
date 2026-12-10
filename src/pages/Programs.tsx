import { useRef } from 'react'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import { PricingCards, PricingControls, usePricingState } from '../components/Pricing'
import { ADDONS, formatPrice, PRICES } from '../config'
import { useScrollFx } from '../hooks/useScrollFx'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'

function Cell({ v }: { v: string | number }) {
  if (v === 1)
    return (
      <span className="cmp-yes" aria-label="Included">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" strokeWidth="2.8" />
        </svg>
      </span>
    )
  if (v === 0)
    return (
      <span className="cmp-no" aria-label="Not included">
        —
      </span>
    )
  return <span className="cmp-txt">{v}</span>
}

export default function Programs() {
  const { t, lang } = useI18n()
  const p = t.programsPage
  useTitle(t.meta.programs)
  const ref = useRef<HTMLDivElement>(null)
  const pricing = usePricingState()
  useScrollFx(ref, [lang])

  return (
    <div ref={ref}>
      <header className="phero wrap">
        <span className="kicker mono" data-reveal="fade">
          {p.kicker}
        </span>
        <h1 className="h-hero">
          <span data-split>{p.title}</span>
          <span className="o" data-split data-delay="0.1">
            {p.title2}
          </span>
        </h1>
        <p className="phero-sub" data-reveal="up" data-delay="0.2">
          {p.sub}
        </p>
        <div className="phero-strip" aria-hidden="true">
          {(['ignite', 'forge', 'apex'] as const).map((id) => (
            <span key={id} className="mono">
              {t.packages.tiers[id].name} · {formatPrice(PRICES[id][pricing.cur], pricing.cur, lang)}
            </span>
          ))}
        </div>
      </header>

      <section className="pkg wrap">
        <PricingControls {...pricing} />
        <PricingCards term={pricing.term} cur={pricing.cur} />
      </section>

      <section className="promise wrap">
        <div className="promise-card" data-reveal="scale">
          <div className="promise-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#seal">12 WEEKS • ZX PROMISE • 12 WEEKS • ZX PROMISE • </textPath>
              </text>
            </svg>
            <img src="/img/brand/mark.webp" alt="" />
          </div>
          <div>
            <h2 className="h-lg">{p.promiseTitle}</h2>
            <p>{p.promise}</p>
          </div>
        </div>
      </section>

      <section className="cmp wrap">
        <div className="sec-head">
          <span className="kicker mono">{t.packages.compare}</span>
          <h2 className="h-xl" data-split>
            {p.compareTitle}
          </h2>
        </div>
        <div className="cmp-scroll" data-reveal="up">
          <table className="cmp-table">
            <thead>
              <tr>
                <th scope="col">{p.feature}</th>
                {(['ignite', 'forge', 'apex'] as const).map((id) => (
                  <th scope="col" key={id} className={id === 'forge' ? 'hot' : ''}>
                    {t.packages.tiers[id].name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.rows.map((r) => (
                <tr key={String(r[0])}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((v, i) => (
                    <td key={i} className={i === 1 ? 'hot' : ''}>
                      <Cell v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="addons wrap">
        <div className="sec-head sec-head--split">
          <h2 className="h-xl" data-split>
            {p.addonsTitle}
          </h2>
          <p data-reveal="up">{p.addonsSub}</p>
        </div>
        <div className="addons-grid" data-stagger>
          {ADDONS.map((a, i) => {
            const info = p.addons[a.id as keyof typeof p.addons]
            return (
              <article className="addon" key={a.id}>
                <span className="addon-n mono">+0{i + 1}</span>
                <h3>{info.t}</h3>
                <p>{info.d}</p>
                <strong>
                  {formatPrice(a.price[pricing.cur], pricing.cur, lang)} <small className="mono">{info.unit}</small>
                </strong>
              </article>
            )
          })}
        </div>
      </section>

      <section className="pay wrap">
        <h2 className="mono pay-title" data-reveal="fade">
          {p.payTitle}
        </h2>
        <div className="pay-list" data-stagger>
          {p.pay.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>

      <Faq />
      <FinalCta />
    </div>
  )
}
