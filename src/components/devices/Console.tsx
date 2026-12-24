"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Device, Screws } from "@/components/hardware/Device";
import { Selector } from "@/components/hardware/Selector";
import { mirrored, panels, Wheels } from "./CarPlan";

type Channel = {
  name: string;
  href: string;
  text: string;
  /** What the fader does on this channel. */
  fader: string;
  /** The line under the picture, by how far the fader has gone. */
  found: [from: number, text: string][];
  art: (p: number) => React.ReactNode;
};

const damage: Record<string, number> = { hood: 0.25, "left-rear door": 0.68 };
const code = [62, 88, 40, 74, 96, 82, 54, 70];
const stops = [
  { x: 28, y: 172, at: 0 },
  { x: 84, y: 96, at: 0.32 },
  { x: 92, y: 34, at: 0.48 },
  { x: 164, y: 92, at: 0.74 },
  { x: 172, y: 170, at: 0.98 },
];

const channels: Channel[] = [
  {
    name: "EuroInspect",
    href: "#euroinspect",
    text: "Vehicle inspections, from the phone to the finished report. About 100 people use it at work.",
    fader: "Scan the car",
    found: [[0, "Nothing found yet"], [0.25, "Dent on the hood"], [0.68, "Scratch on the rear door"], [0.99, "2 marks, report ready"]],
    art: (p) => (
      <svg viewBox="16 4 168 390" aria-hidden className="h-full w-full" strokeLinejoin="round">
        <Wheels />
        <clipPath id="scanned">
          <rect x="16" y="4" width="168" height={390 * p} />
        </clipPath>
        {panels.map((c) => (
          <path key={c.id} d={c.d} transform={c.mirror ? mirrored : undefined} fill="none" stroke="currentColor" strokeWidth="2" opacity="0.45" />
        ))}
        <g clipPath="url(#scanned)">
          {panels.map((c) => {
            const hit = c.id in damage && p >= damage[c.id];
            return (
              <path
                key={c.id}
                d={c.d}
                transform={c.mirror ? mirrored : undefined}
                fill={hit ? "#ff8159" : "currentColor"}
                fillOpacity={hit ? 1 : 0.2}
                stroke="currentColor"
                strokeWidth="2.5"
              />
            );
          })}
        </g>
        {p < 0.995 && <path d={`M16 ${4 + 390 * p}H184`} stroke="#ff8159" strokeWidth="4" />}
      </svg>
    ),
  },
  {
    name: "DuckOps",
    href: "#duckops",
    text: "An AI agent in the terminal that looks for security holes in code and explains them.",
    fader: "Read the code",
    found: [[0, "Reading the code"], [0.7, "SQL injection, line 14"]],
    art: (p) => (
      <svg viewBox="0 0 120 190" aria-hidden className="h-full w-full">
        <g transform="translate(14 0) scale(.35) translate(-510 -268)" fill="currentColor">
          <path d={duck} />
        </g>
        {code.map((w, i) => {
          const read = p > (i + 0.5) / code.length;
          const bad = i === 5 && read;
          return (
            <rect key={i} x={i % 3 === 0 ? 4 : 14} y={82 + i * 13} width={w} height="6" rx="3" fill={bad ? "#ff8159" : "currentColor"} opacity={read ? 1 : 0.28} />
          );
        })}
      </svg>
    ),
  },
  {
    name: "Tour Booking",
    href: "#tours",
    text: "An API for tours, reviews and users, with a different set of rights for each role.",
    fader: "Follow the route",
    found: [[0, "The Forest Hiker"], [0.32, "The City Wanderer"], [0.48, "The Star Gazer"], [0.74, "The Northern Lights"], [0.98, "The Valley Hiker"]],
    art: (p) => (
      <svg viewBox="0 0 200 200" aria-hidden className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d={route} opacity="0.28" strokeDasharray="1 10" />
        <path d={route} pathLength={1} strokeDasharray={`${p} 1`} />
        {stops.map((s) => (
          <circle key={s.at} cx={s.x} cy={s.y} r="10" fill={p >= s.at ? "#ff8159" : "#06211f"} />
        ))}
      </svg>
    ),
  },
];

const RUN = 2600;

/** The instrument at the top of the page: turn the knob to a project, slide to scan it. */
export function Console() {
  const [channel, setChannel] = useState(0);
  const [on, setOn] = useState(true);
  const [p, setP] = useState(1);
  const [touched, setTouched] = useState(false);
  const frame = useRef(0);
  const now = channels[channel];
  const found = now.found.findLast(([from]) => p >= from)?.[1];

  const stop = () => cancelAnimationFrame(frame.current);
  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(1);
    let start = 0;
    const tick = (t: number) => {
      start ||= t;
      const at = Math.min((t - start) / RUN, 1);
      setP(at);
      if (at < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const id = setTimeout(play, 500);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(frame.current);
    };
  }, [play]);

  const tune = (i: number) => {
    setChannel(i);
    setOn(true);
    setTouched(true);
    play();
  };

  return (
    <Device still pose={[7, -11, 1.5]} className="p-5 pb-9 sm:p-7">
      <Screws />
      <div className="grid gap-x-7 gap-y-5 md:grid-cols-[1fr_11rem] xl:grid-cols-[1fr_12rem]">
        <div className="bezel sm:p-4">
          <div className="screen @container h-80 sm:h-100">
            {on && (
              <div key={channel} className="warm-up grid h-full grid-cols-[minmax(5rem,2fr)_minmax(0,3fr)] grid-rows-[minmax(0,1fr)] items-center gap-[5cqi] p-[6cqi]">
                <div className="flex h-full max-h-84 min-w-0 items-center justify-center">{now.art(p)}</div>
                <div>
                  <p className="title text-[clamp(0.8125rem,6.2cqi,1.875rem)]">{now.name}</p>
                  <p className="mt-3 text-[0.9375rem] leading-snug sm:text-base">{now.text}</p>
                  <a href={now.href} className="link mt-2 inline-flex min-h-11 items-center font-semibold">
                    Try it below
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <Selector
          label="Project on screen"
          options={channels.map((c) => c.name)}
          value={channel}
          onChange={tune}
          first={!touched}
          className="md:flex-col md:items-start md:gap-7 md:py-2 md:pl-1"
          grille
        />

        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <label className="min-w-40 flex-1">
            <span className="flex items-baseline justify-between gap-3">
              <span className="legend">{now.fader}</span>
              <span className="legend font-mono text-xs [font-stretch:75%]">{on ? found : "Off"}</span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(p * 100)}
              disabled={!on}
              aria-valuetext={`${Math.round(p * 100)}%, ${found}`}
              onChange={(e) => {
                stop();
                setP(Number(e.target.value) / 100);
              }}
              className="fader mt-1"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-3 md:pl-1">
          <button type="button" role="switch" aria-checked={on} aria-label="Power" onClick={() => setOn(!on)} className="rocker" />
          <button type="button" onClick={play} disabled={!on} className="key flex-1 px-2 whitespace-nowrap max-md:max-w-48">
            Run again
          </button>
        </div>
      </div>
    </Device>
  );
}

const route = "M28 172 C10 120 78 132 84 96 S40 40 92 34 S186 44 164 92 S112 132 172 170";
/** The DuckOps duck, folded from six pieces. */
const duck =
  "M516 321 558 297 582 322Z M562 294 582 274 621 274 639 308 568 350 588 322Z M638 316 566 356 536 391 560 446Z M598 392 650 356 750 354 652 422Z M765 362 732 428 708 446 657 424Z M594 398 696 447 566 447Z";
