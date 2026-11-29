# Ashoka Bake House & Rest — website concept

React + Vite + TypeScript + Tailwind + Framer Motion. Static; GitHub Pages base `/ashoka-bake-house-rest/`.

## Run
```
npm install   # creates package-lock.json — commit it
npm run dev
npm run typecheck
npm run build
```

## Edit
- `src/config.ts`: business details, WhatsApp number (empty = button hidden), optional email, gallery, categories, occasions.
- Real photos: put files in `public/images/`, set `photo: 'images/name.webp'` on the item. Otherwise original SVG illustrations show.
- Logo: replace `public/logo.svg`, `public/logo-light.svg` (for dark backgrounds) and `public/favicon.svg`. The logo is a concept, not an approved brand mark.

## Enquiries
No backend. With a WhatsApp number set, the form opens WhatsApp; else with an email set, it opens the mail app; else it says nothing was sent, copies the text and points to the phone number. No success is ever claimed falsely.

## Deploy
Repo `ashoka-bake-house-rest` → Settings → Pages → Source: GitHub Actions. Push to `main`.
