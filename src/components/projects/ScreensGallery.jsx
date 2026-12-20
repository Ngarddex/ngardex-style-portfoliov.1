import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function ScreensGallery({ screens = [] }) {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + screens.length) % screens.length)),
    [screens.length]
  );

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "ArrowRight") {
        e.stopPropagation();
        move(1);
      } else if (e.key === "ArrowLeft") {
        e.stopPropagation();
        move(-1);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [active, close, move]);

  if (!screens.length) return null;
  const current = active !== null ? screens[active] : null;

  return (
    <>
      <section className="max-w-5xl mx-auto px-6 md:px-10 pb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/40 mb-5">
          Screens <span className="text-black/25">· click to enlarge</span>
        </p>
        <div className="columns-1 sm:columns-2 gap-5">
          {screens.map((screen, i) => (
            <figure
              key={screen.src}
              onClick={() => setActive(i)}
              className="mb-5 break-inside-avoid cursor-zoom-in border border-black/5 p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className={`w-full bg-neutral-100/50 rounded-[4px] overflow-hidden flex items-center justify-center ${
                  screen.mobile ? "aspect-[9/16] max-h-[520px]" : ""
                }`}
              >
                <img
                  src={screen.src}
                  alt={screen.label}
                  loading="lazy"
                  decoding="async"
                  className={screen.mobile ? "w-full h-full object-contain" : "w-full h-auto block"}
                />
              </div>
              <figcaption className="px-1 pt-3 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-black/60">
                {screen.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {current &&
        createPortal(
          <div
            className="fixed inset-0 z-[10000] bg-black/90 flex flex-col items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.label}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center"
            >
              ✕
            </button>
            {screens.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={(e) => {
                    e.stopPropagation();
                    move(-1);
                  }}
                  className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-3xl leading-none flex items-center justify-center"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={(e) => {
                    e.stopPropagation();
                    move(1);
                  }}
                  className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-3xl leading-none flex items-center justify-center"
                >
                  ›
                </button>
              </>
            )}
            <img
              src={current.src}
              alt={current.label}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[92vw] max-h-[80vh] object-contain"
            />
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-white/80">
              {current.label} · {active + 1}/{screens.length}
            </p>
          </div>,
          document.body
        )}
    </>
  );
}