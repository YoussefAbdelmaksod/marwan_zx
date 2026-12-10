import { INTAKE, waLink } from '../config'
import { useI18n } from '../i18n/I18n'
import Btn from './Btn'

export default function FinalCta() {
  const { t } = useI18n()
  const f = t.finalCta
  const left = INTAKE.total - INTAKE.taken
  return (
    <section className="final">
      <div className="final-bg" aria-hidden="true">
        <img src="/img/brand/mark.webp" alt="" loading="lazy" data-parallax="0.4" />
      </div>
      <div className="wrap final-inner">
        <h2 className="final-title">
          <span data-split>{f.l1}</span>
          <span className="o" data-split data-delay="0.15">
            {f.l2}
          </span>
        </h2>
        <p className="final-sub" data-reveal="up">
          {f.sub}
        </p>
        <div className="intake" data-reveal="up" data-delay="0.1">
          <div className="intake-row mono">
            <span>{f.intake}</span>
            <span>
              <b>{left}</b> {f.left}
            </span>
          </div>
          <div className="intake-cells" style={{ ['--n' as string]: INTAKE.total }}>
            {Array.from({ length: INTAKE.total }, (_, i) => (
              <i key={i} className={i < INTAKE.taken ? 'on' : ''} style={{ ['--d' as string]: `${i * 40}ms` }} />
            ))}
          </div>
        </div>
        <div className="final-actions" data-reveal="up" data-delay="0.2">
          <Btn to="/apply" size="lg">
            {f.cta}
          </Btn>
          <Btn href={waLink('Hi Coach Marwan, I want to ask about online coaching')} variant="ghost" size="lg" icon="wa">
            {f.wa}
          </Btn>
        </div>
      </div>
    </section>
  )
}
