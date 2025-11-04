# Harborline React Template

A minimal React template for fast demo sites (Vite + TypeScript + Tailwind + Router + Zustand).

## Quick start
```bash
npm i
npm run dev
```

## Create a new project from this template

* On GitHub, click **Use this template** → **Create a new repository**
* Or locally:

```bash
npm i -g degit
degit harborline-digital/harborline-react-template my-new-demo
cd my-new-demo && npm i && npm run dev
```

## Brand tokens

Edit `tailwind.config.js` colors and `src/index.css` root variables.

## Structure

* `layouts/RootLayout.tsx` — shared navbar/footer
* `pages/` — swap for each demo
* `routes/router.tsx` — page routing
* `store/ui.ts` — tiny global store

"Smart design. Smooth sailing."
