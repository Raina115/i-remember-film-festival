# I REMEMBER — A Film Festival on Death, Rituals and Remembrance

React + Vite + Tailwind v4, built to a single `dist/index.html`. Hash routing, no backend.

| Level | Route | File |
|---|---|---|
| 01 Homepage (Editorial Cover) | `#/` | `src/pages/Home.tsx` |
| 02 Circular film exhibition | `#/collection` | `src/pages/Collection.tsx` |
| 03 Film pages (×5, individual layouts) | `#/film/<slug>` | `src/pages/films/*.tsx` |
| Studio: homepage prototypes | `#/prototypes`, `#/prototype/a`, `#/prototype/b` | `src/pages/prototypes/` |
| Studio: asset checklist | `#/assets` | `src/pages/Assets.tsx` |

## Replace content
- **All film copy, palettes, credits, image slots:** `src/data/films.ts`
- **Trailer + poster paths:** `src/config/media.ts` → files in `public/media/` and `public/images/`
- **Image placeholders:** drop the exact file name into `public/images/films/<slug>/` — see `docs/ASSETS.md` and `#/assets`.
- **Art direction & research:** `docs/ART_DIRECTION.md`

```
npm run dev      # develop
npm run build    # → dist/index.html
```
