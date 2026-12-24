import type { ReactNode } from "react";
import { mirrored, panels, Wheels } from "./CarPlan";

/** What each NestJS module is for. Pressing its chip shows the text. */
export const modules = [
  { name: "Identity", text: "Sign-in, sessions, and the seven roles that decide what each person can do." },
  { name: "Organization", text: "The organizations in the system, and who belongs to each one." },
  { name: "Vehicle", text: "Every vehicle, and the search that finds one." },
  { name: "Inspection", text: "The inspection itself: one vehicle with its photos, video and findings." },
  { name: "Reporting", text: "Turns a finished inspection into a PDF report." },
  { name: "Media", text: "Takes photos and video in, up to 36 photos at once. Our video goes here." },
];

/** Where the memory card lands. It is in the same place on every part. */
const Slot = () => <i className="slot" />;

/** The front of the scanner: a screen, three buttons and a card slot. */
export const Front = () => (
  <>
    <div className="part-glass">
      <svg viewBox="16 4 168 390" className="h-full" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round">
        <Wheels />
        {panels.map((c) => (
          <path key={c.id} d={c.d} transform={c.mirror ? mirrored : undefined} />
        ))}
      </svg>
      <div className="flex-1 space-y-2">
        {["100%", "74%", "88%", "52%"].map((w) => (
          <i key={w} className="block h-2 rounded-full bg-current opacity-50" style={{ width: w }} />
        ))}
        <i className="mt-4 block h-3.5 rounded-full border-2 border-current p-0.5">
          <i className="block h-full origin-left rounded-full bg-[#ff8159]" style={{ transform: "scaleX(var(--sent, 0))" }} />
        </i>
      </div>
    </div>
    <i className="nub top-[11.6rem] left-5 h-7 w-12" />
    <i className="nub top-[11.6rem] left-[5.1rem] h-7 w-12" />
    <i className="nub top-[14rem] left-5 h-7 w-[6.6rem] [--c:#ff8159]" />
    <Slot />
  </>
);

/** The main board, with one chip for each module. */
export const MainBoard = ({ picked, active, onPick }: { picked: number | null; active: boolean; onPick: (i: number) => void }) => (
  <>
    <svg aria-hidden viewBox="0 0 256 288" className="absolute inset-0 h-full w-full" fill="none" stroke="#7fc4b8" strokeWidth="1.5" opacity="0.5">
      <path d="M46 78v14M128 78v14M210 78v14M30 148v22h30v40M52 148v14h28v60M112 148v12h-14v70M128 148v52h20M144 148v36h22M196 148v30M210 148v30M224 148v30M16 60H8v170h22M240 60h8v110" />
      <path d="M30 210h60M30 216h54M30 222h48" />
    </svg>
    {modules.map((m, i) => (
      <button
        key={m.name}
        type="button"
        tabIndex={active ? 0 : -1}
        aria-pressed={picked === i}
        onClick={() => onPick(i)}
        className="chip"
        data-hot={(m.name === "Media" && picked === null) || undefined}
        style={{ left: `${0.75 + (i % 3) * 4.95}rem`, top: i < 3 ? "1rem" : "5.6rem" }}
      >
        {m.name}
      </button>
    ))}
    <i className="can top-[12.4rem] left-[5.4rem]" />
    <i className="can top-[12.4rem] left-[7.4rem]" />
    <i className="can top-[14.2rem] left-[7.4rem]" />
    <Slot />
  </>
);

/** The compressor: a fan over cooling fins. */
export const Compressor = () => (
  <>
    <i className="fins" />
    <i className="fan">
      <i className="fan-blades" />
      <i className="fan-cap" />
    </i>
    <i className="nub top-[12.4rem] left-5 flex h-10 w-28 items-center p-1.5 [--c:#0b1719]">
      <i className="block h-full w-full origin-left rounded-sm bg-[#ff8159]" style={{ transform: "scaleX(var(--work, 0))" }} />
    </i>
    <Slot />
  </>
);

/** Four disks that slide home when the file arrives. */
export const Disks = () => (
  <>
    <i className="recess inset-x-3 top-3 h-[9.6rem]" />
    {[0, 1, 2, 3].map((i) => (
      <i key={i} className="disk" style={{ left: `${1.2 + i * 3.5}rem`, transform: `translateY(calc(var(--d${i}, 0) * -2.6rem))` }}>
        <i className="disk-lamp" />
      </i>
    ))}
    <i className="nub top-[12.4rem] left-5 h-3 w-24" />
    <i className="nub top-[13.8rem] left-5 h-3 w-24" />
    <Slot />
  </>
);

/** The base: a tray of record cards. One new card rises for our video. */
export const Base = () => (
  <>
    <i className="recess inset-x-4 top-4 bottom-14" />
    {Array.from({ length: 9 }, (_, i) => (
      <i key={i} data-hot={i === 6 || undefined} className="record" style={{ top: `${1.7 + i * 1.28}rem`, transform: i === 6 ? "translate(calc(var(--file, 0) * 1.9rem), calc(var(--file, 0) * -1.1rem))" : undefined }}>
        <i style={{ left: `${0.6 + (i % 3) * 3.6}rem` }} />
      </i>
    ))}
  </>
);

export const Named = ({ name, children }: { name: string; children: ReactNode }) => (
  <>
    {children}
    <p className="part-name title">{name}</p>
  </>
);
