# IT Meet 2026

The IT Meet 2026 landing page. A Vite + React single-page app with Tailwind CSS v4. It has one landing page (`/`) and one placeholder route per event (for example `/empowerher`, `/weshieldcyber`).

## Stack

- [React 19](https://react.dev/) with TypeScript
- [Vite 8](https://vite.dev/) (dev server + build)
- [Tailwind CSS 4](https://tailwindcss.com/docs) via the official [`@tailwindcss/vite`](https://tailwindcss.com/docs/installation/using-vite) plugin
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Glisse](https://glisse.dev/) glass components
- [Glimm](https://glimm.dev/) for WebGL page transitions
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR       |
| `npm run build`   | Type-check and build for production      |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Lint the project with Oxlint             |

## Project structure

```
src/
  App.tsx             # Route switch (home / event pages), page transitions, page shell
  main.tsx            # React entry point
  index.css           # Tailwind import, Lexend font, theme colors, dark-mode rules
  pages/
    <Event>.tsx        # One "Coming soon..." page for each event route
  sections/
    Hero.tsx          # Title, stickers, countdown
    About.tsx         # About text and highlight pills
    Legacy.tsx        # Past-edition numbers
    Events.tsx        # Glass folder event cards
    Sponsors.tsx      # Sponsor badges
    Faq.tsx           # Glass accordion FAQ
    Footer.tsx        # Footer wrapper and theme toggle
  components/
    Nav.tsx           # Top glass nav
    LoadingScreen.tsx # First-load screen
    StickerPeel.*     # Peelable sticker (WebGL)
    ui/               # Shared UI: sheen pills, folders, footer, badges...
  lib/
    events.ts         # Event list and its route paths
    navigation.ts     # In-app route switch without a router
    smooth-scroll.ts  # Lenis setup and scroll helpers
    utils.ts          # cn() class helper
public/
  fonts/              # Self-hosted Lexend font
  stickers/           # CTA sticker images
  *.webp / *.svg      # Stickers, mascot, logo, favicon
vite.config.ts        # Vite plugins (React, Tailwind) and the @ alias
```

## Page transitions

Every view change runs through Glimm: first load to the landing page, landing to an event page, event page back to landing, and browser back/forward. The band uses the site palette (navy `#192e3a`, white, mint `#24e077`, sky `#459ad5`) and spans the full viewport edge to edge, with a gentle curve (`curve: 0.16`, `span: 1`). The settings live in `src/App.tsx` (`PALETTE`, `SWEEP`). Reduced-motion users and browsers without WebGL switch views without the sweep.

## Theme

The site loads in light mode by default. The footer toggle switches between light (`.bright` on `<html>`) and dark. The automatic device-theme code is kept but disabled: set `FOLLOW_DEVICE_THEME` to `true` in `src/sections/Footer.tsx` and uncomment the inline script in `index.html` to turn it on.

## Styling

Tailwind is imported in `src/index.css`. Utility classes are detected automatically across all source files, so no `tailwind.config.js` is needed. The font is Lexend, self-hosted from `public/fonts/lexend-latin.woff2`.
