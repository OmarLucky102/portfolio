import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** Resting angle in degrees: tipped back, turned, twisted. */
  pose?: [number, number, number];
  /** How far it is twisted before it scrolls into place. */
  spin?: number;
  /** The deeper of the two paints. */
  deep?: boolean;
  /** Skip the scroll movement, for a device that is on screen from the start. */
  still?: boolean;
  className?: string;
  children: ReactNode;
};

/** The painted body every piece of equipment on the page is built in. */
export function Device({ pose = [0, 0, 0], spin = -8, deep, still, className = "", children }: Props) {
  const [rx, ry, rz] = pose;
  return (
    <div className={`rest ${still ? "" : "ride"}`} style={{ "--spin": `${spin}deg` } as CSSProperties}>
      <div className="pose" style={{ "--rx": `${rx}deg`, "--ry": `${ry}deg`, "--rz": `${rz}deg` } as CSSProperties}>
        <div data-deep={deep || undefined} className={`device ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

const corners = [
  ["top-2.5 left-2.5", "35deg"],
  ["top-2.5 right-2.5", "80deg"],
  ["bottom-2.5 left-2.5", "120deg"],
  ["right-2.5 bottom-2.5", "10deg"],
];

export function Screws() {
  return (
    <span aria-hidden>
      {corners.map(([place, turn]) => (
        <i key={place} className={`screw ${place}`} style={{ "--turn": turn } as CSSProperties} />
      ))}
    </span>
  );
}

/** Mint when lit, or the signal colour when it is a warning. */
export function Lamp({ on, warn }: { on: boolean; warn?: boolean }) {
  return <i aria-hidden className="lamp" data-on={on || undefined} data-warn={warn || undefined} />;
}
