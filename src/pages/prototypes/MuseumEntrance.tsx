import { useEffect, useState } from "react";
import { films } from "@/data/films";
import { Poster } from "@/components/Poster";
import { Trailer } from "@/components/Trailer";

/**
 * HOMEPAGE PROTOTYPE B — "Museum Entrance"
 * A dark gallery where the five posters hang on an arc; minimal exhibition signage;
 * the trailer is a small screening window under the arc.
 */
export default function MuseumEntrance() {
  const [vw, setVw] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const on = () => setVw({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const mobile = vw.w < 720;
  const ph = mobile ? vw.h * 0.2 : Math.min(vw.h * 0.42, vw.w * 0.2);
  const pw = (ph * 2) / 3;
  const R = vw.w * 1.1;
  const step = (pw * (mobile ? 1.05 : 1.45)) / R;
  const cx = vw.w / 2;
  const cy = vw.h * (mobile ? 0.3 : 0.37) + R;
  const tilt = [-1.2, 0.9, 0, -0.8, 1.3];
  const scale = [0.92, 0.98, 1.1, 0.96, 0.9];

  return (
    <div className="page-in relative min-h-[100svh] overflow-hidden bg-[#070605] text-[#efe9dd]" style={{ minHeight: "max(100svh, 640px)" }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(45% 50% at 50% 30%, rgba(226,102,43,0.12), transparent 70%)" }} />

      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-7">
        <p className="f-serif text-lg italic tracking-wide sm:text-xl">I Remember</p>
        <a href="#/collection" className="label u-link text-white/80">
          Enter the exhibition →
        </a>
      </header>

      {films.map((f, i) => {
        const th = (i - 2) * step + [0.01, -0.015, 0, 0.012, -0.008][i];
        const x = cx + R * Math.sin(th);
        const y = cy - R * Math.cos(th);
        return (
          <a
            key={f.slug}
            href="#/collection"
            className="poster-wrap slow-fade absolute left-0 top-0 block"
            style={{
              width: pw,
              height: ph,
              marginLeft: -pw / 2,
              marginTop: -ph / 2,
              transform: `translate3d(${x}px, ${y}px, 0) rotate(${(th * 180) / Math.PI + tilt[i]}deg) scale(${scale[i]})`,
              animationDelay: `${0.6 + i * 0.45}s`,
              containerType: "inline-size",
              ["--dim" as string]: i === 2 ? 0 : 0.35,
            }}
          >
            <div className="poster-inner relative h-full w-full shadow-[0_40px_80px_-30px_#000]">
              <Poster film={f} />
              <div className="dim pointer-events-none absolute inset-0 bg-black" />
              <div className="poster-cap pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 text-white">
                <p className="label !text-[0.55rem]">
                  {f.no} · {f.title}
                </p>
              </div>
            </div>
          </a>
        );
      })}

      {/* signage */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: `${mobile ? 40 : 56}%` }}>
        <h1 className="f-serif display text-[2.4rem] font-light tracking-[0.32em] sm:text-6xl">I REMEMBER</h1>
        <p className="label mt-2 text-white/55">A Film Festival on Death, Rituals and Remembrance</p>
      </div>

      {/* screening window */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-5 pb-6">
        <div className="w-[min(78vw,34rem)] sm:w-[min(32vw,30rem)]">
          <Trailer tone="ember" />
        </div>
        <p className="label mt-3 text-white/40">Five films hang in the dark. Step inside.</p>
      </div>
    </div>
  );
}
