import { ReactNode, Suspense, useEffect, useRef, useState } from 'react'

/** Loads heavy sections only when the visitor gets close, keeping their height reserved meanwhile. */
export default function Near({ height, children }: { height: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '150% 0px' })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  const hold = <div style={{ height }} />
  return <div ref={ref}>{near ? <Suspense fallback={hold}>{children}</Suspense> : hold}</div>
}
