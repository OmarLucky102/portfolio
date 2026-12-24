"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { Lamp } from "./Device";

type Props = {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
  /** Ring the knob until someone turns it. */
  first?: boolean;
  /** Fill the space below with a speaker grille. */
  grille?: boolean;
  className?: string;
};

/** Degrees either side of straight up. */
const SWEEP = 62;

/**
 * A knob with its positions printed beside it. The printed names are the real
 * buttons, so keyboards and screen readers use those and the knob is for hands.
 */
export function Selector({ label, options, value, onChange, first, grille, className = "" }: Props) {
  const knob = useRef<HTMLDivElement>(null);
  const turned = useRef(false);
  const angle = (i: number) => -SWEEP + (i * SWEEP * 2) / (options.length - 1);

  const move = (e: PointerEvent) => {
    if (!knob.current?.hasPointerCapture(e.pointerId)) return;
    const box = knob.current.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    if (Math.hypot(dx, dy) < 14) return;
    const at = (Math.atan2(dx, -dy) * 180) / Math.PI;
    const nearest = options.reduce((best, _, i) => (Math.abs(angle(i) - at) < Math.abs(angle(best) - at) ? i : best), 0);
    if (nearest !== value) {
      turned.current = true;
      onChange(nearest);
    }
  };

  return (
    <div role="group" aria-label={label} className={`flex items-center gap-4 ${className}`}>
      <div
        ref={knob}
        aria-hidden
        className={`knob shrink-0 ${first ? "first" : ""}`}
        onPointerDown={(e) => {
          turned.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={() => {
          if (!turned.current) onChange((value + 1) % options.length);
        }}
      >
        <div className="knob-cap" style={{ "--a": `${angle(value)}deg` } as CSSProperties} />
      </div>
      <div className={`min-w-0 ${grille ? "max-md:flex-1 md:w-full" : "flex-1"}`}>
        {options.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === value} onClick={() => onChange(i)} className="pick legend">
            <Lamp on={i === value} />
            {name}
          </button>
        ))}
      </div>
      {grille && <i aria-hidden className="grille min-h-9 w-full flex-1 max-md:hidden" />}
    </div>
  );
}
