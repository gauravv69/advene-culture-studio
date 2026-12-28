import { RefObject, useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
export const HERO = 1.6 // screens of scrolling for the hero opening
export const scroller: { lenis?: Lenis } = {}

export function useSmoothScroll(paused: boolean) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis()
    scroller.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); scroller.lenis = undefined }
  }, [])
  useEffect(() => { if (paused) scroller.lenis?.stop(); else scroller.lenis?.start() }, [paused])
}

/** Calls onProgress with 0 to 1 while the element scrolls past. Works both directions. */
export function useScrub(ref: RefObject<HTMLElement>, onProgress: (p: number) => void, start = 'top top', end = 'bottom bottom') {
  const cb = useRef(onProgress)
  cb.current = onProgress
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: ref.current, start, end, onUpdate: (s) => cb.current(s.progress), onRefresh: (s) => cb.current(s.progress) })
    cb.current(st.progress)
    return () => st.kill()
  }, [ref, start, end])
}
