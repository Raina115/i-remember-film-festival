import { useEffect, useState } from "react";
import { films } from "@/data/films";
import { trailer } from "@/config/media";
import { slotPath, slotRepoPath } from "@/components/ImageSlot";

function useFound(src: string) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setOk(true);
    i.onerror = () => setOk(false);
    i.src = src;
  }, [src]);
  return ok;
}

function Row({ src, repo, note }: { src: string; repo: string; note: string }) {
  const ok = useFound(src);
  return (
    <div className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-t border-white/10 py-2 sm:grid-cols-[5rem_1fr_16rem]">
      <span className="label" style={{ color: ok ? "#8fd18f" : ok === false ? "#e2662b" : "#888" }}>
        {ok ? "Found" : ok === false ? "Missing" : "…"}
      </span>
      <span className="f-mono text-[0.72rem] text-white/85">{repo}</span>
      <span className="hidden text-[0.8rem] text-white/50 sm:block">{note}</span>
    </div>
  );
}

/** Studio tool (#/assets): which files the site expects and which are installed. */
export default function Assets() {
  return (
    <div className="page-in min-h-screen bg-[#0b0a09] px-5 py-10 text-[#efe9dd] sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex justify-between">
          <p className="label text-white/55">Studio — asset checklist</p>
          <a href="#/" className="label u-link">Home →</a>
        </div>
        <h1 className="f-serif display mt-6 text-5xl font-light italic sm:text-6xl">Every image, one place</h1>
        <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-white/65">
          Drop a file with the exact name into the listed folder, rebuild, and the placeholder is replaced automatically.
          File names and aspect ratios are defined in <span className="f-mono text-white">src/data/films.ts</span>; trailer paths in{" "}
          <span className="f-mono text-white">src/config/media.ts</span>.
        </p>

        <h2 className="label mt-12 text-[#e2662b]">Festival trailer</h2>
        <div className="mt-3">
          <Row src={trailer.poster} repo={trailer.poster.replace("./", "public/")} note="Poster · 16:9 · ≥1920×1080" />
          <Row src={trailer.mp4} repo={trailer.mp4.replace("./", "public/")} note="MP4 (H.264/AAC) — checked as video on the Home page" />
        </div>

        {films.map((f) => (
          <div key={f.slug}>
            <h2 className="label mt-12 text-[#e2662b]">
              {f.no} — {f.title}
            </h2>
            <div className="mt-3">
              <Row src={slotPath(f, f.poster)} repo={slotRepoPath(f, f.poster)} note="Poster · 2:3 (wheel + homepage)" />
              {f.slots.map((s) => (
                <Row key={s.id} src={slotPath(f, s)} repo={slotRepoPath(f, s)} note={`${s.title} · ${s.ratio.replace(/ /g, "")}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
