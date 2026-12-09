import type { ReactNode } from "react";
import type { Film } from "@/data/films";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Cap, Credits, FilmChrome } from "@/components/film/FilmParts";

/**
 * COCO — warm · expressive · layered · intimate
 * Two worlds: the candle-lit living world (dusk, warm browns) melts into the Land of the Dead
 * (violet night, magenta, marigold glow). Images sit on offset colour "plates" — a stepped,
 * layered architecture rather than a children's-film look.
 */
function Plate({ children, color, dx = 14, dy = 14, className = "" }: { children: ReactNode; color: string; dx?: number; dy?: number; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0" style={{ background: color, transform: `translate(${dx}px, ${dy}px)`, opacity: 0.9 }} />
      <div className="relative">{children}</div>
    </div>
  );
}

const petals = (
  <div className="flex items-center gap-2.5" aria-hidden>
    {Array.from({ length: 14 }, (_, i) => (
      <span key={i} className="block rounded-full" style={{ width: 4 + (i % 4) * 2, height: 4 + (i % 4) * 2, background: i % 3 ? "#f6a313" : "#e0307a", opacity: 0.9 }} />
    ))}
  </div>
);

export default function Coco({ film }: { film: Film }) {
  const [op, sa, sb, cx, dt, at, cl] = film.slots;
  const t = film.theme;

  return (
    <FilmChrome film={film}>
      {/* ───── THE LIVING WORLD ───── */}
      <div style={{ background: "linear-gradient(180deg, #2b1309 0%, #3a1a0c 38%, #2a1030 78%, #170a2a 100%)" }}>
        <header className="relative px-5 pb-10 pt-24 sm:px-10 sm:pt-28">
          <p className="label rise" style={{ color: t.accent, animationDelay: "0.2s" }}>
            I — The living world
          </p>
          <div className="relative mx-auto mt-4 max-w-[1500px]">
            <div className="sm:ml-[18%]">
              <Plate color="#8a2a12" dx={18} dy={18}>
                <ImageSlot film={film} slot={op} index={1} reveal={false} />
              </Plate>
              <Cap n={1}>{op.caption}</Cap>
            </div>
            <h1
              className="ff-coco rise pointer-events-none absolute -bottom-[0.12em] left-[-0.02em] z-10 m-0 whitespace-nowrap font-light italic leading-[0.82]"
              style={{ fontSize: "min(31vw, 50vh)", color: t.accent, mixBlendMode: "normal", animationDelay: "0.5s", textShadow: "0 0 80px rgba(246,163,19,0.25)" }}
            >
              Coco
            </h1>
          </div>
          <div className="mx-auto mt-28 flex max-w-[1500px] flex-wrap justify-between gap-6 sm:mt-36">
            <p className="label opacity-70">2017 · Dir. Lee Unkrich · Co-dir. Adrian Molina</p>
            <p className="label opacity-70">Santa Cecilia → The Land of the Dead</p>
          </div>
        </header>

        {/* spread */}
        <section className="px-5 py-20 sm:px-10 sm:py-32">
          <div className="mx-auto grid max-w-[1500px] gap-y-14 sm:grid-cols-12 sm:gap-x-8">
            <div className="sm:col-span-5">
              <Plate color="#e0307a" dx={-14} dy={14} className="sm:mr-6">
                <ImageSlot film={film} slot={sa} index={2} />
              </Plate>
              <Cap n={2}>{sa.caption}</Cap>
            </div>
            <div className="sm:col-span-5 sm:col-start-7 sm:mt-[18vw]">
              <Reveal>
                <p className="ff-coco text-[1.35rem] font-light leading-[1.45] sm:text-[1.7rem]">{film.intro}</p>
              </Reveal>
            </div>
            <div className="w-[64%] sm:col-span-3 sm:col-start-3 sm:-mt-[10vw] sm:w-full">
              <Plate color="#f6a313" dx={12} dy={-12}>
                <ImageSlot film={film} slot={sb} index={3} />
              </Plate>
              <Cap n={3}>{sb.caption}</Cap>
            </div>
          </div>
        </section>
      </div>

      {/* ───── THE LAND OF THE DEAD ───── */}
      <div className="relative overflow-hidden" style={{ background: "radial-gradient(60% 40% at 70% 20%, #4a1466 0%, transparent 70%), #170a2a" }}>
        <p className="label px-5 pt-16 sm:px-10" style={{ color: t.accent2 }}>
          II — The Land of the Dead
        </p>

        {/* wide */}
        <section className="relative mt-8">
          <ImageSlot film={film} slot={cx} index={4} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#170a2a] via-transparent to-[#170a2a]/30" />
          <p
            className="ff-coco absolute bottom-5 left-5 right-5 font-light italic leading-none sm:bottom-10 sm:left-10"
            style={{ fontSize: "min(9vw, 8rem)", color: "#fbefd9" }}
          >
            {film.pull}
          </p>
          <Cap n={4} className="absolute right-5 top-3 !text-white/60 sm:right-10">{cx.caption}</Cap>
        </section>

        {/* detail + reflection */}
        <section className="px-5 py-24 sm:px-10 sm:py-40">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-14 sm:mb-24">{petals}</div>
            <div className="grid items-start gap-y-12 sm:grid-cols-12 sm:gap-x-8">
              <Reveal className="sm:col-span-6">
                <p className="ff-coco display text-[2rem] font-light italic leading-[1.1] sm:text-[3.6rem]">{film.reflection}</p>
                <p className="ff-coco mt-8 max-w-sm text-lg italic opacity-70">{film.curatorial}</p>
              </Reveal>
              <div className="w-[60%] sm:col-span-3 sm:col-start-8 sm:mt-24 sm:w-full">
                <Plate color="#e0307a" dx={12} dy={12}>
                  <ImageSlot film={film} slot={dt} index={5} quiet />
                </Plate>
                <Cap n={5}>{dt.caption}</Cap>
              </div>
            </div>
          </div>
        </section>

        {/* atmosphere */}
        <section className="px-5 pb-24 sm:px-10 sm:pb-40">
          <div className="mx-auto grid max-w-[1500px] gap-y-10 sm:grid-cols-12 sm:gap-x-8">
            <div className="mx-auto w-[72%] sm:col-span-4 sm:col-start-5 sm:w-full">
              <ImageSlot film={film} slot={at} index={6} />
              <Cap n={6}>{at.caption}</Cap>
            </div>
            <Credits film={film} className="sm:col-span-3 sm:col-start-10 sm:self-end" />
          </div>
        </section>

        {/* closing */}
        <section className="px-5 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto max-w-[1500px] sm:w-[84%]">
            <Plate color="#f6a313" dx={18} dy={18}>
              <ImageSlot film={film} slot={cl} index={7} />
            </Plate>
            <Cap n={7}>{cl.caption}</Cap>
          </div>
        </section>
      </div>
    </FilmChrome>
  );
}
