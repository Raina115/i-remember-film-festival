import { bySlug, type Film } from "@/data/films";
import TheLastDance from "./films/TheLastDance";
import Coco from "./films/Coco";
import SongOfThePhoenix from "./films/SongOfThePhoenix";
import SevenDaysInHeaven from "./films/SevenDaysInHeaven";
import Homegoings from "./films/Homegoings";

/**
 * LEVEL 03 — individual film pages.
 * Same design system (type scale, captions, slots, next-room footer) but five different layouts.
 * Add a new film: add it to src/data/films.ts and register a layout here.
 */
const layouts: Record<string, (p: { film: Film }) => React.JSX.Element> = {
  "the-last-dance": TheLastDance,
  coco: Coco,
  "song-of-the-phoenix": SongOfThePhoenix,
  "seven-days-in-heaven": SevenDaysInHeaven,
  homegoings: Homegoings,
};

export default function FilmPage({ slug }: { slug: string }) {
  const film = bySlug(slug);
  const Layout = layouts[slug];
  if (!film || !Layout) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black text-white">
        <p className="f-serif text-4xl italic">This room does not exist.</p>
        <a href="#/collection" className="label u-link">Return to the collection</a>
      </div>
    );
  }
  return <Layout film={film} />;
}
