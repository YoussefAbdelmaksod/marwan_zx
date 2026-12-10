export type Tag = 'cut' | 'build' | 'stage'

export type Transformation =
  | { id: string; kind: 'pair'; before: string; after: string; tag: Tag; focus?: string }
  | { id: string; kind: 'single'; img: string; tag: Tag; focus?: string }

const T = (f: string) => `/img/t/${f}.webp`

/** Real client photos. Pairs get a compare slider; single results get the same frame with a "Result" stamp. */
export const transformations: Transformation[] = [
  { id: '01', kind: 'pair', before: T('p5-before'), after: T('p5-after'), tag: 'cut' },
  { id: '02', kind: 'pair', before: T('p3-before'), after: T('p3-after'), tag: 'cut' },
  { id: '03', kind: 'pair', before: T('p2-before'), after: T('p2-after'), tag: 'build' },
  { id: '04', kind: 'pair', before: T('p4-before'), after: T('p4-after'), tag: 'stage' },
  { id: '05', kind: 'pair', before: T('p6-before'), after: T('p6-after'), tag: 'build' },
  { id: '06', kind: 'pair', before: T('p1-before'), after: T('p1-after'), tag: 'cut', focus: '50% 30%' },
  { id: '07', kind: 'single', img: T('s21'), tag: 'stage' },
  { id: '08', kind: 'single', img: T('s03'), tag: 'cut' },
  { id: '09', kind: 'single', img: T('s06'), tag: 'build' },
  { id: '10', kind: 'single', img: T('s26'), tag: 'build' },
  { id: '11', kind: 'single', img: T('s23'), tag: 'build' },
  { id: '12', kind: 'single', img: T('s14'), tag: 'cut' },
  { id: '13', kind: 'single', img: T('s27'), tag: 'build' },
  { id: '14', kind: 'single', img: T('s22'), tag: 'stage' },
  { id: '15', kind: 'single', img: T('s30'), tag: 'build' },
  { id: '16', kind: 'single', img: T('s16'), tag: 'cut' },
  { id: '17', kind: 'single', img: T('s05'), tag: 'build' },
  { id: '18', kind: 'single', img: T('s29'), tag: 'build' },
  { id: '19', kind: 'single', img: T('sc7'), tag: 'build' },
  { id: '20', kind: 'single', img: T('s09'), tag: 'cut' },
  { id: '21', kind: 'single', img: T('s13'), tag: 'cut' },
  { id: '22', kind: 'single', img: T('s28'), tag: 'build' },
  { id: '23', kind: 'single', img: T('s08'), tag: 'cut' },
  { id: '24', kind: 'single', img: T('s19'), tag: 'stage' },
  { id: '25', kind: 'single', img: T('s25'), tag: 'build' },
  { id: '26', kind: 'single', img: T('sc9'), tag: 'cut' },
  { id: '27', kind: 'single', img: T('s24'), tag: 'build' },
  { id: '28', kind: 'single', img: T('sc1'), tag: 'build', focus: '50% 25%' },
]

export const posters = ['/img/t/poster11.webp', '/img/t/poster10.webp', '/img/t/poster12.webp']
/** Coach Marwan on his own. */
export const coachSolo = [
  '/img/coach/photo-flex.webp',
  '/img/coach/photo-point.webp',
  '/img/coach/photo-mirror.webp',
  '/img/coach/photo-full.webp',
  '/img/coach/solo-11.webp',
  '/img/coach/solo-10.webp',
  '/img/coach/solo-05.webp',
  '/img/coach/solo-16.webp',
  '/img/coach/photo-arms.webp',
  '/img/coach/solo-28.webp',
]

/** Coach Marwan with the people he coaches (real photos). */
export const coachWithClients: { img: string; cap: 'stage' | 'gym' | 'team' }[] = [
  { img: '/img/t/s19.webp', cap: 'stage' },
  { img: '/img/t/s21.webp', cap: 'stage' },
  { img: '/img/t/poster12.webp', cap: 'team' },
  { img: '/img/t/s16.webp', cap: 'gym' },
  { img: '/img/t/s05.webp', cap: 'gym' },
  { img: '/img/t/poster11.webp', cap: 'team' },
  { img: '/img/t/s09.webp', cap: 'gym' },
  { img: '/img/t/s28.webp', cap: 'gym' },
  { img: '/img/t/poster10.webp', cap: 'team' },
]
