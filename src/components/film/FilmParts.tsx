import type { CSSProperties, ReactNode } from "react";
import { films, type Film } from "@/data/films";
import { Poster } from "@/components/Poster";

/**
 * Shared frame for every film page: discreet fixed navigation (blends with any background),
 * and a "next room" doorway at the end painted in the next film's own palette.
 * Everything else about a film page is art-directed individually in its own layout file.
 */
export function FilmChrome({ film, children }: { film: Film; children: ReactNode }) {
  const i = films.findIndex((f) => f.slug === film.slug);
  const next = films[(i + 1) % films.length];
  const prev = films[(i - 1 + films.length) % films.length];
  const t = film.theme;
  const nt = next.theme;

  return (
    <div className="page-in relative" style={{ background: t.bg, color: t.fg }}>
      <nav
        className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-5 text-white sm:px-10 sm:pt-6"
        style={{ mixBlendMode: "difference" }}
      >
        <a href="#/collection" className="label u-link">
          ← Collection
        </a>
        <a href="#/" className="f-serif hidden text-lg italic tracking-wide sm:block">
          I Remember
        </a>
        <span className="label">
          {film.no} / 05
        </span>
      </nav>

      {children}

      {/* next room */}
      <footer>
        <a
          href={`#/film/${next.slug}`}
          className="group relative block overflow-hidden px-5 py-20 sm:px-10 sm:py-28"
          style={{ background: nt.bg, color: nt.fg }}
        >
          <div className="mx-auto grid max-w-[1500px] items-end gap-8 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <p className="label opacity-60">Next room — {next.no}</p>
              <p
                className={`display mt-3 text-[2.8rem] leading-[0.98] transition-transform duration-[900ms] group-hover:translate-x-3 sm:text-[6.5rem] ${nt.fontClass}`}
                style={{
                  fontWeight: next.slug === "seven-days-in-heaven" ? 800 : 300,
                  fontStyle: next.slug === "coco" || next.slug === "song-of-the-phoenix" ? "italic" : "normal",
                  textTransform: next.slug === "the-last-dance" ? "uppercase" : "none",
                  letterSpacing: next.slug === "the-last-dance" ? "0.06em" : "-0.02em",
                  color: nt.fg,
                }}
              >
                {next.title}
              </p>
              <p className="label mt-3 opacity-70">
                {next.year} — {next.country}
              </p>
            </div>
            <div className="hidden w-full max-w-[12rem] justify-self-end sm:col-span-3 sm:col-start-10 sm:block">
              <div className="aspect-[2/3] w-full opacity-90 transition-transform duration-[1200ms] group-hover:scale-[1.03]" style={{ containerType: "inline-size" }}>
                <Poster film={next} />
              </div>
            </div>
          </div>
        </a>
        <div
          className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10"
          style={{ background: nt.bg, color: nt.fg, borderTop: `1px solid ${nt.fg}22` }}
        >
          <a href={`#/film/${prev.slug}`} className="label u-link opacity-80">
            ← Previous: {prev.title}
          </a>
          <a href="#/collection" className="label u-link opacity-80">
            Return to the collection
          </a>
        </div>
      </footer>
    </div>
  );
}

/** Minimal credits as an archival list */
export function Credits({ film, className = "", style, cols = 1 }: { film: Film; className?: string; style?: CSSProperties; cols?: 1 | 2 }) {
  return (
    <dl className={`${cols === 2 ? "sm:columns-2 sm:gap-10" : ""} ${className}`} style={style}>
      {film.credits.map(([k, v]) => (
        <div key={k} className="flex break-inside-avoid gap-4 border-t border-current/15 py-2" style={{ borderColor: "color-mix(in srgb, currentColor 18%, transparent)" }}>
          <dt className="label w-28 shrink-0 opacity-55">{k}</dt>
          <dd className="text-[0.85rem] leading-snug opacity-90">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Small exhibition caption: "04 — Breaking hell's gate" */
export function Cap({ n, children, className = "", style }: { n: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <p className={`label mt-2.5 opacity-60 ${className}`} style={style}>
      <span className="mr-2 opacity-70">{String(n).padStart(2, "0")}</span>
      {children}
    </p>
  );
}

/** Rhythm motif — vertical bars of varying height (used by Song of the Phoenix) */
export function Rhythm({ color, count = 48, height = 56, className = "" }: { color: string; count?: number; height?: number; className?: string }) {
  const seq = [0.35, 0.8, 0.5, 1, 0.25, 0.65, 0.9, 0.4, 0.7, 0.3];
  return (
    <div className={`flex items-end justify-between ${className}`} style={{ height }} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ width: 1.5, height: `${seq[(i * 7) % seq.length] * 100}%`, background: color, opacity: 0.75 }} />
      ))}
    </div>
  );
}
