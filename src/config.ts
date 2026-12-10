/**
 * Business settings. Everything the coach may want to change lives here:
 * contact handles, prices, discounts and the monthly intake.
 */

export const CONTACT = {
  /** International format, digits only. Replace with the real WhatsApp business number. */
  whatsapp: '201000000000',
  instagram: 'coach_marwan_abozaid',
  playStore: 'https://play.google.com/store/apps/details?id=com.um.marwanzx',
  email: 'hello@marwanzx.com',
}

/** How many new clients the coach onboards per month — shown as the intake meter. */
export const INTAKE = { total: 20, taken: 14 }

export type Currency = 'EGP' | 'USD'
export type TierId = 'ignite' | 'forge' | 'apex'
export type Term = 1 | 3 | 6

/** Base monthly price per tier (1-month term). Average Egyptian online-coaching market rates. */
export const PRICES: Record<TierId, Record<Currency, number>> = {
  ignite: { EGP: 1200, USD: 35 },
  forge: { EGP: 2200, USD: 65 },
  apex: { EGP: 4000, USD: 120 },
}

/** Discount applied to the monthly price for longer commitments. */
export const TERM_DISCOUNT: Record<Term, number> = { 1: 0, 3: 0.15, 6: 0.25 }

export const ADDONS: { id: string; price: Record<Currency, number> }[] = [
  { id: 'prep', price: { EGP: 3500, USD: 100 } },
  { id: 'meal', price: { EGP: 600, USD: 18 } },
  { id: 'call', price: { EGP: 450, USD: 15 } },
]

export function monthly(tier: TierId, term: Term, cur: Currency) {
  const raw = PRICES[tier][cur] * (1 - TERM_DISCOUNT[term])
  return cur === 'EGP' ? Math.round(raw / 50) * 50 : Math.round(raw)
}

export function formatPrice(n: number, cur: Currency, lang: 'en' | 'ar') {
  const num = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n)
  if (cur === 'USD') return lang === 'ar' ? `${num} $` : `$${num}`
  return lang === 'ar' ? `${num} ج.م` : `${num} EGP`
}

export function waLink(text: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
}
