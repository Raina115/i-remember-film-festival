import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { films } from "@/data/films";
import { Poster } from "@/components/Poster";
import { go } from "@/lib/router";

/**
 * LEVEL 02 — THE CIRCULAR FILM EXHIBITION
 *
 * A genuine circle whose centre sits below the viewport. The five posters sit on its rim;
 * only the upper arc is visible. Motion is driven by a soft spring + inertia loop (no CSS
 * snapping): drag → fling → gradual deceleration → the nearest poster is gently brought to focus.
 * Rim resistance at both ends instead of looping, so the wheel never "teleports".
 */

let lastIndex = 2; // remembers the selected film when returning from a film page

// Slightly irregular placement so the composition never feels mechanical.
const JITTER = [0.014, -0.022, 0.0, 0.02, -0.012]; // angular offset (radians, scaled by step)
const TILT = [-1.4, 1.1, 0, -0.9, 1.6]; // extra rotation in degrees
const SCALE = [0.96, 0.92, 1.04, 0.94, 1.0];
const RADIAL = [10, -22, 0, 26, -8]; // px pushed in/out along the radius

export default function Collection() {
  const [active, setActive] = useState(lastIndex);
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [touched, setTouched] = useState(false);

  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);

  // ---------- geometry ----------
  const geo = useMemo(() => {
    const { w, h } = size;
    const mobile = w < 720;
    const ph = mobile ? Math.min(h * 0.4, (w * 0.62 * 3) / 2) : Math.min(h * 0.5, ((w * 0.3 * 3) / 2));
    const pw = (ph * 2) / 3;
    const R = mobile ? Math.max(h * 1.05, w * 1.9) : Math.max(w * 0.95, h * 1.25);
    const spacing = pw * (mobile ? 1.12 : 1.34);
    const step = spacing / R;
    const cx = w / 2;
    const cy = h * (mobile ? 0.34 : 0.4) + R;
    const anchors = films.map((_, i) => (i - 2) * step + JITTER[i] * step * 6);
    return { w, h, ph, pw, R, step, cx, cy, anchors, mobile };
  }, [size]);

  const geoRef = useRef(geo);
  geoRef.current = geo;

  // ---------- physics state ----------
  const S = useRef({
    r: 0,
    v: 0,
    target: 0,
    dragging: false,
    lastX: 0,
    lastT: 0,
    startX: 0,
    moved: 0,
    downIdx: -1,
    shown: lastIndex,
    wheelLast: 0,
    wheelLocked: false,
    ready: false,
  });

  const nearest = (angle: number) => {
    const A = geoRef.current.anchors;
    let best = 0;
    for (let i = 1; i < A.length; i++) if (Math.abs(A[i] - angle) < Math.abs(A[best] - angle)) best = i;
    return best;
  };

  const select = useCallback((i: number) => {
    const s = S.current;
    const idx = Math.max(0, Math.min(films.length - 1, i));
    s.target = geoRef.current.anchors[idx];
    s.shown = idx;
    lastIndex = idx;
    setActive(idx);
  }, []);

  // resize
  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  // when geometry changes keep the wheel on the current film
  useEffect(() => {
    const s = S.current;
    const a = geo.anchors[s.shown];
    if (!s.ready) {
      s.r = a + geo.step * 0.55; // slow reveal: the wheel eases into place
      s.target = a;
      s.ready = true;
    } else {
      s.target = a;
      s.r = a;
      s.v = 0;
    }
  }, [geo]);

  // ---------- render loop ----------
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const k = 13; // spring stiffness — low = slow & soft
    const damp = 2 * Math.sqrt(k) * 0.93; // just under critical: a breath of overshoot, no bounce

    const frame = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      const s = S.current;
      const g = geoRef.current;

      if (!s.dragging) {
        const acc = k * (s.target - s.r) - damp * s.v;
        s.v += acc * dt;
        s.r += s.v * dt;
      }

      for (let i = 0; i < films.length; i++) {
        const el = posterRefs.current[i];
        if (!el) continue;
        const th = g.anchors[i] - s.r;
        const rad = g.R + RADIAL[i];
        const x = g.cx + rad * Math.sin(th);
        const y = g.cy - rad * Math.cos(th);
        const f = Math.exp(-Math.pow(th / (g.step * 0.62), 2)); // focus 0..1
        const sc = SCALE[i] * (0.84 + 0.2 * f);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${((th * 180) / Math.PI + TILT[i]).toFixed(3)}deg) scale(${sc.toFixed(4)})`;
        el.style.zIndex = String(Math.round(f * 10));
        el.style.setProperty("--dim", (0.7 * (1 - f)).toFixed(3));
      }

      if (ringRef.current) ringRef.current.style.transform = `rotate(${(-s.r * 180) / Math.PI}deg)`;

      const near = nearest(s.dragging ? s.r : s.target);
      if (near !== s.shown) {
        s.shown = near;
        lastIndex = near;
        setActive(near);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- pointer (mouse + touch) ----------
  const release = () => {
    const s = S.current;
    const A = geoRef.current.anchors;
    const v = Math.max(-3.2, Math.min(3.2, s.v));
    const projected = s.r + v * 0.3;
    s.target = A[nearest(projected)];
    s.v = v;
  };

  const onDown = (e: React.PointerEvent) => {
    const s = S.current;
    s.dragging = true;
    s.startX = s.lastX = e.clientX;
    s.lastT = performance.now();
    s.moved = 0;
    s.v = 0;
    const t = (e.target as HTMLElement).closest("[data-i]");
    s.downIdx = t ? Number(t.getAttribute("data-i")) : -1;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const s = S.current;
    if (!s.dragging) return;
    const g = geoRef.current;
    const now = performance.now();
    const dx = e.clientX - s.lastX;
    const dtm = Math.max(1, now - s.lastT) / 1000;
    s.moved += Math.abs(dx);
    s.lastX = e.clientX;
    s.lastT = now;
    if (s.moved > 6 && !touched) setTouched(true);
    let dr = -dx / g.R;
    const lo = g.anchors[0];
    const hi = g.anchors[g.anchors.length - 1];
    if ((s.r < lo && dr < 0) || (s.r > hi && dr > 0)) dr *= 0.3; // rim resistance
    s.r += dr;
    s.v = s.v * 0.55 + (dr / dtm) * 0.45;
  };

  const onUp = () => {
    const s = S.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (s.moved < 6 && s.downIdx >= 0) {
      s.v = 0;
      if (s.downIdx === s.shown && Math.abs(s.r - geoRef.current.anchors[s.shown]) < geoRef.current.step * 0.25) {
        go(`/film/${films[s.downIdx].slug}`);
      } else {
        select(s.downIdx);
      }
    } else {
      release();
    }
  };

  // trackpad / mouse wheel: one gentle step per gesture
  const onWheel = (e: React.WheelEvent) => {
    const s = S.current;
    const now = performance.now();
    if (now - s.wheelLast > 140) s.wheelLocked = false;
    s.wheelLast = now;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (s.wheelLocked || Math.abs(d) < 4) return;
    s.wheelLocked = true;
    select(nearest(s.target) + (d > 0 ? 1 : -1));
    setTouched(true);
  };

  // keyboard
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") select(S.current.shown + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") select(S.current.shown - 1);
      else if (e.key === "Enter") go(`/film/${films[S.current.shown].slug}`);
      else if (e.key === "Escape") go("/");
      else return;
      setTouched(true);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [select]);

  const film = films[active];
  const ringR = geo.R + geo.ph * 0.78;
  const ringSize = (ringR + 60) * 2;
  const circ = 2 * Math.PI * ringR;
  const motto = "I REMEMBER   ·   A FILM FESTIVAL ON DEATH, RITUALS AND REMEMBRANCE   ·   ";
  const ringText = motto.repeat(Math.max(2, Math.round(circ / 1500)));

  return (
    <div
      className="page-in fixed inset-0 select-none overflow-hidden text-[#efe9dd]"
      style={{ background: "radial-gradient(120% 90% at 50% 20%, #17110d 0%, #0c0907 55%, #060504 100%)" }}
    >
      {/* spotlight tinted by the active film */}
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-[1800ms]"
        style={{
          background: `radial-gradient(38% 46% at 50% ${geo.mobile ? 30 : 38}%, ${film.theme.ph[2]}33 0%, transparent 70%)`,
        }}
      />

      {/* the off-canvas ring */}
      <div
        className="pointer-events-none absolute"
        style={{ left: geo.cx - ringSize / 2, top: geo.cy - ringSize / 2, width: ringSize, height: ringSize }}
      >
        <div ref={ringRef} className="h-full w-full will-change-transform" style={{ transformOrigin: "50% 50%" }}>
          <svg viewBox={`0 0 ${ringSize} ${ringSize}`} width={ringSize} height={ringSize} className="block">
            <defs>
              <path
                id="ringPath"
                d={`M ${ringSize / 2},${ringSize / 2 - ringR} a ${ringR},${ringR} 0 1,1 -0.01,0`}
              />
            </defs>
            <circle cx={ringSize / 2} cy={ringSize / 2} r={ringR} fill="none" stroke="#fff" strokeOpacity="0.1" />
            <circle cx={ringSize / 2} cy={ringSize / 2} r={geo.R - geo.ph * 0.72} fill="none" stroke="#fff" strokeOpacity="0.06" />
            <text fill="#fff" fillOpacity="0.28" fontSize="10.5" letterSpacing="4.2" fontFamily="IBM Plex Mono, monospace" dy={-14}>
              <textPath href="#ringPath" textLength={circ} lengthAdjust="spacing">
                {ringText}
              </textPath>
            </text>
            {geo.anchors.map((a, i) => (
              <g key={i} transform={`rotate(${(a * 180) / Math.PI} ${ringSize / 2} ${ringSize / 2})`}>
                <line x1={ringSize / 2} x2={ringSize / 2} y1={ringSize / 2 - ringR - 14} y2={ringSize / 2 - ringR + 14} stroke="#fff" strokeOpacity="0.35" />
                <text x={ringSize / 2} y={ringSize / 2 - ringR - 26} textAnchor="middle" fill="#fff" fillOpacity="0.5" fontSize="12" fontFamily="IBM Plex Mono, monospace" letterSpacing="3">
                  {films[i].no}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* posters on the rim */}
      <div
        className="absolute inset-0 touch-none"
        style={{ cursor: "grab" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onWheel={onWheel}
      >
        {films.map((f, i) => (
          <div
            key={f.slug}
            ref={(el) => {
              posterRefs.current[i] = el;
            }}
            data-i={i}
            className="poster-wrap slow-fade absolute left-0 top-0 will-change-transform"
            style={{
              width: geo.pw,
              height: geo.ph,
              marginLeft: -geo.pw / 2,
              marginTop: -geo.ph / 2,
              animationDelay: `${0.25 + i * 0.22}s`,
              containerType: "inline-size",
              ["--dim" as string]: 0.7,
            }}
          >
            <div
              className="poster-inner relative h-full w-full"
              style={{ boxShadow: "0 40px 90px -30px rgba(0,0,0,0.9), 0 8px 30px -10px rgba(0,0,0,0.7)" }}
            >
              <Poster film={f} />
              <div className="dim pointer-events-none absolute inset-0 bg-[#080605]" />
              {/* hover information: quiet, inside the poster edge */}
              {!geo.mobile && (
                <div className="poster-cap pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/85 to-transparent px-[7%] pb-[6%] pt-[26%] text-white">
                  <p className={`display text-[1.35rem] leading-none ${f.theme.fontClass}`}>{f.title}</p>
                  <p className="label mt-2 !text-[0.56rem] text-white/80">
                    {f.year} · {f.country.split(" · ")[0]}
                  </p>
                  <p className="f-serif mt-2 text-[0.92rem] italic leading-snug text-white/80">{f.hoverLine}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* top bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-7">
        <a href="#/" className="pointer-events-auto f-serif text-lg italic tracking-wide opacity-90 transition-opacity hover:opacity-60 sm:text-xl">
          I Remember
        </a>
        <p className="label hidden text-white/50 sm:block">The Exhibition </p>
        <a href="#/" className="pointer-events-auto label u-link text-white/70">
          Entrance
        </a>
      </header>

      {/* drag hint */}
      <p
        className={`label pointer-events-none absolute left-1/2 top-[9.5%] z-20 -translate-x-1/2 whitespace-nowrap text-center text-white/45 transition-opacity duration-1000 sm:top-[11%] ${touched ? "opacity-0" : "opacity-100"}`}
      >
        Drag, scroll or tap a poster
      </p>

      {/* active film information */}
      <section className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#060504] via-[#060504]/85 to-transparent px-5 pb-5 pt-16 sm:px-10 sm:pb-8">
        <div key={film.slug} className="rise grid items-end gap-x-10 gap-y-3 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="label text-white/55">
              No. {film.no} <span className="mx-2 opacity-50">/</span> 05
            </p>
            <h2 className={`display mt-1 text-[2.3rem] leading-[1.02] sm:text-[3.4rem] lg:text-[4.2rem] ${film.theme.fontClass}`}
              style={{
                fontWeight: film.slug === "seven-days-in-heaven" ? 700 : 400,
                fontStyle: film.slug === "coco" || film.slug === "song-of-the-phoenix" ? "italic" : "normal",
                letterSpacing: film.slug === "the-last-dance" ? "0.04em" : "-0.015em",
              }}
            >
              {film.title}
              {film.titleZh && <span className="block pt-1 align-middle text-[0.9rem] font-normal not-italic tracking-[0.3em] text-white/45 sm:text-[1rem]">{film.titleZh}</span>}
            </h2>
            <p className="label mt-1 text-white/70">
              {film.year} <span className="mx-2 opacity-40">—</span> {film.country}
              <span className="mx-2 opacity-40">—</span> Dir. {film.directors}
            </p>
          </div>
          <div className="sm:col-span-4 sm:col-start-6 sm:pl-6">
            <p className="f-serif text-[1.05rem] italic leading-snug text-white/80 sm:text-[1.2rem]">
              {film.collectionText ?? film.curatorial}
            </p>
          </div>
          <div className="flex items-center justify-between gap-6 sm:col-span-3 sm:col-start-10 sm:flex-col sm:items-end sm:justify-end sm:gap-5">
            <a href={`#/film/${film.slug}`} className="label u-link whitespace-nowrap text-white">
              Enter the film →
            </a>
            <nav className="flex items-center gap-3" aria-label="Select film">
              <button type="button" aria-label="Previous film" onClick={() => select(active - 1)} className="label px-1 text-white/60 hover:text-white disabled:opacity-20" disabled={active === 0}>
                ←
              </button>
              {films.map((f, i) => (
                <button
                  key={f.slug}
                  type="button"
                  onClick={() => select(i)}
                  className={`label px-0.5 transition-colors ${i === active ? "text-white" : "text-white/35 hover:text-white/70"}`}
                  aria-label={`Select ${f.title}`}
                >
                  {f.no}
                </button>
              ))}
              <button type="button" aria-label="Next film" onClick={() => select(active + 1)} className="label px-1 text-white/60 hover:text-white disabled:opacity-20" disabled={active === films.length - 1}>
                →
              </button>
            </nav>
          </div>
        </div>
      </section>

      <div className="grain pointer-events-none absolute inset-0" />
    </div>
  );
}
