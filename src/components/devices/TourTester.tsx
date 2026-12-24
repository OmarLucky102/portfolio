"use client";

import { useEffect, useState } from "react";
import { Device, Lamp, Screws } from "@/components/hardware/Device";
import { Selector } from "@/components/hardware/Selector";
import { requests, roles, type Reply } from "@/lib/tours";

export function TourTester() {
  const [request, setRequest] = useState(requests.length - 1);
  const [role, setRole] = useState(1);
  // Starts on the interesting one: a guide who may not delete a tour.
  const [reply, setReply] = useState<Reply | null>(() => requests[requests.length - 1].run("Guide"));
  const [sending, setSending] = useState(false);
  const [used, setUsed] = useState(false);
  const { method, path, run } = requests[request];

  useEffect(() => {
    if (!sending) return;
    const id = setTimeout(() => {
      setReply(run(roles[role]));
      setSending(false);
    }, 380);
    return () => clearTimeout(id);
  }, [sending, run, role]);

  const change = (set: (i: number) => void) => (i: number) => {
    set(i);
    setReply(null);
    setSending(false);
  };

  return (
    <Device pose={[10, 9, -2.5]} spin={-10} className="p-5 pb-10 sm:p-8">
      <Screws />
      <div className="bezel sm:p-4">
        <div className="screen">
          <div className="flex min-h-16 items-center gap-3 border-b border-current/25 px-4 py-3 font-mono text-xs [font-stretch:75%] sm:px-6 sm:text-sm">
            <span className={method === "DELETE" ? "font-bold text-[#ff9a7a]" : "font-bold"}>{method}</span>
            <span className="[overflow-wrap:anywhere]">{path}</span>
          </div>
          <div tabIndex={0} role="region" aria-label="Response" aria-live="polite" className="h-68 overflow-auto px-4 py-4 focus-visible:-outline-offset-4 sm:px-6">
            {sending ? (
              <p>Sending</p>
            ) : reply ? (
              <>
                <p className="flex items-center gap-2.5 font-semibold">
                  <Lamp on warn={reply.code >= 300} />
                  {reply.code}
                </p>
                <pre className="mt-3 font-mono text-xs leading-relaxed font-light whitespace-pre-wrap [font-stretch:75%]">{reply.body}</pre>
              </>
            ) : (
              <p>Press Send to see the reply.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-[1.15fr_1fr]">
        <Selector label="Request" options={requests.map((r) => r.name)} value={request} onChange={change(setRequest)} />
        <div className="flex flex-col justify-between gap-8">
          <div role="group" aria-labelledby="signed-in">
            <p id="signed-in" className="legend mb-2">
              Signed in as
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {roles.map((r, i) => (
                <button key={r} type="button" aria-pressed={i === role} onClick={() => change(setRole)(i)} className="key px-0.5 [font-stretch:76%]">
                  {r}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            data-main
            onClick={() => {
              setUsed(true);
              setSending(true);
            }}
            className={`key min-h-15 text-lg ${used ? "" : "first"}`}
          >
            Send
          </button>
        </div>
      </div>
    </Device>
  );
}
