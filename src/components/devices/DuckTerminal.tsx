"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Device, Lamp, Screws } from "@/components/hardware/Device";

type Phase = "ready" | "asking" | "allowed" | "denied";

const dim = "text-[#9bb8b3]";
const hot = "text-[#ff9a7a]";

/** What appears after each choice, one line at a time. The scanned file is made up. */
const script: Record<Phase, ReactNode[]> = {
  ready: [],
  asking: [
    <span key="a" className={dim}>Reading routes/search.js</span>,
    <>I want to check these files with a scanner before I answer.</>,
    <span key="c" className={hot}>Allow this command? semgrep scan ./routes</span>,
  ],
  allowed: [
    <span key="a" className="text-[#7ff0cf]">Allowed. Scanning ./routes</span>,
    <span key="b" className="text-[#ff9a7a]">High: SQL injection in routes/search.js, line 14</span>,
    <span key="c" className={dim}>- db.query(&quot;SELECT * FROM users WHERE name = &apos;&quot; + q + &quot;&apos;&quot;)</span>,
    <span key="d" className="text-[#7ff0cf]">+ db.query(&quot;SELECT * FROM users WHERE name = $1&quot;, [q])</span>,
    <>Whatever a visitor types goes straight into the query. Pass it as a parameter instead.</>,
  ],
  denied: [
    <span key="a" className="text-[#ff9a7a]">Denied. Nothing ran on your machine.</span>,
    <>I can still read the code. Line 14 of routes/search.js joins what a visitor types into an SQL query, so start there.</>,
  ],
};

export function DuckTerminal() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [shown, setShown] = useState(0);
  const [film, setFilm] = useState(false);

  const view = useRef<HTMLDivElement>(null);

  const lines = script[phase];
  const answered = phase === "allowed" || phase === "denied";
  const waiting = phase === "asking" && shown === lines.length;

  useEffect(() => {
    if (shown >= lines.length) return;
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setShown((n) => n + 1), quick ? 0 : shown === 0 ? 250 : 650);
    return () => clearTimeout(id);
  }, [shown, lines.length]);

  // The question is already on screen by the time someone reads the section.
  useEffect(() => {
    if (!view.current) return;
    const watch = new IntersectionObserver(
      ([seen]) => {
        if (!seen.isIntersecting) return;
        watch.disconnect();
        setPhase((now) => (now === "ready" ? "asking" : now));
      },
      { threshold: 0.7 },
    );
    watch.observe(view.current);
    return () => watch.disconnect();
  }, []);

  // Keep the newest line in sight.
  useEffect(() => {
    view.current?.scrollTo(0, view.current.scrollHeight);
  }, [shown]);

  const go = (next: Phase) => {
    setPhase(next);
    setShown(0);
    setFilm(false);
  };

  return (
    <Device deep pose={[12, 0, -2]} spin={7} className="p-4 pb-10 sm:p-8">
      <Screws />
      <div className="bezel sm:p-4">
        <div className="screen h-128 [--glow:#e6f5ef] sm:h-94">
          {film ? (
            <video
              src="/media/duckops-motion.mp4"
              poster="/media/duckops-poster.webp"
              autoPlay
              muted
              playsInline
              controls
              className="h-full w-full object-contain"
              aria-label="Motion graphic: a security researcher asks DuckOps to plan a penetration test, DuckOps replies, and the duck logo appears."
            />
          ) : (
            <div ref={view} tabIndex={0} role="region" aria-label="Terminal" className="h-full overflow-auto focus-visible:-outline-offset-4 p-4 font-mono text-[0.8125rem] leading-relaxed font-light [font-stretch:80%] sm:p-7 sm:text-[0.9375rem]">
              <p>
                <span className={hot}>$</span> duckops run &quot;audit this codebase for SQL injection and XSS&quot;
              </p>
              <div role="log" className="space-y-2">
                {answered && script.asking.map((line, i) => <p key={`q${i}`} className="first:mt-2">{line}</p>)}
                {lines.slice(0, shown).map((line, i) => (
                  <p key={phase + i} className="first:mt-2 [overflow-wrap:anywhere]">
                    {line}
                  </p>
                ))}
              </div>
              <i aria-hidden className={`caret mt-3 ${hot}`} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 items-center gap-x-4 gap-y-5 sm:flex sm:gap-5">
        <button
          type="button"
          onClick={() => go("asking")}
          disabled={phase === "asking"}
          className={"key min-h-14 text-lg max-sm:col-span-2 sm:min-w-40"}
        >
          {answered ? "Run again" : "Run"}
        </button>
        <button type="button" data-main={waiting || undefined} onClick={() => go("allowed")} disabled={!waiting} className={`key min-h-14 sm:min-w-32 ${waiting ? "first" : ""}`}>
          <Lamp on={waiting || phase === "allowed"} />
          Allow
        </button>
        <button type="button" data-main={waiting || undefined} onClick={() => go("denied")} disabled={!waiting} className="key min-h-14 sm:min-w-32">
          <Lamp on={waiting || phase === "denied"} warn />
          Deny
        </button>
        <div className="flex items-center gap-3 max-sm:col-span-2 sm:ml-auto">
          <button type="button" role="switch" aria-checked={film} aria-label="Play the DuckOps film" onClick={() => setFilm(!film)} className="rocker" />
          <span aria-hidden className="legend">
            Play the film
          </span>
        </div>
      </div>
    </Device>
  );
}
