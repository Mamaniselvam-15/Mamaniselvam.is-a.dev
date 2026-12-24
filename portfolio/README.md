# Mamani Selvam R: portfolio

Next.js (App Router, static export), TypeScript, Tailwind CSS base, GSAP ScrollTrigger.

## Run it
Requires Node.js 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000

Production: `npm run build` writes the static site to `out/`. `npm run preview` serves it.
The zip already contains a built `out/`, so `npm run preview` works straight away (it downloads `serve` on first use).

## Edit
- All text and links: `data/content.ts`
- Résumé: add `public/resume.pdf`, then rebuild. The buttons change from "Request Résumé" to "Download Résumé".
- LinkedIn: set `profile.linkedin` in `data/content.ts`.
- Photo: `public/Photo.png` is the supplied file, unmodified. Images are served without optimisation on purpose.

## Scroll sequence (`components/motion.ts`)
The hero is pinned and scrubbed, so scrolling up reverses it.

| Progress | What happens |
|---|---|
| 0–15% | Name, photo and introduction |
| 15–35% | Text moves away, photo frame centres |
| 35–58% | Photo frame moves aside, drawn laptop arrives |
| 58–75% | Photo leaves, laptop centres |
| 75–95% | Push into the laptop screen |
| 95–100% | "From curiosity to code. From ideas to impact." |

Reduced motion, very short screens (such as landscape phones) and no-JavaScript visitors get a normal stacked layout.

## Before publishing
- Confirm the email address and the domain, then add the canonical URL in `app/layout.tsx`.
- Replace the project workflow illustrations with real screenshots if you have them.
