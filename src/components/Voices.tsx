import { testimonials, type Testimonial } from '../data/testimonials'
import { transformations } from '../data/transformations'
import { useI18n } from '../i18n/I18n'

function avatar(id?: string) {
  const t = transformations.find((x) => x.id === id)
  if (!t) return null
  return t.kind === 'pair' ? t.after : t.img
}

function Card({ v }: { v: Testimonial }) {
  const { t, lang } = useI18n()
  const s = t.voices
  const img = avatar(v.photo)
  const showTranslation = v.translation && v.lang !== lang
  return (
    <article className="voice">
      <header className="voice-top">
        <span className="voice-av" aria-hidden="true">
          {img ? <img src={img} alt="" loading="lazy" /> : <b>{v.name.charAt(0)}</b>}
        </span>
        <span className="voice-who">
          <b>{v.name}</b>
          <small className="mono">
            {s.verified}
            {v.plan ? ` · ${t.packages.tiers[v.plan].name}` : ''}
          </small>
        </span>
        <span className="voice-dot" aria-hidden="true" />
      </header>

      {v.screenshot && (
        <figure className="voice-shot">
          <img src={v.screenshot} alt={s.shotAlt.replace('{name}', v.name)} loading="lazy" />
        </figure>
      )}

      {v.messages?.length ? (
        <div className="voice-thread" dir={v.lang === 'ar' ? 'rtl' : 'ltr'} lang={v.lang}>
          {v.messages.map((m, i) => (
            <p className="voice-msg" key={i}>
              {m}
            </p>
          ))}
        </div>
      ) : null}

      {showTranslation && (
        <p className="voice-tr">
          <span className="mono">{s.translated}</span> {v.translation}
        </p>
      )}

      {v.result && (
        <footer className="voice-res">
          <span className="mono">{s.result}</span>
          <b>{v.result[lang]}</b>
        </footer>
      )}
    </article>
  )
}

/** Client voices. Renders nothing until real testimonials are added in data/testimonials.ts. */
export default function Voices({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n()
  if (!testimonials.length) return null
  const list = compact ? testimonials.slice(0, 6) : testimonials
  return (
    <section className="voices wrap" aria-labelledby="voices-title">
      <div className="voices-head">
        <span className="kicker mono">{t.voices.kicker}</span>
        <h2 className="h-xl" id="voices-title" data-split>
          {t.voices.title}
        </h2>
        <p data-reveal="up">{t.voices.sub}</p>
      </div>
      <div className="voices-grid" data-stagger>
        {list.map((v) => (
          <Card v={v} key={v.id} />
        ))}
      </div>
    </section>
  )
}
