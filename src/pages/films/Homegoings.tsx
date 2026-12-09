import type { Film } from "@/data/films";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Cap, Credits, FilmChrome } from "@/components/film/FilmParts";

/**
 * HOMEGOINGS — documentary · human-centred · editorial
 * Pure black, white serif, vast negative space, images at different scales and heights.
 * One accent only: "Redd" red — from the film's subject who plans her funeral down to the
 * exact shade. Written for the Homegoings-site qualities the brief admires, not a copy of it.
 */
export default function Homegoings({ film }: { film: Film }) {
  const [op, sa, sb, cx, dt, at, cl] = film.slots;
  const t = film.theme;

  return (
    <FilmChrome film={film}>
      {/* 01 — OPENING */}
      <header className="relative">
        <ImageSlot film={film} slot={op} index={1} reveal={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-10 sm:pb-14">
          <p className="rise label mb-4 opacity-70" style={{ animationDelay: "0.4s" }}>
            Documentary · Harlem · 2013
          </p>
          <h1
            className="rise ff-home display m-0 font-light leading-[0.88] tracking-[-0.035em]"
            style={{ fontSize: "min(13.8vw, 20vh * 1.55)", animationDelay: "0.6s", paddingBottom: "0.12em" }}
          >
            home
            <br />
            <span className="ml-[0.55em] italic">goings</span>
          </h1>
          <p className="ff-home mt-6 max-w-sm text-lg font-light italic leading-snug opacity-70">
            Directed by Christine Turner
          </p>
        </div>
        <Cap n={1} className="absolute bottom-3 right-5 hidden !text-white/50 sm:block sm:right-10">
          {op.caption}
        </Cap>
      </header>

      {/* intro, asymmetrical spread */}
      <section className="px-5 pb-28 sm:px-10 sm:pb-56">
        <div className="mx-auto grid max-w-[1500px] gap-y-16 sm:grid-cols-12 sm:gap-x-8">
          <div className="sm:col-span-7">
            <ImageSlot film={film} slot={sa} index={2} />
            <Cap n={2}>{sa.caption}</Cap>
          </div>
          <Reveal className="sm:col-span-3 sm:col-start-9 sm:pt-[6vw]">
            <div className="mb-6 h-px w-10" style={{ background: t.accent }} />
            <p className="ff-home text-[1.15rem] font-light leading-[1.65] sm:text-[1.2rem]">{film.intro}</p>
          </Reveal>
          <div className="ml-auto w-[54%] sm:col-span-3 sm:col-start-3 sm:mt-[14vw] sm:w-full">
            <ImageSlot film={film} slot={sb} index={3} />
            <Cap n={3}>{sb.caption}</Cap>
          </div>
        </div>
      </section>

      {/* big quote — negative space */}
      <section className="px-5 pb-28 sm:px-10 sm:pb-56">
        <Reveal className="mx-auto max-w-[1500px]">
          <p className="ff-home display max-w-[16ch] text-[2.6rem] font-light italic leading-[1.02] tracking-[-0.02em] sm:ml-[28%] sm:text-[6.4rem]">
            “{film.pull}”
          </p>
          <p className="label mt-8 opacity-50 sm:ml-[28%]">Isaiah Owens, funeral director</p>
        </Reveal>
      </section>

      {/* 04 — context */}
      <section className="px-5 pb-28 sm:px-10 sm:pb-56">
        <div className="mx-auto max-w-[1500px]">
          <div className="sm:ml-auto sm:w-[72%]">
            <ImageSlot film={film} slot={cx} index={4} />
            <div className="mt-2.5 flex flex-wrap justify-between gap-3">
              <Cap n={4} className="!mt-0">{cx.caption}</Cap>
              <p className="label" style={{ color: t.accent }}>
                “Where beauty softens your grief”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — archival detail + reflection */}
      <section className="px-5 pb-28 sm:px-10 sm:pb-56">
        <div className="mx-auto grid max-w-[1500px] items-end gap-y-12 sm:grid-cols-12 sm:gap-x-8">
          <div className="w-[56%] sm:col-span-3 sm:col-start-2 sm:w-full">
            <p className="label mb-3" style={{ color: t.accent }}>
              Archival photograph
            </p>
            <ImageSlot film={film} slot={dt} index={5} quiet />
            <Cap n={5}>{dt.caption}</Cap>
          </div>
          <Reveal className="sm:col-span-5 sm:col-start-7">
            <p className="ff-home display max-w-[52rem] text-[1.25rem] font-light leading-[1.55] tracking-[-0.01em] sm:text-[1.8rem]">{film.reflection}</p>
            <p className="ff-home mt-8 max-w-md text-lg italic leading-snug opacity-65">{film.curatorial}</p>
          </Reveal>
        </div>
      </section>

      {/* 06 — atmosphere: tall portrait, lots of black */}
      <section className="px-5 pb-36 sm:px-10 sm:pb-72">
        <div className="mx-auto grid max-w-[1500px] gap-y-10 sm:grid-cols-12 sm:gap-x-8">
          <div className="sm:col-span-3 sm:self-end">
            <Credits film={film} />
          </div>
          <div className="mx-auto w-[72%] sm:col-span-4 sm:col-start-7 sm:w-full">
            <ImageSlot film={film} slot={at} index={6} />
            <Cap n={6}>{at.caption}</Cap>
          </div>
        </div>
      </section>

      {/* 07 — closing */}
      <section className="px-5 pb-32 sm:px-10 sm:pb-52">
        <div className="mx-auto max-w-[1500px]">
          <div className="sm:w-[62%]">
            <ImageSlot film={film} slot={cl} index={7} />
            <Cap n={7}>{cl.caption}</Cap>
          </div>
          <p className="ff-home mt-12 text-2xl font-light italic sm:ml-[62%] sm:mt-[-6vw] sm:max-w-[14ch] sm:pl-8 sm:text-[2.2rem] sm:leading-tight" style={{ color: t.accent }}>
            A sad, good time.
          </p>
        </div>
      </section>
    </FilmChrome>
  );
}
