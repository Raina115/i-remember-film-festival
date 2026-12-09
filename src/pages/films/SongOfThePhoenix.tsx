import type { Film } from "@/data/films";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Cap, Credits, FilmChrome, Rhythm } from "@/components/film/FilmParts";

/**
 * SONG OF THE PHOENIX — earthy · poetic · rhythmic · textured
 * Loess ochre and dark earth. The film is 2.35:1 widescreen, so the panoramic crops are
 * honoured. The only motif is rhythm: bars of varying height, like a phrase of suona notes —
 * no calligraphy, no ornament.
 */
export default function SongOfThePhoenix({ film }: { film: Film }) {
  const [op, sa, sb, cx, at, cl] = film.slots;
  const t = film.theme;
  const words = [
    { w: "Song", ml: "0" },
    { w: "of the", ml: "min(22vw, 18rem)" },
    { w: "Phoenix", ml: "min(7vw, 6rem)" },
  ];

  return (
    <FilmChrome film={film}>
      {/* OPENING */}
      <header className="relative px-5 pt-28 sm:px-10 sm:pt-36">
        <h1 className="ff-phoenix m-0 font-extralight italic" style={{ fontSize: "min(15vw, 24vh * 1.5)", lineHeight: 0.98 }}>
          {words.map((x, i) => (
            <span key={x.w} className="rise block pb-[0.08em]" style={{ marginLeft: x.ml, animationDelay: `${0.3 + i * 0.28}s` }}>
              {x.w}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <p className="label opacity-70">China · Shaanxi · 2013 · Dir. Wu Tianming</p>
          <p className="label opacity-50">百鸟朝凤</p>
        </div>
        <Rhythm color={t.accent} className="mt-6" height={44} count={64} />
      </header>
      <div className="mt-8">
        <ImageSlot film={film} slot={op} index={1} reveal={false} />
        <Cap n={1} className="px-5 sm:px-10">{op.caption}</Cap>
      </div>

      {/* INTRO + SPREAD */}
      <section className="px-5 py-24 sm:px-10 sm:py-40">
        <div className="mx-auto grid max-w-[1500px] gap-y-14 sm:grid-cols-12 sm:gap-x-10">
          <div className="w-[56%] sm:col-span-3 sm:w-full">
            <ImageSlot film={film} slot={sa} index={2} />
            <Cap n={2}>{sa.caption}</Cap>
          </div>
          <Reveal className="sm:col-span-4 sm:col-start-5 sm:mt-24">
            <p className="label" style={{ color: t.accent }}>
              The film
            </p>
            <p className="ff-phoenix mt-5 text-[1.3rem] font-light leading-[1.5] sm:text-[1.55rem]">{film.intro}</p>
          </Reveal>
          <div className="ml-auto w-[68%] sm:col-span-3 sm:col-start-10 sm:mt-[22vw] sm:w-full">
            <ImageSlot film={film} slot={sb} index={3} />
            <Cap n={3}>{sb.caption}</Cap>
          </div>
        </div>
      </section>

      {/* OCHRE BAND — context */}
      <section className="relative px-5 py-20 sm:px-10 sm:py-32" style={{ background: t.accent, color: "#1c140d" }}>
        <div className="mx-auto grid max-w-[1500px] items-end gap-y-10 sm:grid-cols-12 sm:gap-x-10">
          <div className="sm:col-span-8">
            <ImageSlot film={film} slot={cx} index={4} />
            <Cap n={4} className="!opacity-70">{cx.caption}</Cap>
          </div>
          <div className="sm:col-span-4">
            <p className="ff-phoenix display text-[1.9rem] font-light italic leading-[1.12] sm:text-[2.5rem]">“{film.pull}”</p>
            <p className="label mt-6 opacity-70">
              The suona is played at weddings and funerals alike. “Song of the Phoenix” is reserved for the funerals of the most respected.
            </p>
          </div>
        </div>
      </section>

      {/* ATMOSPHERE */}
      <section className="px-5 pb-24 pt-16 sm:px-10 sm:pb-44 sm:pt-24">
        <div className="mx-auto grid max-w-[1500px] gap-y-16 sm:grid-cols-12 sm:gap-x-10">
          <Credits film={film} className="order-2 sm:order-1 sm:col-span-3 sm:self-end" />
          <div className="order-1 sm:order-2 sm:col-span-8 sm:col-start-2 sm:mt-10">
            <ImageSlot film={film} slot={at} index={6} />
            <Cap n={6}>{at.caption}</Cap>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="pb-4">
        <ImageSlot film={film} slot={cl} index={7} />
        <Cap n={7} className="px-5 sm:px-10">{cl.caption}</Cap>
        <p className="ff-phoenix mx-auto mt-16 max-w-3xl px-5 text-center text-xl font-light italic opacity-80 sm:text-2xl">{film.curatorial}</p>
      </section>
      <div className="h-24" />
    </FilmChrome>
  );
}
