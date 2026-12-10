import { useCallback, useEffect, useRef, useState } from "react";
import { bilibili, trailer } from "@/config/media";

/**
 * Official Festival Trailer — cinematic 16:9 frame.
 * - Poster is shown before playback (public/images/festival-trailer-poster.jpg, replaceable independently).
 * - MP4 + WebM sources (public/media/festival-trailer.mp4 / .webm).
 * - Never autoplays. Controls: play / pause, scrub, mute, fullscreen.
 * - If the video file is absent, a calm notice explains exactly where to put it.
 */
export function Trailer({ tone = "dark", className = "" }: { tone?: "dark" | "ember"; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [posterOk, setPosterOk] = useState<boolean | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [starting, setStarting] = useState(false);
  const [inView, setInView] = useState(false);
  const [biliActive, setBiliActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [missing, setMissing] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [uiVisible, setUiVisible] = useState(true);
  const hideTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const i = new Image();
    i.onload = () => setPosterOk(true);
    i.onerror = () => setPosterOk(false);
    i.src = trailer.poster;
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (v && inView && v.readyState === 0) v.load();
  }, [inView]);

  const play = useCallback(async () => {
    if (bilibili.bvid) {
      setStarting(true);
      setBiliActive(true);
      return;
    }
    const v = vid.current;
    if (!v || starting) return;
    setStarting(true);
    try {
      await v.play();
    } catch {
      setStarting(false);
      // no playable source (file not installed) or blocked
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setMissing(true);
    }
  }, [starting]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) void play();
    else v.pause();
  };

  const wake = () => {
    setUiVisible(true);
    window.clearTimeout(hideTimer.current);
    if (playing) hideTimer.current = window.setTimeout(() => setUiVisible(false), 2400);
  };

  const fullscreen = () => {
    const el = box.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void (el.requestFullscreen?.() ?? (vid.current as any)?.webkitEnterFullscreen?.());
  };

  const fmt = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
  const showPoster = !hasPlayed || missing;

  return (
    <div
      ref={box}
      className={`group relative aspect-video w-full overflow-hidden bg-black ${className}`}
      onMouseMove={wake}
      onMouseLeave={() => playing && setUiVisible(false)}
    >
      <video
        ref={vid}
        className={`absolute inset-0 h-full w-full bg-black object-contain transition-opacity duration-1000 ${videoReady && !missing ? "opacity-100" : "opacity-0"}`}
        preload={inView ? "auto" : "none"}
        playsInline
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPlaying={() => {
          setHasPlayed(true);
          setStarting(false);
        }}
        onPause={() => {
          setPlaying(false);
          setStarting(false);
          setUiVisible(true);
        }}
        onEnded={() => {
          setPlaying(false);
          setUiVisible(true);
        }}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onLoadedData={() => setVideoReady(true)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onError={(e) => {
          if (e.currentTarget.error) setMissing(true);
        }}
      >
        <source src={trailer.mp4} type="video/mp4" />
        <source src={trailer.webm} type="video/webm" />
      </video>

      {biliActive && bilibili.bvid && (
        <iframe
          className="absolute inset-0 z-[1] h-full w-full"
          src={`https://player.bilibili.com/player.html?bvid=${bilibili.bvid}&autoplay=1&danmaku=0&high_quality=1`}
          title={trailer.label}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          onLoad={() => {
            setStarting(false);
            setHasPlayed(true);
          }}
        />
      )}

      {/* poster layer */}
      <button
        type="button"
        aria-label="Play official festival trailer"
        onClick={() => (missing || starting ? undefined : play())}
        className={`absolute inset-0 block h-full w-full cursor-pointer text-left transition-opacity duration-1000 ${showPoster ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        {posterOk ? (
          <img src={trailer.poster} alt="" className="h-full w-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-[1.03]" />
        ) : !videoReady ? (
          <div
            className="relative h-full w-full transition-transform duration-[2500ms] ease-out group-hover:scale-[1.03]"
            style={{
              background:
                tone === "ember"
                  ? "radial-gradient(70% 90% at 70% 100%, #8a2d0f 0%, transparent 65%), radial-gradient(60% 70% at 15% 10%, #2d1b3d 0%, transparent 70%), #0b0908"
                  : "radial-gradient(70% 90% at 75% 100%, #5a2a14 0%, transparent 65%), radial-gradient(60% 80% at 10% 0%, #1b2a30 0%, transparent 70%), #0b0a09",
            }}
          >
            <span
              className="f-serif absolute -bottom-[0.12em] -left-[0.04em] select-none whitespace-nowrap italic leading-none text-white/[0.07]"
              style={{ fontSize: "min(24vw, 24vh)" }}
            >
              I remember
            </span>
          </div>
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        <span className="label absolute left-4 top-4 text-white/85 sm:left-6 sm:top-5">{trailer.label}</span>
        {posterOk === false && !videoReady && !missing && (
          <span className="label absolute bottom-4 left-4 !text-[0.55rem] text-white/50 sm:bottom-5 sm:left-6">
            Poster placeholder · {trailer.poster.replace("./", "public/")}
          </span>
        )}
        {!missing && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-white/70 text-white backdrop-blur-[2px] transition duration-700 group-hover:scale-110 group-hover:border-white group-hover:bg-white/10 sm:h-24 sm:w-24">
              {starting ? (
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/35 border-t-white" />
              ) : (
                <svg width="20" height="22" viewBox="0 0 20 22" className="ml-1" fill="currentColor" aria-hidden>
                  <path d="M0 0 L20 11 L0 22 Z" />
                </svg>
              )}
            </span>
          </span>
        )}
      </button>

      {missing && (
        <div className="absolute inset-0 flex items-end justify-start bg-black/55 p-5 sm:p-8">
          <div className="max-w-md text-white">
            <p className="label text-white/60">Trailer not yet installed</p>
            <p className="f-serif mt-2 text-2xl italic leading-snug sm:text-3xl">The screening room is waiting for its film.</p>
            <p className="f-mono mt-3 text-[0.68rem] leading-relaxed text-white/70">
              Add <span className="text-white">public/media/festival-trailer.mp4</span> (and optionally .webm) and
              rebuild. The poster is replaced separately via{" "}
              <span className="text-white">public/images/festival-trailer-poster.jpg</span>.
            </p>
          </div>
        </div>
      )}

      {/* minimal controls */}
      {!showPoster && !biliActive && (
        <div
          className={`trailer-ui absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-white sm:px-6 ${uiVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <button type="button" onClick={toggle} className="label w-14 text-left hover:opacity-70" aria-label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </button>
          <span className="f-mono hidden w-10 text-[0.65rem] text-white/70 sm:block">{fmt(t)}</span>
          <input
            type="range"
            className="scrub min-w-0 flex-1"
            min={0}
            max={dur || 1}
            step={0.1}
            value={t}
            aria-label="Seek"
            onChange={(e) => {
              if (vid.current) vid.current.currentTime = Number(e.target.value);
            }}
          />
          <span className="f-mono hidden w-10 text-[0.65rem] text-white/70 sm:block">{fmt(dur)}</span>
          <button
            type="button"
            className="label hover:opacity-70"
            onClick={() => {
              const v = vid.current;
              if (!v) return;
              v.muted = !v.muted;
              setMuted(v.muted);
            }}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? "Unmute" : "Mute"}
          </button>
          <button type="button" className="label hover:opacity-70" onClick={fullscreen} aria-label="Fullscreen">
            Full
          </button>
        </div>
      )}
    </div>
  );
}
