# Advene Culture website
A scroll-driven 3D gallery. React, TypeScript, Vite, Tailwind CSS, Three.js, GSAP ScrollTrigger, Lenis, React Router, Lucide.

## Run (Node 20+)
    npm install
    npm run dev        # also downloads your photos into public/img
    npm run build && npm run preview
    npm run typecheck && npm run lint

**Important:** commit `public/img` before replacing your current Vercel site. The photos are downloaded from that site and will no longer be there afterwards.

## Structure and editing
- Page order: hero, about, who we are, motion showcase, project gallery, flyer carousel, clients, footer (`src/App.tsx`)
- `src/sections/`: the scroll-driven sections. `src/components/reactbits/`: FlexCarousel, ProfileCard, CardSwap from reactbits.dev
- Real client names go in `clients`, flyer files in `flyers` (both in `src/data/site.ts`)
- `src/components/Lamp.tsx` and `spotlight.ts`: swinging lamp, pull chain and smoky light
- Team members are in `crew` in `src/data/site.ts`
- `src/components/Hero.tsx`: hero text layout, the moving letter wall (`LETTERS`, speed, size) and the scroll opening. Letters without a font on the device are skipped.
- `src/data/site.ts`: all text, projects, services, links and image paths
- `src/styles/index.css`: colours, type, layout
- `src/components/Corridor.tsx`: 3D tunnel, scroll camera, picture placement (`GAP`, `spots`)
- `src/pages/Panels.tsx`: project, index, about, contact and 404 views, with GSAP entrances
- Images go in `public/img`. No environment variables are needed.

## Deploy
Push to a new GitHub repository, then import it in Vercel (preset: Vite, output: `dist`). `vercel.json` handles page refreshes.

## Known limitations
- The contact form opens WhatsApp. It assumes the number is +91 9923200206.
- The project view's fly-in approximates the reference; it does not start from the picture's exact 3D position.
- No custom dot cursor. Adding a project also means adding it to `public/sitemap.xml` and `scripts/fetch-assets.mjs` if it is on the old site.
