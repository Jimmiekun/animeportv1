# Anime developer portfolio: Phase 1

Next.js 16 + TypeScript + Tailwind CSS 4. GSAP ScrollTrigger is used in two places only (pinned project track, hero portrait fade) and is loaded lazily.

**Phase 1 contains:** shared foundation, gateway, finished **Ayanokoji** experience, and themed placeholder routes for **Megumi**, **Aizen** and **Maki**. **Phase 2 update:** **Megumi** (Shadow panels), **Aizen** (Quiet editorial) and **Maki** (Raw grid) are now finished experiences too, each with artwork in the same style as Ayanokoji.

## Run on Windows (PowerShell or Command Prompt)

Requires Node.js 20.9 or newer (`node -v` to check; get the LTS from https://nodejs.org).

```bat
cd path\to\anime-portfolio
npm install
npm run dev
```

Open http://localhost:3000

Production check (recommended before deploying):

```bat
npm run build
npm run start
```

Other commands:

```bat
npm run typecheck
```

If a power cut interrupts `npm install`, delete the `node_modules` folder and run it again.

## Where to edit

| What | File |
|---|---|
| Name, tagline, about, skills, links, projects | `src/content/portfolio.ts` (the one content file) |
| Colors and fonts per character | `src/content/themes.ts` |
| Ayanokoji layout | `src/components/layouts/AyanokojiLayout.tsx` |
| Megumi layout | `src/components/layouts/MegumiLayout.tsx` |
| Aizen layout | `src/components/layouts/AizenLayout.tsx` |
| Maki layout | `src/components/layouts/MakiLayout.tsx` |
| Fallback layout | `src/components/layouts/ComingSoonLayout.tsx` |
| Which layout each route uses | `src/app/[character]/page.tsx` |

**Optional content:** leave `profile.availability` empty to omit its row. Empty contact or project URLs are not displayed. GitHub is absent until a verified URL is configured.

**Adding a real project:** put a 16:10 screenshot in `public/images/projects/`, then fill in the entry in `portfolio.ts` (`screenshot: "/images/projects/name.webp"`, `liveUrl`, `sourceUrl`, `status`). Until project details are available, the three cards use an intentional “In development” presentation and abstract crimson artwork.

## Structure

```
assets/originals/<name>/      untouched source images (not served)
public/images/<name>/         optimized WebP used by the site
public/images/projects/       project screenshots + in-development.svg
src/app/                      routes: / (gateway), /[character], template (fade-in), layout
src/components/shared/        ThemeScope, ThemeSwitcher, PortraitStage, MaskedHeading (+ImageText),
                              Reveal, HorizontalTrack, ProjectCard, GatewayPanel
src/components/layouts/       one layout per character
src/content/                  portfolio.ts, themes.ts
src/hooks/  src/lib/          media queries, in-view, lazy GSAP loader, navigation veil
```

## Image mapping

| Character | Used for | Files |
|---|---|---|
| Ayanokoji | Hero portrait + gateway sliver, "Projects" letter fill, About plate | `public/images/ayanokoji/gaze-portrait-1600.webp`, `gaze-portrait-900.webp`, `eye-1800.webp`, `mask-720.webp` |
| Megumi | Hero portrait + gateway sliver, "Projects" letter fill, About plate | `public/images/megumi/shadow-portrait-1600.webp`, `shadow-portrait-900.webp`, `eye-1400.webp`, `plate-800.webp` |
| Aizen | Hero portrait + gateway sliver, "Projects" letter fill, About plate | `public/images/aizen/portrait-1600.webp`, `portrait-900.webp`, `still-1024.webp`, `plate-900.webp` |
| Maki | Hero portrait + gateway sliver, "Projects" letter fill, About plate | `public/images/maki/portrait-1600.webp`, `portrait-900.webp`, `eye-1400.webp`, `plate-900.webp` |

Image rights and the audit are recorded in `ASSET_SOURCES.md`. **Read it before deploying publicly.** The Megumi, Aizen and Maki images come from public Zerochan pages; artists and licences are unverified.

## Adding the next character (Phase 2)

1. Add images under `assets/originals/<name>/` and optimized copies under `public/images/<name>/`.
2. Create `src/components/layouts/<Name>Layout.tsx` using the shared components with a different arrangement.
3. In `src/app/[character]/page.tsx`, add a `case` returning it, and set `status: "ready"` in `themes.ts`.

## Performance and accessibility notes

- Reveals use IntersectionObserver and CSS, not scroll listeners.
- The only continuous scroll work is the pinned project track (wide screens, motion allowed). On phones, tablets and when "reduce motion" is on, projects are a native swipe row.
- `prefers-reduced-motion` disables all transitions, reveals and pinning.
- Keyboard: skip link, visible focus rings, switcher marks the current page, tabbing to an off-screen project card scrolls the pinned track to it.
- Without JavaScript, content is visible (no hidden text).
