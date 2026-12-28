// Downloads the photos from the old site (first time only) and saves small WebP copies in public/img.
import { mkdir, access, readFile } from 'node:fs/promises'
import sharp from 'sharp'
const files = ['Hos04.AVIF', 'Dr04.JPG', 'Food02.JPG', 'Pro01.PNG', 'Peop01.AVIF', 'Ven01.AVIF', 'about-perfil-02.jpg']
const exists = (p) => access(p).then(() => true, () => false)
await mkdir('public/img', { recursive: true })
for (const f of files) {
  const out = `public/img/${f.replace(/\.\w+$/, '.webp')}`
  if (await exists(out)) continue
  try {
    let input
    if (await exists(`public/img/${f}`)) input = await readFile(`public/img/${f}`)
    else {
      const r = await fetch(`https://adveneculture.vercel.app/assets/img/${f}`)
      if (!r.ok || !r.headers.get('content-type')?.startsWith('image')) throw new Error(`HTTP ${r.status}`)
      input = Buffer.from(await r.arrayBuffer())
    }
    await sharp(input).rotate().resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(out)
    console.log('saved', out)
  } catch (e) { console.warn('MISSING', out, e.message) }
}
