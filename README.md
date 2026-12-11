# IT Meet

A Vite + React single-page app with Tailwind CSS v4.

## Stack

- [React 19](https://react.dev/) with TypeScript
- [Vite 8](https://vite.dev/) (dev server + build)
- [Tailwind CSS 4](https://tailwindcss.com/docs) via the official [`@tailwindcss/vite`](https://tailwindcss.com/docs/installation/using-vite) plugin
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
  App.tsx      # App component
  main.tsx     # React entry point
  index.css    # Tailwind import + base theme
vite.config.ts # Vite plugins (React, Tailwind)
```

## Styling

Tailwind is imported in `src/index.css`:

```css
@import 'tailwindcss';
```

Utility classes are detected automatically across all source files, so no
`tailwind.config.js` is needed. Customize the theme with the `@theme` block in
`src/index.css`.
