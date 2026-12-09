# Asset guide

The site is static: drop files into `public/`, run `npm run build`. No code changes needed.

## Festival trailer

- `public/media/festival-trailer.mp4` (H.264 / AAC) — required
- `public/media/festival-trailer.webm` — optional second source
- `public/images/festival-trailer-poster.jpg` — poster, 16:9, replaceable independently of the video

To rename files, edit the 3 strings in `src/config/media.ts`. There is intentionally **no upload button**: this is a static site with no backend, so an upload UI could not persist anything.

## Film images (7 slots + poster per film)

Each film has `poster.jpg` (2:3), plus its art-directed editorial slots. Most films use seven slots; Song of the Phoenix uses six. Open `#/assets` in the running site for a live found/missing checklist. Slot definitions (file names, ratios, briefs, captions) live in `src/data/films.ts`.

Use official stills / promotional material you have the rights to. Nothing is fabricated: until a file exists, a labelled placeholder is shown.

### the-last-dance

| File | Aspect ratio |
|---|---|
| `public/images/films/the-last-dance/poster.jpg` | 2/3 |
| `public/images/films/the-last-dance/01-opening-hung-hom-night.jpg` | 16/9 |
| `public/images/films/the-last-dance/02-parlour-interior.jpg` | 3/4 |
| `public/images/films/the-last-dance/03-master-man-portrait.jpg` | 4/5 |
| `public/images/films/the-last-dance/04-breaking-hells-gate.jpg` | 21/9 |
| `public/images/films/the-last-dance/05-detail-paper-offerings.jpg` | 1/1 |
| `public/images/films/the-last-dance/06-quiet-corridor.jpg` | 2/3 |
| `public/images/films/the-last-dance/07-closing-procession.jpg` | 16/9 |

### coco

| File | Aspect ratio |
|---|---|
| `public/images/films/coco/poster.jpg` | 2/3 |
| `public/images/films/coco/01-opening-marigold-bridge.jpg` | 3/2 |
| `public/images/films/coco/02-ofrenda-photographs.jpg` | 4/5 |
| `public/images/films/coco/03-santa-cecilia.jpg` | 1/1 |
| `public/images/films/coco/04-land-of-the-dead-city.jpg` | 16/9 |
| `public/images/films/coco/05-detail-guitar-photo.jpg` | 4/5 |
| `public/images/films/coco/06-candles-and-petals.jpg` | 2/3 |
| `public/images/films/coco/07-closing-family-table.jpg` | 16/9 |

### song-of-the-phoenix

| File | Aspect ratio |
|---|---|
| `public/images/films/song-of-the-phoenix/poster.jpg` | 2/3 |
| `public/images/films/song-of-the-phoenix/01-opening-loess-landscape.jpg` | 2.35/1 |
| `public/images/films/song-of-the-phoenix/02-master-jiao-portrait.jpg` | 3/5 |
| `public/images/films/song-of-the-phoenix/03-apprentice-practice.jpg` | 4/5 |
| `public/images/films/song-of-the-phoenix/04-ensemble-procession.jpg` | 16/9 |
| `public/images/films/song-of-the-phoenix/06-wheat-and-wind.jpg` | 3/4 |
| `public/images/films/song-of-the-phoenix/07-closing-tombstone-song.jpg` | 2.35/1 |

### seven-days-in-heaven

| File | Aspect ratio |
|---|---|
| `public/images/films/seven-days-in-heaven/poster.jpg` | 2/3 |
| `public/images/films/seven-days-in-heaven/01-opening-coloured-room.jpg` | 4/3 |
| `public/images/films/seven-days-in-heaven/02-funeral-tent.jpg` | 4/5 |
| `public/images/films/seven-days-in-heaven/03-mei-and-brother.jpg` | 1/1 |
| `public/images/films/seven-days-in-heaven/04-ritual-and-chanters.jpg` | 16/9 |
| `public/images/films/seven-days-in-heaven/05-detail-paper-money.jpg` | 3/4 |
| `public/images/films/seven-days-in-heaven/06-blue-memory.jpg` | 2/3 |
| `public/images/films/seven-days-in-heaven/07-closing-airport.jpg` | 3/2 |

### homegoings

| File | Aspect ratio |
|---|---|
| `public/images/films/homegoings/poster.jpg` | 2/3 |
| `public/images/films/homegoings/01-opening-isaiah-owens.jpg` | 4/5 |
| `public/images/films/homegoings/02-procession-harlem.jpg` | 3/2 |
| `public/images/films/homegoings/03-family-mourners.jpg` | 4/5 |
| `public/images/films/homegoings/04-funeral-home-interior.jpg` | 16/9 |
| `public/images/films/homegoings/05-archival-photograph.jpg` | 1/1 |
| `public/images/films/homegoings/06-gospel-and-faith.jpg` | 2/3 |
| `public/images/films/homegoings/07-closing-homegoing.jpg` | 3/2 |

