/** Resolves once the intro preloader has finished, so the hero can play its entrance after it. */
let resolve!: () => void
export const introDone = new Promise<void>((r) => (resolve = r))
export const markIntroDone = () => resolve()
