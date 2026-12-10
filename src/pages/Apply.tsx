import { useLayoutEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Btn from '../components/Btn'
import { formatPrice, monthly, TERM_DISCOUNT, waLink, type Currency, type Term, type TierId } from '../config'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'
import { gsap, reduced } from '../lib/motion'

type QKey = 'goal' | 'level' | 'days' | 'place' | 'block'
const QUESTIONS: QKey[] = ['goal', 'level', 'days', 'place', 'block']
type Answers = Partial<Record<QKey, string>>
type Info = { name: string; age: string; height: string; weight: string; phone: string }

const isTier = (x: string | null): x is TierId => x === 'ignite' || x === 'forge' || x === 'apex'

function recommend(a: Answers): TierId {
  if (a.goal === 'stage') return 'apex'
  if (a.level === 'adv' && a.block === 'plan') return 'ignite'
  if (a.level === 'adv' && a.days === 'd5' && a.block !== 'motivation') return 'apex'
  return 'forge'
}

const ICONS: Record<string, string> = {
  cut: '🔥', build: '💪', recomp: '⚖️', stage: '🏆',
  new: '🌱', mid: '📈', adv: '⚡',
  d3: '3', d4: '4', d5: '5+',
  gym: '🏋️', home: '🏠', none: '🤸',
  plan: '🗺️', food: '🍽️', time: '⏱️', motivation: '🔋',
}

export default function Apply() {
  const { t, lang } = useI18n()
  const ap = t.apply
  useTitle(t.meta.apply)
  const [params] = useSearchParams()
  const preTier = params.get('tier')
  const preTerm = Number(params.get('term'))

  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [info, setInfo] = useState<Info>({ name: '', age: '', height: '', weight: '', phone: '' })
  const [error, setError] = useState('')
  const [tier, setTier] = useState<TierId | null>(isTier(preTier) ? preTier : null)
  const [term, setTerm] = useState<Term>(preTerm === 1 || preTerm === 6 ? (preTerm as Term) : 3)
  const [cur, setCur] = useState<Currency>('EGP')
  const [sentUrl, setSentUrl] = useState('')
  const stage = useRef<HTMLDivElement>(null)

  const total = QUESTIONS.length + 2 // questions + info + plan
  const rec = useMemo(() => recommend(answers), [answers])
  const chosen = tier ?? rec

  useLayoutEffect(() => {
    if (reduced() || !stage.current) return
    const tw = gsap.fromTo(stage.current.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out' })
    return () => void tw.kill()
  }, [step, sentUrl])

  const pick = (q: QKey, v: string) => {
    setAnswers((a) => ({ ...a, [q]: v }))
    window.setTimeout(() => setStep((s) => s + 1), 260)
  }

  const submitInfo = (e: FormEvent) => {
    e.preventDefault()
    if (!info.name.trim() || info.phone.replace(/\D/g, '').length < 8) {
      setError(ap.info.required)
      return
    }
    setError('')
    setStep((s) => s + 1)
  }

  const send = () => {
    const q = ap.q
    const label = (k: QKey) => {
      const v = answers[k]
      return v ? (q[k].o as Record<string, string>)[v] : '—'
    }
    const tierName = t.packages.tiers[chosen].name
    const lines = [
      `*${ap.msgHeader}*`,
      '',
      `${ap.info.name}: ${info.name}`,
      `${ap.info.phone}: ${info.phone}`,
      `${ap.info.age}: ${info.age || '—'} · ${ap.info.height}: ${info.height || '—'} · ${ap.info.weight}: ${info.weight || '—'}`,
      '',
      ...QUESTIONS.map((k) => `${q[k].t} ${label(k)}`),
      '',
      `${t.packages.kicker.replace(/^.*—\s*/, '')}: ${tierName} · ${t.packages.term[term]} · ${formatPrice(monthly(chosen, term, cur), cur, lang)} ${t.packages.perMonth}`,
    ]
    const url = waLink(lines.join('\n'))
    localStorage.setItem('mzx-application', JSON.stringify({ answers, info, tier: chosen, term, cur, at: new Date().toISOString() }))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
  }

  const progress = sentUrl ? 1 : step / total

  return (
    <div className="apply">
      <aside className="apply-side">
        <div className="apply-side-img" aria-hidden="true">
          <img src="/img/t/poster11.webp" alt="" />
        </div>
        <div className="apply-side-copy">
          <span className="kicker mono">{ap.kicker}</span>
          <h1 className="h-xl">{ap.title}</h1>
          <p>{ap.sub}</p>
        </div>
      </aside>

      <main className="apply-main">
        <div className="apply-progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress})` }} />
        </div>
        <div className="apply-meta mono">
          {!sentUrl && (
            <span>
              {ap.step} {String(Math.min(step + 1, total)).padStart(2, '0')} {ap.of} {String(total).padStart(2, '0')}
            </span>
          )}
          {step > 0 && !sentUrl && (
            <button className="apply-back" onClick={() => setStep((s) => s - 1)}>
              ← {ap.back}
            </button>
          )}
        </div>

        <div className="apply-stage" ref={stage} key={`${step}-${sentUrl ? 1 : 0}`}>
          {sentUrl ? (
            <>
              <div className="apply-done-ic" aria-hidden="true">
                ✓
              </div>
              <h2 className="h-lg">{ap.done.t}</h2>
              <p className="apply-p">{ap.done.d}</p>
              <div className="apply-row">
                <Btn href={sentUrl} icon="wa">
                  {ap.done.again}
                </Btn>
                <Btn to="/" variant="ghost">
                  {ap.done.home}
                </Btn>
              </div>
            </>
          ) : step < QUESTIONS.length ? (
            (() => {
              const k = QUESTIONS[step]
              const q = ap.q[k]
              return (
                <>
                  <h2 className="h-lg">{q.t}</h2>
                  <div className="opts" role="radiogroup" aria-label={q.t}>
                    {Object.entries(q.o).map(([v, label], i) => (
                      <button key={v} role="radio" aria-checked={answers[k] === v} className={`opt ${answers[k] === v ? 'on' : ''}`} onClick={() => pick(k, v)}>
                        <span className="opt-ic">{ICONS[v]}</span>
                        <span className="opt-l">{label}</span>
                        <span className="opt-key mono">{String.fromCharCode(65 + i)}</span>
                      </button>
                    ))}
                  </div>
                </>
              )
            })()
          ) : step === QUESTIONS.length ? (
            <form className="info" onSubmit={submitInfo} noValidate>
              <h2 className="h-lg">{ap.info.t}</h2>
              <div className="info-grid">
                {(['name', 'phone', 'age', 'height', 'weight'] as (keyof Info)[]).map((f) => (
                  <label key={f} className={`field field--${f}`}>
                    <input
                      value={info[f]}
                      onChange={(e) => setInfo((s) => ({ ...s, [f]: e.target.value }))}
                      placeholder=" "
                      inputMode={f === 'name' ? 'text' : f === 'phone' ? 'tel' : 'numeric'}
                      autoComplete={f === 'name' ? 'name' : f === 'phone' ? 'tel' : 'off'}
                      required={f === 'name' || f === 'phone'}
                      dir={f === 'name' ? 'auto' : 'ltr'}
                    />
                    <span>{ap.info[f]}</span>
                  </label>
                ))}
              </div>
              {error && (
                <p className="field-err" role="alert">
                  {error}
                </p>
              )}
              <Btn type="submit">{ap.next}</Btn>
            </form>
          ) : (
            <>
              <span className="kicker mono">{ap.rec.why}</span>
              <h2 className="h-lg">{ap.rec.t}</h2>
              <div className="rec">
                <div className="rec-card">
                  <span className="rec-name">{t.packages.tiers[chosen].name}</span>
                  <span className="mono rec-tag">{t.packages.tiers[chosen].tag}</span>
                  <strong className="rec-price">
                    {formatPrice(monthly(chosen, term, cur), cur, lang)} <small>{t.packages.perMonth}</small>
                  </strong>
                  <ul>
                    {t.packages.tiers[chosen].features.slice(0, 4).map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="rec-side">
                  <span className="mono">{ap.rec.change}</span>
                  <div className="rec-tiers">
                    {(['ignite', 'forge', 'apex'] as TierId[]).map((id) => (
                      <button key={id} className={chosen === id ? 'on' : ''} onClick={() => setTier(id)}>
                        {t.packages.tiers[id].name}
                        {id === rec && <em className="mono">★</em>}
                      </button>
                    ))}
                  </div>
                  <span className="mono">{ap.rec.term}</span>
                  <div className="rec-tiers">
                    {([1, 3, 6] as Term[]).map((tm) => (
                      <button key={tm} className={term === tm ? 'on' : ''} onClick={() => setTerm(tm)}>
                        {t.packages.term[tm]}
                        {TERM_DISCOUNT[tm] > 0 && <em className="mono">-{TERM_DISCOUNT[tm] * 100}%</em>}
                      </button>
                    ))}
                  </div>
                  <div className="rec-tiers rec-tiers--sm">
                    {(['EGP', 'USD'] as Currency[]).map((c) => (
                      <button key={c} className={cur === c ? 'on' : ''} onClick={() => setCur(c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <Btn onClick={send} icon="wa" size="lg">
                {ap.submit}
              </Btn>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
