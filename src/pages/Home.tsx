import { films } from "@/data/films";
import { Poster } from "@/components/Poster";
import { Reveal } from "@/components/Reveal";
import { Trailer } from "@/components/Trailer";
import { bilibili } from "@/config/media";

/**
 * LEVEL 01 — HOMEPAGE · Option A "Editorial Cover" (recommended, now live)
 * An opening magazine cover → curatorial note on ivory → the trailer → the way in.
 */

const letters = "REMEMBER".split("");
// five cover strips: left %, top %, width vw, height vh, delay
const STRIPS = [
  { l: 30, t: 15, w: 11, h: 31, d: 1.1 },
  { l: 43, t: 21, w: 14, h: 34, d: 1.35 },
  { l: 59, t: 12, w: 9, h: 25, d: 1.6 },
  { l: 70, t: 18, w: 13, h: 33, d: 1.85 },
  { l: 85, t: 30, w: 9.5, h: 26, d: 2.1 },
];
const themes = [
  "Funeral rituals & cultural traditions",
  "The living and the deceased",
  "Family memory & ancestral remembrance",
  "Music & cultural heritage",
  "Grief, reconciliation & saying goodbye",
  "Community, identity & collective remembrance",
];

export default function Home() {
  return (
    <div className="page-in bg-[#0b0a09] text-[#ece6da]">
      {/* ───────────── COVER ───────────── */}
      <section className="relative isolate min-h-[100svh] overflow-hidden" style={{ minHeight: "max(100svh, 640px)" }}>
        {/* huge ghosted "I" */}
        <span
          aria-hidden
          className="f-serif slow-fade pointer-events-none absolute select-none italic leading-none"
          style={{
            left: "-3vw",
            top: "-9vw",
            fontSize: "min(62vw, 105vh)",
            color: "rgba(236,230,218,0.07)",
            animationDelay: "0.2s",
          }}
        >
          I
        </span>

        {/* film strips — carefully integrated stills (posters appear here once supplied) */}
        <div className="absolute inset-0 z-0 hidden sm:block">
          {STRIPS.map((s, i) => (
            <div
              key={i}
              className="slow-fade absolute"
              style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}vw`, height: `${s.h}vh`, animationDelay: `${s.d}s` }}
            >
              <div className="h-full w-full overflow-hidden" style={{ containerType: "inline-size" }}>
                <Poster film={films[i]} className="saturate-[0.85]" />
                <div className="absolute inset-0 bg-black/25" />
              </div>
              <p className="label mt-2 !text-[0.55rem] text-white/45">
                {films[i].no} — {films[i].year}
              </p>
            </div>
          ))}
        </div>
        {/* mobile: three strips */}
        <div className="absolute inset-0 z-0 sm:hidden">
          {[0, 2, 4].map((n, i) => (
            <div
              key={n}
              className="slow-fade absolute"
              style={{ left: `${[8, 42, 68][i]}%`, top: `${[16, 25, 14][i]}%`, width: `${[30, 24, 26][i]}vw`, height: `${[26, 20, 24][i]}vh`, animationDelay: `${1 + i * 0.3}s` }}
            >
              <div className="h-full w-full overflow-hidden" style={{ containerType: "inline-size" }}>
                <Poster film={films[n]} />
                <div className="absolute inset-0 bg-black/25" />
              </div>
            </div>
          ))}
        </div>

        {/* masthead */}
        <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 px-5 pt-5 sm:px-10 sm:pt-7">
          <p className="label max-w-[15rem] text-white/60 sm:max-w-[20rem]">Death marks an ending. Remembrance creates a connection that continues beyond it.
</p>
          <a href="#/collection" className="label u-link whitespace-nowrap text-white">
            Enter the exhibition →
          </a>
        </header>

        {/* title */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-[2.2vw] pb-[7vh] sm:pb-[6vh]">
          <p className="rise label mb-[2.2vh] pl-[0.6vw] text-white/70" style={{ animationDelay: "0.9s" }}>
            This is a student project <span className="mx-2 opacity-40"></span> 
          </p>
          <h1 className="f-serif m-0 flex w-full items-baseline justify-between font-light leading-[0.82]" style={{ fontSize: "min(17.4vw, 30vh * 1.75)" }}>
            <span className="rise mr-[1.2vw] font-light italic text-[#e2662b]" style={{ animationDelay: "0.3s", fontSize: "0.86em" }}>
              I
            </span>
            {letters.map((c, i) => (
              <span key={i} className="rise" style={{ animationDelay: `${0.45 + i * 0.09}s` }}>
                {c}
              </span>
            ))}
          </h1>
          <p className="rise f-serif mt-[2.2vh] max-w-xl pl-[0.6vw] text-lg italic leading-snug text-white/65 sm:text-xl" style={{ animationDelay: "1.6s" }}>
            A Film Festival on Death, Rituals and Remembrance
          </p>
        </div>

        <div className="label absolute bottom-[3vh] right-5 z-20 hidden text-white/40 sm:block" style={{ writingMode: "vertical-rl" }}>
          Scroll ↓
        </div>
      </section>

      {/* ───────────── CURATORIAL NOTE ───────────── */}
      <section className="relative bg-[#ece6da] px-5 py-24 text-[#13110e] sm:px-10 sm:py-36">
        <div className="mx-auto grid max-w-[1500px] gap-y-14 sm:grid-cols-12 sm:gap-x-10">
          <Reveal className="sm:col-span-2">
            <p className="label text-[#13110e]/60">Curatorial note</p>
            <p className="f-serif mt-2 text-6xl italic leading-none text-[#e2662b]">i.</p>
          </Reveal>

          <div className="sm:col-span-7 sm:col-start-3">
            <Reveal>
              <p className="f-serif display text-[2rem] font-light leading-[1.12] sm:text-[3.4rem]">
                It is not death that a man should fear, but he or she should fear never beginning to live.
                
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 max-w-xl sm:ml-[18%]">
              <p className="text-[0.98rem] leading-[1.75] text-[#13110e]/80">
                This film festival through five films from different cultures and traditions, I REMEMBER explores the rituals, memories and human
                relationships that shape the way we say goodbye and facing the turth of death.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="sm:col-span-3 sm:col-start-10 sm:pt-16">
            <p className="label mb-4 text-[#13110e]/55">What this festival focus on</p>
            <ol className="space-y-2.5">
              {themes.map((t, i) => (
                <li key={t} className="flex gap-3 border-t border-[#13110e]/15 pt-2.5">
                  <span className="f-mono text-[0.62rem] text-[#13110e]/45">{String(i + 1).padStart(2, "0")}</span>
                  <span className="f-serif text-[1.08rem] leading-tight">{t}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

      </section>

      {/* ───────────── TRAILER ───────────── */}
      <section className="relative overflow-hidden bg-[#0b0a09] px-5 py-24 sm:px-10 sm:py-36">
        <span
          aria-hidden
          className="f-serif pointer-events-none absolute -bottom-[0.18em] left-[-0.03em] select-none whitespace-nowrap italic leading-none text-white/[0.035]"
          style={{ fontSize: "28vw" }}
        >
          I remember
        </span>
        <div className="relative mx-auto grid max-w-[1500px] gap-y-8 sm:grid-cols-12 sm:gap-x-10">
          <Reveal className="sm:col-span-3 sm:pt-2">
            <p className="label text-white/55">The screening</p>
            <h2 className="f-serif display mt-3 text-5xl font-light italic leading-[0.95] sm:text-7xl">
              The
              <br />
              trailer
            </h2>
            <p className="f-serif mt-6 max-w-[16rem] text-lg italic leading-snug text-white/60">
              Minutes with five ways of saying goodbye. Click to begin an immersive experience.
            </p>
            {bilibili.bvid && (
              <p className="label mt-8 max-w-[16rem] border-l-2 border-[#f08a4b] pl-3 text-[#f08a4b]">
                Click to play on Bilibili · Adjust quality
              </p>
            )}
          </Reveal>
          <Reveal variant="rv-fade" className="sm:col-span-9" delay={0.1}>
            <div className="shadow-[0_50px_120px_-40px_rgba(0,0,0,1)]">
              <Trailer tone="ember" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="label text-white/45">Festival trailer</p>
              <p className="label text-white/45">I Remember — 5 films</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── THE WAY IN ───────────── */}
      <section className="relative bg-[#0b0a09] px-5 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-y-10 border-t border-white/15 pt-10 sm:grid-cols-12 sm:gap-x-10">
            <Reveal className="sm:col-span-3">
              <p className="label text-white/55">The exhibition</p>
            </Reveal>
            <ul className="sm:col-span-6">
              {films.map((f, i) => (
                <Reveal key={f.slug} delay={i * 0.07}>
                  <li className="flex items-baseline justify-between gap-6 border-b border-white/10 py-3.5">
                    <span className="flex items-baseline gap-5">
                      <span className="f-mono text-[0.62rem] text-white/40">{f.no}</span>
                      <span className="f-serif text-2xl leading-tight text-white/90 sm:text-4xl">{f.title}</span>
                    </span>
                    <span className="label hidden text-white/40 sm:block">
                      {f.year} · {f.country.split(" · ")[0]}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal className="sm:col-span-3 sm:pt-2" delay={0.2}>
              <a href="#/collection" className="group block">
                <span className="f-serif display block text-4xl italic leading-[1.02] transition-transform duration-700 group-hover:translate-x-2 sm:text-5xl">
                  Enter the
                  <br />
                  five-film
                  <br />
                  collection
                </span>
                <span className="label mt-5 inline-block text-[#e2662b]">Walk in →</span>
              </a>
            </Reveal>
          </div>
        </div>
        <footer className="mx-auto mt-24 flex max-w-[1500px] flex-wrap items-center justify-between gap-4 text-white/35">
          <p className="label">I Remember — A film festival on death, rituals and remembrance</p>
          <p className="label">Film stills and posters © their respective rights holders</p>
        </footer>
      </section>
    </div>
  );
}
