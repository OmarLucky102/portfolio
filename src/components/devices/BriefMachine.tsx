"use client";

import { useEffect, useRef, useState } from "react";
import { Device, Lamp, Screws } from "@/components/hardware/Device";
import { site } from "@/lib/site";

const rows = [
  { label: "I'm looking for", options: ["An API or backend", "A dashboard", "A full web app", "A new version of an old system", "A full-time engineer"] },
  { label: "Right now I have", options: ["Only an idea", "Something half built", "A system that's running", "A team to join"] },
  { label: "It should start", options: ["As soon as possible", "Next month", "When the plan is clear"] },
];

const inside = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Flip the three rows, print the note, and send it as an email. */
export function BriefMachine() {
  const [at, setAt] = useState([0, 0, 0]);
  const [printed, setPrinted] = useState(0);
  const [copied, setCopied] = useState<"idle" | "yes" | "no">("idle");
  const tray = useRef<HTMLDivElement>(null);

  const [want, have, start] = rows.map((r, i) => r.options[at[i]]);
  const note = `Hi Omar, I'm looking for ${inside(want)}. Right now I have ${inside(have)}. It should start ${inside(start)}.`;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(want)}&body=${encodeURIComponent(`${note}\n\n`)}`;

  useEffect(() => {
    if (printed) tray.current?.scrollIntoView({ block: "nearest" });
  }, [printed]);

  useEffect(() => {
    if (copied === "idle") return;
    const id = setTimeout(() => setCopied("idle"), 4000);
    return () => clearTimeout(id);
  }, [copied]);

  const flip = (row: number) => {
    setAt((old) => old.map((n, i) => (i === row ? (n + 1) % rows[i].options.length : n)));
    setPrinted(0);
  };
  const copy = () => navigator.clipboard.writeText(site.email).then(() => setCopied("yes"), () => setCopied("no"));

  return (
    <div className="mx-auto max-w-xl">
      <div className="relative z-10">
        <Device pose={[9, -9, 2]} spin={9} className="p-5 pb-10 sm:p-8 sm:pb-10">
          <Screws />
          <div className="space-y-4 pt-2">
            {rows.map((r, i) => (
              <button key={r.label} type="button" onClick={() => flip(i)} className="group block w-full cursor-pointer rounded-lg text-left">
                <span className="legend block">{r.label}</span>
                <span className="mt-1.5 grid grid-cols-[1fr_auto] items-center gap-3">
                  <span className="flap flex min-h-14 items-center px-4 text-lg leading-tight font-semibold sm:text-xl">
                    <span key={at[i]}>{r.options[at[i]]}</span>
                  </span>
                  <span aria-hidden className="key min-h-12 px-3.5 group-active:translate-y-1">
                    Flip
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-[1.3fr_1fr]">
            <button type="button" data-main onClick={() => setPrinted((n) => n + 1)} className={`key min-h-14 text-lg ${printed ? "" : "first"}`}>
              Print the note
            </button>
            <button type="button" onClick={copy} className="key min-h-14">
              <Lamp on={copied === "yes"} warn={copied === "no"} />
              <span aria-live="polite">{copied === "yes" ? "Email copied" : copied === "no" ? "Couldn't copy" : "Copy my email"}</span>
            </button>
          </div>
        </Device>
      </div>
      <div ref={tray} className="scroll-mb-6">
        {printed > 0 && (
          <div className="[--feed-y:-75%]">
            <div key={printed} role="status" className="feed paper mx-auto w-[82%] px-6 pt-8 pb-9">
              <p className="text-lg leading-snug font-medium">{note}</p>
              <a href={mail} className="link mt-3 inline-flex min-h-11 items-center text-lg font-bold text-[#a5300d]">
                Send it as an email
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
