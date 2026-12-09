import type { Film } from "@/data/films";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Cap, Credits, FilmChrome } from "@/components/film/FilmParts";

/**
 * THE LAST DANCE — restrained · architectural · ritualistic · contemplative
 * Ink black, tungsten amber, a single ember accent (the fire of "breaking hell's gate").
 * Hairline grid + index rail = the geometry of a funeral parlour / Hung Hom shopfronts.
 * Deliberately NOT red-and-gold.
 */
export default function TheLastDance({ film }: { film: Film }) {
  const [op, sa, sb, cx, dt, at, cl] = film.slots;
  const t = film.theme;
  const rule = "border-[#ece6da]/15";

  return (
    <FilmChrome film={film}>
      {/* vertical hairlines — architectural grid */}
      <div className="pointer-events-none absolute inset-y-0 left-[8.33%] hidden w-px bg-[#ece6da]/[0.07] lg:block" />
      <div className="pointer-events-none absolute inset-y-0 right-[8.33%] hidden w-px bg-[#ece6da]/[0.07] lg:block" />

      {/* 01 — OPENING */}
      <header className="relative">
        <ImageSlot film={film} slot={op} index={1} reveal={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211915] via-transparent to-[#211915]/50" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-10 sm:pb-14">
          <p className="rise label mb-4 text-[#ece6da]/70" style={{ animationDelay: "0.4s" }}>
            Hong Kong · 2024 · Dir. Anselm Chan
          </p>
          <h1
            className="rise ff-ld display font-light uppercase"
            style={{ fontSize: "min(10.2vw, 15vh * 1.9)", letterSpacing: "0.07em", lineHeight: 0.95, animationDelay: "0.6s" }}
          >
            The Last
            <br />
            <span className="ml-[0.6em]">Dance</span>
          </h1>
        </div>
        <p
          className="label absolute right-5 top-[20%] hidden text-[#ece6da]/55 sm:block"
          style={{ writingMode: "vertical-rl", letterSpacing: "0.5em" }}
        >
          破·地狱
        </p>
        <Cap n={1} className="absolute right-5 bottom-3 hidden !text-[#ece6da]/50 sm:block sm:right-10">
          {op.caption}
        </Cap>
      </header>

      {/* 02/03 — EDITORIAL SPREAD */}
      <section className="relative px-5 py-24 sm:px-10 sm:py-40">
        <div className="mx-auto grid max-w-[1500px] gap-y-14 sm:grid-cols-12 sm:gap-x-10">
          <div className="sm:col-span-4">
            <Reveal>
              <p className="label" style={{ color: t.accent }}>
                i — The film
              </p>
              <p className="ff-ld mt-5 text-[1.45rem] font-light leading-[1.35] sm:text-[1.7rem]">{film.intro}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-12 hidden sm:block">
              <Credits film={film} className="text-[#ece6da]" />
            </Reveal>
          </div>
          <div className="sm:col-span-4 sm:col-start-6">
            <ImageSlot film={film} slot={sa} index={2} delay={0.1} />
            <Cap n={2}>{sa.caption}</Cap>
          </div>
          <div className="sm:col-span-3 sm:col-start-10 sm:mt-72 sm:w-[125%]">
            <ImageSlot film={film} slot={sb} index={3} delay={0.2} />
            <Cap n={3}>{sb.caption}</Cap>
          </div>
        </div>
      </section>

      {/* 04 — CONTEXT: the fire */}
      <section className="relative">
        <ImageSlot film={film} slot={cx} index={4} />
        <div className="mx-auto grid max-w-[1500px] gap-4 px-5 pt-3 sm:grid-cols-12 sm:px-10 sm:pt-4">
          <Cap n={4} className="sm:col-span-4">{cx.caption}</Cap>
          <p className="ff-ld text-2xl italic leading-snug sm:col-span-5 sm:col-start-7 sm:text-4xl" style={{ color: t.accent }}>
            “{film.pull}”
          </p>
        </div>
        <p className="label mx-auto mt-6 max-w-[1500px] px-5 opacity-50 sm:px-10">
          Breaking hell's gate — a Taoist rite listed on Hong Kong's Intangible Cultural Heritage Inventory.
        </p>
      </section>

      {/* 05 — DETAIL + reflection in generous negative space */}
      <section className="relative px-5 py-28 sm:px-10 sm:py-52">
        <div className="mx-auto grid max-w-[1500px] items-end gap-y-14 sm:grid-cols-12 sm:gap-x-10">
          <Reveal className="sm:col-span-6 sm:col-start-2">
            <p className="label opacity-60">ii — Reflection</p>
            <p className="ff-ld display mt-5 text-[1.45rem] font-light leading-[1.28] sm:text-[2.25rem]">{film.reflection}</p>
          </Reveal>
          <div className="w-[62%] sm:col-span-2 sm:col-start-10 sm:w-full">
            <ImageSlot film={film} slot={dt} index={5} quiet />
            <Cap n={5}>{dt.caption}</Cap>
          </div>
        </div>
      </section>

      {/* 06 — ATMOSPHERE */}
      <section className={`relative border-t px-5 py-24 sm:px-10 sm:py-40 ${rule}`}>
        <div className="mx-auto grid max-w-[1500px] gap-y-10 sm:grid-cols-12 sm:gap-x-10">
          <div className="sm:col-span-2">
            <p className="label opacity-50">22.3028° N<br />114.1830° E</p>
            <p className="label mt-3 opacity-50">Hung Hom</p>
          </div>
          <div className="mx-auto w-[70%] sm:col-span-4 sm:col-start-5 sm:w-full">
            <ImageSlot film={film} slot={at} index={6} />
            <Cap n={6}>{at.caption}</Cap>
          </div>
          <div className="sm:col-span-3 sm:col-start-10 sm:self-end">
            <p className="ff-ld text-lg italic leading-snug opacity-80">{film.curatorial}</p>
          </div>
        </div>
      </section>

      {/* 07 — CLOSING */}
      <section className="relative">
        <ImageSlot film={film} slot={cl} index={7} />
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-6 px-5 py-6 sm:px-10">
          <Cap n={7} className="!mt-0">{cl.caption}</Cap>
          <Credits film={film} className="w-full sm:hidden" />
        </div>
      </section>
    </FilmChrome>
  );
}
