"use client";

import { useState } from "react";
import { Device, Lamp, Screws } from "@/components/hardware/Device";

type State = "active" | "used" | "closed";
type Step = {
  sessions: { who: string; token: string; state: State }[];
  text: string;
  button: string;
};

const steps: Step[] = [
  {
    sessions: [
      { who: "Phone", token: "rt_7f3a", state: "active" },
      { who: "Laptop", token: "rt_c91e", state: "active" },
    ],
    text: "A thief has copied the phone's token, rt_7f3a.",
    button: "Refresh the phone",
  },
  {
    sessions: [
      { who: "Phone, before", token: "rt_7f3a", state: "used" },
      { who: "Phone", token: "rt_2b8d", state: "active" },
      { who: "Laptop", token: "rt_c91e", state: "active" },
    ],
    text: "The phone has a new token. The old one should never be seen again.",
    button: "Send the stolen token",
  },
  {
    sessions: [
      { who: "Phone, before", token: "rt_7f3a", state: "used" },
      { who: "Phone", token: "rt_2b8d", state: "closed" },
      { who: "Laptop", token: "rt_c91e", state: "closed" },
    ],
    text: "401. A used token came back, so every session is closed and the owner signs in again.",
    button: "Start over",
  },
];

const word: Record<State, string> = { active: "Signed in", used: "Used up", closed: "Closed" };

export function TokenBox() {
  const [step, setStep] = useState(0);
  const { sessions, text, button } = steps[step];

  return (
    <Device deep pose={[9, -10, 3]} spin={12} className="p-6 sm:p-8">
      <Screws />
      <div className="bezel">
        <div className="screen p-4 sm:p-5">
          <ul className="min-h-36 space-y-1">
            {sessions.map((s) => (
              <li key={s.token} className="grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-3">
                <Lamp on={s.state !== "used"} warn={s.state === "closed"} />
                <span className="leading-tight">
                  {s.who} <code className={`ml-1 text-xs whitespace-nowrap ${s.state === "used" ? "line-through" : ""}`}>{s.token}</code>
                </span>
                <span className="legend">{word[s.state]}</span>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-3 min-h-19 border-t border-current/30 pt-3 leading-snug">
            {text}
          </p>
        </div>
      </div>
      {/* One button for every step, so keyboard focus stays put. */}
      <button
        type="button"
        onClick={() => setStep((step + 1) % steps.length)}
        data-main={step === 1 || undefined}
        className="key mt-6 min-h-13 w-full"
      >
        {button}
      </button>
    </Device>
  );
}
