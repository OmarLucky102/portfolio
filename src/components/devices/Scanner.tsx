"use client";

import { useEffect, useRef, useState } from "react";
import { Device, Lamp } from "@/components/hardware/Device";
import { mirrored, panels, Wheels } from "./CarPlan";

type Damage = "Scratch" | "Dent";
const kinds: Damage[] = ["Scratch", "Dent"];
/** Told apart by pattern as well as shade. */
const paint: Record<Damage, string> = { Scratch: "url(#scratch)", Dent: "#ff8159" };

/** Mark the damage, press Send, and a report comes out. Sample data only. */
export function Scanner() {
  const [tool, setTool] = useState<Damage>("Scratch");
  const [marks, setMarks] = useState<Record<string, Damage>>({ "front-bumper": "Scratch" });
  const [sent, setSent] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const tray = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sent) return;
    // On a phone the report comes out below the screen edge.
    tray.current?.scrollIntoView({ block: "nearest" });
    const id = setTimeout(() => setVideoReady(true), 3200);
    return () => clearTimeout(id);
  }, [sent]);

  // Any change makes the printed report out of date.
  const unsend = () => {
    setSent(0);
    setVideoReady(false);
  };
  const toggle = (id: string) => {
    setMarks(({ [id]: old, ...rest }) => (old === tool ? rest : { ...rest, [id]: tool }));
    unsend();
  };
  const clear = () => {
    setMarks({});
    unsend();
  };
  const send = () => {
    setVideoReady(false);
    setSent((n) => n + 1);
  };

  const found = panels.filter((p) => marks[p.id]);

  return (
    <div className="grid justify-center gap-6 sm:grid-cols-[21rem_15.5rem] sm:gap-0">
      <div className="relative z-10 w-full max-w-84">
        <Device pose={[8, 10, -3.5]} spin={-16} className="rounded-[2.25rem] px-5 pt-6 pb-7">
          <div className="bezel rounded-2xl">
            <div className="screen [--glass:#e4ece6] [--glow:#1b2b28]">
              <div className="flex items-baseline justify-between px-4 pt-3">
                <p className="legend">Sample car</p>
                <p className="legend" aria-live="polite">
                  {found.length === 0 ? "No damage" : `${found.length} marked`}
                </p>
              </div>
              <svg viewBox="16 4 168 390" role="group" aria-label="Car panels, seen from above" className="mx-auto h-88 w-full py-2">
                <pattern id="scratch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="9" height="9" fill="#f8fbf8" />
                  <rect width="5" height="9" fill="#ff8159" />
                </pattern>
                <Wheels />
                {panels.map((p) => {
                  const mark = marks[p.id];
                  return (
                    <path
                      key={p.id}
                      d={p.d}
                      transform={p.mirror ? mirrored : undefined}
                      role="button"
                      tabIndex={0}
                      aria-label={`${p.name}: ${mark ?? "no damage"}`}
                      onClick={() => toggle(p.id)}
                      onKeyDown={(e) => {
                        if (e.key !== "Enter" && e.key !== " ") return;
                        e.preventDefault();
                        toggle(p.id);
                      }}
                      fill={mark ? paint[mark] : "#f8fbf8"}
                      className="cursor-pointer stroke-[#1b2b28] stroke-2 outline-none transition-[fill] hover:brightness-90 focus-visible:stroke-[#a5300d] focus-visible:stroke-5"
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3" role="group" aria-label="Kind of damage">
            {kinds.map((k) => (
              <button key={k} type="button" aria-pressed={tool === k} onClick={() => setTool(k)} className="key px-2">
                <Lamp on={tool === k} />
                {k}
              </button>
            ))}
            <button type="button" onClick={clear} className="key px-2 [--c:#b9c8c4]">
              Clear
            </button>
          </div>
          <button type="button" data-main onClick={send} className={`key mt-9 min-h-15 w-full rounded-full text-lg ${sent ? "" : "first"}`}>
            {sent ? "Send again" : "Send report"}
          </button>
        </Device>
      </div>

      <p className={`max-w-60 font-medium max-sm:order-first max-sm:max-w-none sm:col-start-2 sm:row-start-1 sm:pt-28 sm:pl-10 ${sent ? "sm:invisible" : ""}`}>
        Choose scratch or dent, tap the panels where you see it, then send the report.
      </p>
      <div ref={tray} className="relative scroll-mb-6 sm:col-start-2 sm:row-start-1">
        {sent > 0 && (
          <div className="max-sm:[--feed-y:-60%] sm:absolute sm:top-14 sm:left-0 sm:[--feed-x:-105%]">
            <div key={sent} className="feed paper w-60 px-5 pt-5 pb-8 max-sm:mx-auto sm:pl-8" role="status">
              <p className="text-lg font-bold">Inspection report</p>
              <p className="text-sm text-[#4c5855]">Sample car</p>
              <ul className="mt-4 space-y-1.5 text-[0.9375rem] leading-snug">
                {found.length === 0 && <li>No damage found</li>}
                {found.map((p) => (
                  <li key={p.id} className="flex justify-between gap-3">
                    <span>{p.name}</span>
                    <span className="font-semibold">{marks[p.id]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t-2 border-dotted border-[#8d9995] pt-3 text-[0.9375rem] leading-snug">
                Saved in 150 ms.{" "}
                {videoReady ? "The video is compressed and ready." : "The video is still compressing, and nobody has to wait for it."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
