import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import * as THREE from 'three'
import gsap from 'gsap'
import { scroller, useScrub } from '../lib/scroll'
import { works } from '../data/site'

const GAP = 9, W = 4, H = 2.7
const scrollToWork = (i: number) => {
  const el = document.getElementById('work')!
  const y = el.offsetTop + (i / (works.length - 1)) * (el.offsetHeight - innerHeight)
  if (scroller.lenis) scroller.lenis.scrollTo(y)
  else window.scrollTo(0, y)
}

type Props = { dark: boolean; paused: boolean; onOpen: (id: string) => void; onLoaded: () => void }

export default function Corridor(props: Props) {
  const host = useRef<HTMLDivElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  latest.current = props
  const section = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const [current, setCurrent] = useState(0)
  useScrub(section, (p) => { progressRef.current = p })

  useEffect(() => {
    const el = host.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true }) }
    catch { el.textContent = '3D is unavailable here. Use Work to see the portfolio.'; latest.current.onLoaded(); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.25))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 80)

    // wireframe tunnel
    const end = -(works.length * GAP + 30)
    const pts: number[] = []
    const line = (...p: number[]) => pts.push(...p)
    // lengthwise lines, in short pieces so none is lost where it passes behind the camera
    for (let z = 6; z > end; z -= 1.5) {
      for (let x = -W; x <= W; x++) for (const y of [-H, H]) line(x, y, z, x, y, z - 1.5)
      for (let k = -2; k <= 2; k++) for (const x of [-W, W]) line(x, (k * H) / 3, z, x, (k * H) / 3, z - 1.5)
    }
    for (let z = 6; z >= end; z -= 1.5) {
      line(-W, -H, z, W, -H, z); line(W, -H, z, W, H, z); line(W, H, z, -W, H, z); line(-W, H, z, -W, -H, z)
    }
    const grid = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.35 })
    scene.add(new THREE.LineSegments(grid, lineMat))

    const manager = new THREE.LoadingManager(() => latest.current.onLoaded())
    const loader = new THREE.TextureLoader(manager)
    // [x, y, rotX, rotY, width, height] : right, left, floor, ceiling (4:5 ratio)
    const spots = [
      [W - .02, 0, 0, -Math.PI / 2, 3.2, 4.0], [-W + .02, 0, 0, Math.PI / 2, 3.2, 4.0],
      [0, -H + .02, -Math.PI / 2, 0, 3.6, 4.5], [0, H - .02, Math.PI / 2, 0, 3.6, 4.5],
    ]
    const allTextures: THREE.Texture[] = []
    const applyCover = (t: THREE.Texture, w: number, h: number) => {
      t.colorSpace = THREE.SRGBColorSpace
      const ratio = (t.image.width / t.image.height) / (w / h) // cover crop
      t.repeat.set(Math.min(1, 1 / ratio), Math.min(1, ratio))
      t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2)
      return t
    }
    const timers: number[] = []
    const plates = works.map((work, i) => {
      const [x, y, rx, ry, w, h] = spots[[0, 1, 2, 0, 1, 3][i % 6]]
      const mat = new THREE.MeshBasicMaterial({ color: 0x8a5cf6 })
      const cache = new Map<string, THREE.Texture>()
      const show = (url: string) => {
        const hitTex = cache.get(url)
        if (hitTex) { mat.map = hitTex; mat.color.set(0xffffff); mat.needsUpdate = true; return }
        loader.load(url, (t) => {
          applyCover(t, w, h)
          cache.set(url, t)
          allTextures.push(t)
          mat.map = t; mat.color.set(0xffffff); mat.needsUpdate = true
        })
      }
      const list = work.gallery?.length ? work.gallery : [work.image]
      let idx = 0
      show(list[0])
      if (list.length > 1) {
        timers.push(window.setInterval(() => {
          idx = (idx + 1) % list.length
          show(list[idx])
        }, 2500))
      }
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
      mesh.position.set(x, y, -(8 + i * GAP))
      mesh.rotation.set(rx, ry, 0)
      mesh.userData = { id: work.id, title: work.title }
      scene.add(mesh)
      return mesh
    })

    let active = -1

    const mouse = new THREE.Vector2(9, 9)
    const ray = new THREE.Raycaster()
    const hit = () => { ray.setFromCamera(mouse, camera); return ray.intersectObjects(plates)[0]?.object }
    const point = (e: PointerEvent) => {
      mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
      tip.current!.style.transform = `translate(${e.clientX + 14}px, ${e.clientY - 12}px)`
    }
    const click = (e: PointerEvent) => { point(e); const o = hit(); if (o) latest.current.onOpen(o.userData.id) }
    addEventListener('pointermove', point)
    renderer.domElement.addEventListener('click', click as EventListener)

    const resize = () => {
      camera.aspect = innerWidth / innerHeight
      camera.fov = camera.aspect < 1 ? 92 : 70
      camera.updateProjectionMatrix()
      renderer.setSize(innerWidth, innerHeight)
    }
    addEventListener('resize', resize); resize()

    const bg = new THREE.Color()
    const tick = () => {
      const box = section.current!.getBoundingClientRect()
      if (box.bottom < 0 || box.top > innerHeight) { tip.current!.textContent = ''; return }
      const progress = progressRef.current
      const { dark } = latest.current
      bg.set(dark ? '#050507' : '#f3f3f1')
      scene.background = bg
      scene.fog = new THREE.Fog(bg, 10, 42)
      lineMat.color.set(dark ? '#ffffff' : '#15151a')
      const target = -progress * (works.length - 1) * GAP
      camera.position.z = still ? target : THREE.MathUtils.lerp(camera.position.z, target, 0.09)
      if (!still) {
        camera.rotation.y = THREE.MathUtils.lerp(camera.rotation.y, mouse.x > 1 ? 0 : -mouse.x * 0.09, 0.05)
        camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, mouse.y > 1 ? 0 : mouse.y * 0.05, 0.05)
      }
      const i = Math.round(progress * (works.length - 1))
      if (i !== active) { active = i; setCurrent(i) }
      const over = latest.current.paused || box.top > 1 || box.bottom < innerHeight - 1 ? undefined : hit()
      renderer.domElement.style.cursor = over ? 'pointer' : ''
      tip.current!.textContent = over ? `Open ${over.userData.title}` : ''
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)

    return () => {
      timers.forEach((id) => clearInterval(id))
      gsap.ticker.remove(tick); removeEventListener('pointermove', point); removeEventListener('resize', resize)
      allTextures.forEach((t) => t.dispose())
      plates.forEach((p) => { p.material.dispose(); p.geometry.dispose() })
      grid.dispose(); lineMat.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  const w = works[current]
  return (
    <section ref={section} id="work" style={{ height: `${works.length * 100}vh` }} aria-label="Projects">
      <div className="stick">
        <div ref={host} className="absolute inset-0" aria-hidden="true" />
        <Link to={`/work/${w.id}`} className="caption" key={w.id}>
          <small>{String(current + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}</small>
          <strong>{w.title}</strong>
          <small>{w.category}</small>
        </Link>
        <div className="rail">
          {works.map((x, i) => (
            <button key={x.id} onClick={() => scrollToWork(i)} aria-label={`Go to ${x.title}`} aria-current={i === current}>
              <span>{x.category}</span><i />
            </button>
          ))}
        </div>
      </div>
      <div ref={tip} className="tip" />
    </section>
  )
}
