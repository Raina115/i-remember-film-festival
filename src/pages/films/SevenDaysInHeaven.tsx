import type { ReactNode } from "react";
import type { Film } from "@/data/films";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Credits, FilmChrome } from "@/components/film/FilmParts";

/**
 * SEVEN DAYS IN HEAVEN — expressive · irregular · intimate · subtly playful
 * The seven image slots ARE the seven days. The palette follows the film's coloured-light
 * strategy: hospital/priest's-room red-orange, Mei's melancholy memory blue, the yellow-green
 * of Taiwanese summer heat, and the white of mourning hemp. Layout is deliberately a little
 * off-true: tilted frames, uneven offsets, colour blocks that don't quite line up.
 */
const C = { red: "#d83a2b", orange: "#e98a1f", blue: "#2f64a8", lime: "#c7cf3f", ink: "#1b1713", hemp: "#efe8d8" };

function Day({ n, color, text = "#fff", className = "", rot = -4 }: { n: number; color: string; text?: string; className?: string; rot?: number }) {
  return (
    <span
      className={`ff-seven absolute z-10 px-2.5 py-1 text-[0.72rem] font-extrabold uppercase tracking-[0.14em] ${className}`}
      style={{ background: color, color: text, transform: `rotate(${rot}deg)` }}
    >
      Day {n}
    </span>
  );
}

function Framed({ children, rot = 0, className = "" }: { children: ReactNode; rot?: number; className?: string }) {
  return (
    <div className={className} style={{ transform: `rotate(${rot}deg)` }}>
      {children}
    </div>
  );
}

const Cap = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`ff-seven-i mt-2 text-lg italic leading-tight ${className}`}>{children}</p>
);

export default function SevenDaysInHeaven({ film }: { film: Film }) {
  const [op, sa, sb, cx, dt, at, cl] = film.slots;

  return (
    <FilmChrome film={film}>
      {/* DAY 1 — OPENING in the red room */}
      <header className="relative overflow-hidden px-5 pb-16 pt-24 sm:px-10 sm:pb-28 sm:pt-28">
        <div className="absolute -right-[8%] top-0 h-[78%] w-[62%]" style={{ background: C.red, transform: "rotate(2deg)" }} />
        <div className="absolute bottom-[8%] left-[-4%] h-24 w-[34%]" style={{ background: C.orange, transform: "rotate(-3deg)" }} />

        <div className="relative mx-auto max-w-[1500px]">
          <h1 className="ff-seven m-0 font-extrabold leading-[0.84] tracking-[-0.045em]" style={{ fontSize: "min(15.5vw, 25vh * 1.4)" }}>
            <span className="rise block" style={{ animationDelay: "0.2s", transform: "rotate(-2deg)" }}>
              Seven
            </span>
            <span className="rise block pl-[8vw]" style={{ animationDelay: "0.4s", color: C.red, transform: "rotate(1.5deg)" }}>
              Days
            </span>
            <span className="rise ff-seven-i block pb-[0.1em] pl-[2vw] font-normal italic tracking-[-0.02em]" style={{ animationDelay: "0.6s", color: C.blue, transform: "rotate(-1deg)", fontSize: "0.9em" }}>
              in Heaven
            </span>
          </h1>

          <div className="relative mt-10 sm:-mt-[30vw] sm:ml-[57%]">
            <Day n={1} color={C.ink} className="-left-3 -top-3" />
            <Framed rot={-1.4}>
              <ImageSlot film={film} slot={op} index={1} reveal={false} />
            </Framed>
            <Cap>{op.caption}</Cap>
          </div>

          <p className="label mt-10 max-w-[20rem]">Taiwan · 2010 · Dir. Wang Yu-lin &amp; Essay Liu · 父後七日</p>
        </div>
      </header>

      {/* intro */}
      <section className="px-5 pb-24 sm:px-10 sm:pb-40">
        <div className="mx-auto grid max-w-[1500px] gap-y-14 sm:grid-cols-12 sm:gap-x-8">
          <Reveal className="sm:col-span-6 sm:col-start-2">
            <p className="ff-seven-i text-[1.7rem] leading-[1.28] sm:text-[2.5rem]">{film.intro}</p>
          </Reveal>

          {/* DAY 2 */}
          <div className="relative w-[70%] sm:col-span-4 sm:col-start-1 sm:mt-10 sm:w-full">
            <Day n={2} color={C.orange} className="-right-3 top-6" rot={5} />
            <Framed rot={-2.2}>
              <ImageSlot film={film} slot={sa} index={2} />
            </Framed>
            <Cap>{sa.caption}</Cap>
          </div>

          {/* DAY 3 */}
          <div className="relative ml-auto w-[58%] sm:col-span-3 sm:col-start-8 sm:-mt-24 sm:w-full">
            <Day n={3} color={C.blue} className="-left-4 -top-4" rot={-6} />
            <Framed rot={2.4}>
              <ImageSlot film={film} slot={sb} index={3} />
            </Framed>
            <Cap className="text-right">{sb.caption}</Cap>
          </div>

          <p className="ff-seven self-end text-[2rem] font-extrabold leading-[0.95] tracking-[-0.03em] sm:col-span-3 sm:col-start-10 sm:text-[3rem]" style={{ color: C.red, transform: "rotate(-2deg)" }}>
            “{film.pull}”
          </p>
        </div>
      </section>

      {/* DAY 4 — ceremony, orange block */}
      <section className="relative px-5 py-20 sm:px-10 sm:py-32" style={{ background: C.orange }}>
        <div className="mx-auto grid max-w-[1500px] items-end gap-y-8 sm:grid-cols-12 sm:gap-x-8">
          <div className="relative sm:col-span-8">
            <Day n={4} color={C.ink} className="-left-2 -top-4" />
            <Framed rot={0.8}>
              <ImageSlot film={film} slot={cx} index={4} />
            </Framed>
            <Cap>{cx.caption}</Cap>
          </div>
          <p className="ff-seven text-lg font-semibold leading-snug sm:col-span-3 sm:col-start-10 sm:text-xl">
            “Now your body is completely healed—no wounds, no scars, no illness, no lingering afflictions—just as it was when you were young and ready to go out and strive.”
          </p>
        </div>
      </section>

      {/* DAY 5 — detail + reflection on lime */}
      <section className="px-5 py-24 sm:px-10 sm:py-40">
        <div className="mx-auto grid items-center gap-y-12 sm:grid-cols-12 sm:gap-x-8">
          <div className="relative w-[52%] sm:col-span-3 sm:col-start-2 sm:w-full">
            <div className="absolute inset-0" style={{ background: C.lime, transform: "translate(-14px, 16px) rotate(-3deg)" }} />
            <Day n={5} color={C.red} className="-right-3 -top-3" rot={7} />
            <Framed rot={1.5} className="relative">
              <ImageSlot film={film} slot={dt} index={5} quiet />
            </Framed>
            <Cap>{dt.caption}</Cap>
          </div>
          <Reveal className="sm:col-span-6 sm:col-start-6">
            <p className="ff-seven display text-[2.1rem] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[4.2rem]">{film.reflection}</p>
          </Reveal>
        </div>
      </section>

      {/* DAY 6 — blue memory */}
      <section className="relative px-5 py-20 sm:px-10 sm:py-32" style={{ background: C.blue, color: "#fff" }}>
        <div className="mx-auto grid max-w-[1500px] items-center gap-y-10 sm:grid-cols-12 sm:gap-x-8">
          <Reveal className="order-2 sm:order-1 sm:col-span-4">
            <p className="label opacity-70">Flashback — Mei</p>
            <p className="ff-seven-i mt-3 text-[1.7rem] italic leading-tight sm:text-[2.3rem]">{film.curatorial}</p>
          </Reveal>
          <div className="relative order-1 mx-auto w-[66%] sm:order-2 sm:col-span-4 sm:col-start-6 sm:w-full">
            <Day n={6} color="#fff" text={C.blue} className="-left-3 top-8" rot={-5} />
            <Framed rot={-1.2}>
              <ImageSlot film={film} slot={at} index={6} />
            </Framed>
            <Cap className="text-white/80">{at.caption}</Cap>
          </div>
          <Credits film={film} className="order-3 text-white sm:col-span-3 sm:col-start-10 sm:self-end" />
        </div>
      </section>

      {/* DAY 7 — closing */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-10 sm:py-40">
        <div className="absolute bottom-0 left-0 h-[60%] w-[46%]" style={{ background: C.red, transform: "skewY(-3deg) translateY(10%)" }} />
        <div className="relative mx-auto grid max-w-[1500px] gap-y-8 sm:grid-cols-12">
          <div className="relative sm:col-span-8 sm:col-start-3">
            <Day n={7} color={C.ink} className="-left-3 -top-4" rot={-3} />
            <Framed rot={1}>
              <ImageSlot film={film} slot={cl} index={7} />
            </Framed>
            <Cap>{cl.caption} — grief arrives after the seven days.</Cap>
          </div>
        </div>
      </section>
    </FilmChrome>
  );
}
