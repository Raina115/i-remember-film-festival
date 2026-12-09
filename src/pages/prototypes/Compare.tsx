const rows: [string, string, string][] = [
  ["Typography", "Oversized italic “I” + REMEMBER set edge-to-edge in light Cormorant; ivory/ember contrast; mono archival labels. The title is the image.", "Quiet, widely tracked caps “I REMEMBER” as museum signage; the typography steps back for the posters."],
  ["Visual hierarchy", "Title → strips of stills → one-line premise → scroll into note, trailer, entrance. A clear reading order, like a magazine.", "Posters → signage → trailer. Everything is visible at once; the eye has no single entry point."],
  ["Composition", "Asymmetric: image strips of different sizes overlapping the lettering, large black negative space above.", "Symmetric arc, centred. Elegant but static and mostly repeats the Level 02 wheel."],
  ["Relationship with the trailer", "Own chapter: a full-width 16:9 frame after the curatorial note. Gets real scale and a deliberate moment.", "A small window under the posters — competes with them, too small to feel cinematic."],
  ["Relationship with the wheel", "The wheel is a surprise: the homepage is editorial, the circle appears only on entering the exhibition → clear Level 01 → 02 step.", "Pre-empts the wheel; Level 02 loses its sense of arrival."],
  ["Emotional atmosphere", "Opening a magazine in a dark room: confident, warm, literate.", "Standing in an empty gallery: hushed and spatial, but less distinctive."],
];

export default function Compare() {
  return (
    <div className="page-in min-h-screen bg-[#0b0a09] px-5 py-10 text-[#efe9dd] sm:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex items-start justify-between">
          <p className="label text-white/55">Studio — homepage concepts</p>
          <a href="#/" className="label u-link">Live homepage →</a>
        </div>
        <h1 className="f-serif display mt-6 text-5xl font-light italic sm:text-7xl">Two ways in</h1>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {(["a", "b"] as const).map((k) => (
            <div key={k}>
              <div className="mb-3 flex items-baseline justify-between">
                <p className="f-serif text-2xl italic">{k === "a" ? "A — Editorial Cover" : "B — Museum Entrance"}</p>
                <a href={`#/prototype/${k}`} className="label u-link text-white/70">Open full size →</a>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-black">
                <iframe
                  title={`Prototype ${k}`}
                  src={`${window.location.pathname}#/prototype/${k}`}
                  className="absolute left-0 top-0 origin-top-left border-0"
                  style={{ width: "250%", height: "250%", transform: "scale(0.4)" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/15">
          <div className="hidden grid-cols-12 gap-6 py-3 md:grid">
            <span className="label col-span-2 text-white/40">Criterion</span>
            <span className="label col-span-5 text-white/40">A — Editorial Cover</span>
            <span className="label col-span-5 text-white/40">B — Museum Entrance</span>
          </div>
          {rows.map(([c, a, b]) => (
            <div key={c} className="grid gap-x-6 gap-y-2 border-t border-white/10 py-5 md:grid-cols-12">
              <p className="label text-[#e2662b] md:col-span-2">{c}</p>
              <p className="f-serif text-lg leading-snug md:col-span-5">{a}</p>
              <p className="f-serif text-lg leading-snug text-white/65 md:col-span-5">{b}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/15 pt-10 md:grid-cols-12">
          <p className="label text-white/55 md:col-span-2">Recommendation</p>
          <div className="md:col-span-8">
            <p className="f-serif display text-3xl font-light leading-tight sm:text-5xl">
              Option A is the stronger entrance — and is now the live homepage.
            </p>
            <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-white/70">
              The festival's identity is its title, and A lets the typography carry the first impression while the stills enter as
              fragments. It gives the trailer a dedicated moment, and keeps the circular wheel as the surprise of Level 02. B's
              best idea — posters suspended in a dark room — is preserved where it belongs: in the collection itself. B stays
              available at <span className="f-mono text-white">#/prototype/b</span> for reference.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
