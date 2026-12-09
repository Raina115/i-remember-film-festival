import { useEffect, useState, type CSSProperties } from "react";
import { filmImageBase } from "@/config/media";
import type { Film } from "@/data/films";

/**
 * Poster for the wheel and homepage. Uses public/images/films/<slug>/poster.jpg when present;
 * otherwise a typographic placeholder composed in that film's palette and type.
 * (It is a placeholder, not an invented poster — it is labelled as such.)
 */
export function Poster({ film, className = "", style }: { film: Film; className?: string; style?: CSSProperties }) {
  const src = `${filmImageBase}/${film.slug}/${film.poster.file}`;
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setOk(true);
    i.onerror = () => setOk(false);
    i.src = src;
  }, [src]);

  const [c1, c2, c3] = film.theme.ph;
  const t = film.theme;

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={style}>
      {ok ? (
        <img src={src} alt={`${film.title} — poster`} className="h-full w-full object-cover" draggable={false} />
      ) : (
        <div
          className={`relative h-full w-full ${t.fontClass}`}
          style={{
            background: `radial-gradient(90% 60% at 50% 100%, ${c3} 0%, transparent 70%), linear-gradient(170deg, ${c1}, ${c2})`,
            color: film.slug === "seven-days-in-heaven" ? "#fff" : t.fg,
          }}
        >
          <div className="absolute inset-0 flex flex-col justify-between p-[7%]">
            <div className="flex items-start justify-between">
              <span className="label !text-[0.5rem] opacity-80">{film.no}</span>
              <span className="label !text-[0.5rem] opacity-70">{film.year}</span>
            </div>
            <div>
              <h3
                className="display"
                style={{
                  fontSize: "clamp(1.4rem, 3.2cqw, 2.4rem)",
                  fontWeight: film.slug === "seven-days-in-heaven" ? 800 : 400,
                  fontStyle: film.slug === "coco" || film.slug === "song-of-the-phoenix" ? "italic" : "normal",
                  letterSpacing: film.slug === "the-last-dance" ? "0.08em" : "-0.01em",
                  textTransform: film.slug === "the-last-dance" ? "uppercase" : "none",
                  lineHeight: 0.98,
                }}
              >
                {film.title}
              </h3>
              <p className="label mt-3 !text-[0.5rem] opacity-70">Poster placeholder · {film.poster.file}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
