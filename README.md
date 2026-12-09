# Birthday site (React + Vite)

Reconstruction of the original six-section mobile birthday site. Personal photos, private messages and the song are replaced with editable placeholders.

## Run
    npm install
    npm run dev        # or: npm run build && npm run preview

## Personalise (no code changes)
- Edit `public/site.config.js` — all text, dates, captions, notes, chat messages, photo/audio paths.
- Replace files in `public/assets/photos/` and `public/assets/audio/` (or change the paths in the config).
- `public/assets/{elements,pages,frames}` are the decorative scrapbook stickers (`text1-4.png` are placeholder text slips).

## Structure
`src/App.jsx` six snap-scroll sections · `src/components/*` Showtime (countdown curtain), HeroSection, CardsSection + FlyingNotes, BookSection, SphereSection · `public/birthday.html` and `public/last.html` (sections 1 and 6, static pages loaded in iframes exactly like the original).

## Compare against the original
`node tests/cmp.mjs [w h]`, `tests/cmp2.mjs`, `tests/gate.mjs` (Playwright; need `playwright pngjs pixelmatch` installed).
