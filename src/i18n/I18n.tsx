import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import en, { type Dict } from './en'
import ar from './ar'

export type Lang = 'en' | 'ar'
const dicts: Record<Lang, Dict> = { en, ar }

type Ctx = { lang: Lang; t: Dict; dir: 'ltr' | 'rtl'; setLang: (l: Lang) => void; toggle: () => void }
const I18nCtx = createContext<Ctx | null>(null)

function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'ar' || q === 'en') return q
  const saved = localStorage.getItem('mzx-lang')
  if (saved === 'ar' || saved === 'en') return saved
  return navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('mzx-lang', lang)
  }, [lang, dir])

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const toggle = useCallback(() => setLangState((l) => (l === 'en' ? 'ar' : 'en')), [])
  const value = useMemo(() => ({ lang, t: dicts[lang], dir, setLang, toggle }) as Ctx, [lang, dir, setLang, toggle])
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>
}

export function useI18n() {
  const c = useContext(I18nCtx)
  if (!c) throw new Error('useI18n outside provider')
  return c
}
