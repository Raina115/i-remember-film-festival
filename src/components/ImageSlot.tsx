import { useState, type CSSProperties } from "react";
import { filmImageBase } from "@/config/media";
import type { Film, Slot } from "@/data/films";
import { Reveal } from "./Reveal";

export const slotPath = (film: Film, slot: Slot) => `${filmImageBase}/${film.slug}/${slot.file}`;
export const slotRepoPath = (film: Film, slot: Slot) => `public/images/films/${film.slug}/${slot.file}`;

const hash = (str: string) => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * One art-directed image position.
 * - If the real image exists in public/images/films/<slug>/<file> it is shown.
 * - Otherwise a labelled placeholder (descriptive file name + aspect ratio + brief) is shown.
 */
export function ImageSlot({
  film,
  slot,
  index,
  className = "",
  style,
  delay = 0,
  fit = "cover",
  position = "center",
  quiet = false,
  reveal = true,
  tone,
}: {
  film: Film;
  slot: Slot;
  /** 1-based slot number shown on the placeholder */
  index?: number;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  fit?: "cover" | "contain";
  position?: string;
  /** hide long brief on tiny slots */
  quiet?: boolean;
  reveal?: boolean;
  tone?: [string, string, string];
}) {
  const src = slotPath(film, slot);
  const [ok, setOk] = useState<boolean | null>(null);

  const h = hash(film.slug + slot.id);
  const [c1, c2, c3] = tone ?? film.theme.ph;
  const ang = 20 + (h % 300);
  const px = 20 + (h % 60);
  const py = 15 + ((h >> 3) % 70);

  const body = (
    <div
      className={`slot group relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: slot.ratio, ...style }}
      data-slot={slot.id}
      data-file={slot.file}
    >
      <div className="slot-img absolute inset-0">
        {ok !== false && (
          <img
            src={src}
            alt={slot.caption ?? slot.title}
            loading={index === 1 ? "eager" : "lazy"}
            fetchPriority={index === 1 ? "high" : "auto"}
            decoding="async"
            onLoad={() => setOk(true)}
            onError={() => setOk(false)}
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ok ? "opacity-100" : "opacity-0"}`}
            style={{ objectFit: fit, objectPosition: position }}
            draggable={false}
          />
        )}
        {ok !== true && (
          <div
            className="relative h-full w-full"
            style={{
              background: `radial-gradient(120% 90% at ${px}% ${py}%, ${c3} 0%, transparent 62%), linear-gradient(${ang}deg, ${c1}, ${c2})`,
            }}
          >
            {/* crop-frame diagonals suggest "image goes here" */}
            <svg className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="none" viewBox="0 0 100 100">
              <line x1="0" y1="0" x2="100" y2="100" stroke="#fff" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="#fff" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white/90 sm:p-4">
              <p className="label !text-[0.58rem] opacity-80">
                Image slot {index ? String(index).padStart(2, "0") : ""} · {slot.ratio.replace(/ /g, "")}
              </p>
              <p className="f-mono mt-1 break-all text-[0.62rem] leading-snug tracking-wide text-white">{slot.file}</p>
              {!quiet && <p className="mt-1.5 hidden text-[0.72rem] leading-snug text-white/75 sm:block">{slot.brief}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return reveal ? (
    <Reveal variant="rv-mask" delay={delay}>
      {body}
    </Reveal>
  ) : (
    body
  );
}
