import { flyers, works } from '../data/site'

export const art = flyers.length ? flyers : works.map((w) => ({ src: w.image, title: w.title }))
