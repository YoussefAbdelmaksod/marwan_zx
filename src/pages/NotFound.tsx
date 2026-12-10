import Btn from '../components/Btn'
import { useTitle } from '../hooks/useTitle'
import { useI18n } from '../i18n/I18n'

export default function NotFound() {
  const { t } = useI18n()
  useTitle(t.meta.notFound)
  return (
    <section className="nf wrap">
      <span className="nf-code" aria-hidden="true">
        404
      </span>
      <h1 className="h-xl">{t.notFound.t}</h1>
      <p>{t.notFound.d}</p>
      <Btn to="/">{t.notFound.cta}</Btn>
    </section>
  )
}
