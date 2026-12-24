"use client";

import { useEffect, useRef, useState } from "react";
import { Bay } from "@/components/hardware/Bay";
import { Device, Lamp, Screws } from "@/components/hardware/Device";
import { history, LAST, monthName, years } from "@/lib/history";

const left = (m: number) => `${(m / LAST) * 100}%`;

/** Tune through the years to see what Omar was doing in each month. */
export function Tuner() {
  const [month, setMonth] = useState(LAST);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // The first time it is seen, it tunes itself from the start to today.
  useEffect(() => {
    if (!box.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(
      ([seen]) => {
        if (!seen.isIntersecting) return;
        watch.disconnect();
        let start = 0;
        const tick = (t: number) => {
          start ||= t;
          const p = Math.min((t - start) / 2800, 1);
          setMonth(Math.round(LAST * (1 - (1 - p) ** 2)));
          if (p < 1) frame.current = requestAnimationFrame(tick);
        };
        frame.current = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    watch.observe(box.current);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const on = history.filter((h) => month >= h.from && month <= h.to);

  return (
    <>
      <Bay light="edge" className="px-4 py-12 sm:px-10 sm:py-16 lg:px-20">
        <div ref={box} className="mx-auto max-w-5xl">
          <Device pose={[14, 5, -1.5]} spin={-7} className="p-5 pb-10 sm:p-9">
            <Screws />
            <div className="bezel sm:p-4">
              <div className="screen px-1 pt-5 pb-4 sm:px-4">
                <div className="flex min-h-9 flex-wrap items-baseline justify-between gap-x-6 px-3">
                  <p className="title text-xl sm:text-3xl">{monthName(month)}</p>
                  <p className="legend">{on.length > 1 ? `${on.length} things at once` : on[0]?.what.split(",")[0]}</p>
                </div>
                <div aria-hidden className="relative mx-3 mt-5">
                  <div className="space-y-2.5 py-1">
                    {history.map((h) => (
                      <i
                        key={h.what}
                        className={`block h-4 rounded-sm bg-current transition-opacity ${on.includes(h) ? "" : "opacity-25"}`}
                        style={{ marginLeft: left(h.from), width: left(h.to - h.from) }}
                      />
                    ))}
                  </div>
                  <div className="relative mt-3 h-10 bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_calc(100%/51))] bg-size-[100%_0.5rem] bg-no-repeat">
                    {years.map(({ year, at }) => (
                      <span key={year} className="legend absolute top-3 -translate-x-1/2 before:absolute before:-top-3 before:left-1/2 before:h-3 before:w-0.5 before:bg-current" style={{ left: left(at) }}>
                        {year}
                      </span>
                    ))}
                  </div>
                  <i className="absolute inset-y-0 -ml-px w-0.75 bg-[#ff8159] shadow-[0_0_12px_#ff8159]" style={{ left: left(month) }} />
                </div>
              </div>
            </div>
            <label className="mt-5 block px-1 sm:px-7">
              <span className="legend">Tune through the years</span>
              <input
                type="range"
                min={0}
                max={LAST}
                value={month}
                aria-valuetext={`${monthName(month)}: ${on.map((h) => h.what).join("; ")}`}
                onChange={(e) => {
                  cancelAnimationFrame(frame.current);
                  setMonth(Number(e.target.value));
                }}
                className="fader mt-1"
              />
            </label>
          </Device>
        </div>
      </Bay>

      <ol className="mt-12">
        {history.map((h) => (
          <li key={h.what} className="grid gap-x-10 gap-y-1 border-t border-line py-6 lg:grid-cols-[13rem_1fr_1.1fr] lg:items-baseline">
            <p className="flex items-center gap-3 text-soft">
              <Lamp on={on.includes(h)} />
              {h.when}
            </p>
            <h3 className="text-xl leading-snug font-bold">{h.what}</h3>
            <p>{h.detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
