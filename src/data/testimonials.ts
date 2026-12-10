/**
 * Client testimonials. Only add REAL messages, shared with the client's permission.
 * The section stays hidden on the site while this list is empty.
 *
 * Example:
 * {
 *   id: 'ahmed',
 *   name: 'Ahmed K.',                 // first name + initial is enough
 *   lang: 'ar',                       // language the client wrote in
 *   messages: ['النهارده وزني نزل ...'],// one or more chat bubbles, word for word
 *   translation: 'Today my weight ...', // optional, shown to readers of the other language
 *   screenshot: '/img/voices/ahmed.webp', // optional: the real chat screenshot instead of / beside the text
 *   photo: '06',                      // optional: id from transformations.ts, used as the avatar
 *   result: { en: '−14 kg in 16 weeks', ar: '−١٤ كجم في ١٦ أسبوع' }, // optional, must be true
 *   plan: 'forge',                    // optional: ignite | forge | apex
 * }
 */
export type Testimonial = {
  id: string
  name: string
  lang: 'en' | 'ar'
  messages?: string[]
  translation?: string
  screenshot?: string
  photo?: string
  result?: { en: string; ar: string }
  plan?: 'ignite' | 'forge' | 'apex'
}

export const testimonials: Testimonial[] = []
