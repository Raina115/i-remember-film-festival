import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Variant = "rv" | "rv-mask" | "rv-fade";

/** Gentle reveal when scrolled into view. Pure CSS transitions, one-shot observer. */
export function Reveal({
  children,
  className = "",
  variant = "rv",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {/* the observed wrapper is never clipped; the inner layer carries the animation */}
      <div className={`${variant} ${on ? "in" : ""}`} style={{ ["--d" as string]: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}
