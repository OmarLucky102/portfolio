"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bay } from "@/components/hardware/Bay";
import { Device } from "@/components/hardware/Device";
import { Base, Compressor, Disks, Front, MainBoard, modules, Named } from "./parts";

/** Front to back, in the order a video passes through them. */
const parts = [
  { name: "React dashboard", kind: "front", text: "Someone films the car and uploads it from their phone." },
  { name: "NestJS API", kind: "board", text: "The Media module takes the file and answers in about 150 ms. Nobody has to wait." },
  { name: "FFmpeg queue", kind: "fan", text: "It is compressed in the background. An interrupted job is picked up again." },
  { name: "SeaweedFS", kind: "disks", text: "The smaller file is stored on our own server, so there is no cloud storage bill." },
  { name: "PostgreSQL", kind: "base", text: "The database remembers which inspection and which vehicle the video belongs to." },
] as const;
const closed = "Back in one piece. The person who sent the video saw none of this.";

const HEADER = 64;
const OPENING = 0.09; // the part of the scroll that takes the stack apart
const ENDING = 0.12; // the part that puts it back together
const PULL = [230, 230, 230, 230, 180]; // how far each part slides out
const LAST_STOP = 3; // the file itself stays on SeaweedFS

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
/** 0 before a, 1 after b, eased in between. */
const ease = (n: number, a: number, b: number) => {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Shut, the parts sit flush. Open, there is room to see between them. */
const depth = (i: number, open: number) => (2 - i) * (12 + 62 * open);

/** EuroInspect taken apart: scrolling carries one video down through it. */
export function Boards({ children }: { children: ReactNode }) {
  const [at, setAt] = useState(0);
  const [shut, setShut] = useState(false);
  const [chip, setChip] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const fader = useRef<HTMLInputElement>(null);

  /** Where the page has to be for the story to be at p. On very short screens it plays as it passes by. */
  const place = () => {
    const box = track.current!.getBoundingClientRect();
    const room = box.height - pin.current!.offsetHeight;
    return room > 40 ? { start: box.top - HEADER, length: room } : { start: box.top - innerHeight, length: innerHeight + box.height };
  };
  const goTo = (p: number, behavior?: ScrollBehavior) => {
    const { start, length } = place();
    scrollTo({ top: scrollY + start + p * length, behavior });
  };

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const layers = [...stack.current!.querySelectorAll<HTMLElement>(".part")];
    let frame = 0;
    let shown = -1;
    let near = false;
    let fitted = 1;
    let reach = 1;
    let tight = 1; // small screens use shorter moves, so the parts can be drawn larger

    const draw = (p: number) => {
      let s = clamp((p - OPENING) / (1 - OPENING - ENDING)) * parts.length;
      const step = Math.min(Math.floor(s + 0.1), parts.length - 1);
      if (still.matches) s = step + 0.5;
      const back = still.matches ? 0 : ease(p, 1 - ENDING, 1 - 0.025);
      const open = still.matches ? 1 : ease(p, 0, OPENING) * (1 - back);
      const pull = parts.map((_, i) => {
        const out = i === 0 ? ease(s, 0, 0.22) : ease(s, i - 0.14, i + 0.08);
        return out * (i === parts.length - 1 ? 1 - ease(back, 0, 0.6) : 1 - ease(s, i + 0.72, i + 0.9));
      });
      // Shut, it stands in the middle and closer. It steps back to make room as it opens.
      stack.current!.style.setProperty("--open", open.toFixed(3));
      stack.current!.style.setProperty("--zoom", (fitted * (1 + (tight < 1 ? 0.3 : 0.45) * (1 - open))).toFixed(3));
      layers.forEach((el, i) => {
        el.style.transform = `translate3d(0, ${pull[i] * PULL[i] * reach}px, ${depth(i, open) * tight}px)`;
      });
      const set = (i: number, name: string, value: number) => layers[i].style.setProperty(name, value.toFixed(3));
      set(0, "--sent", ease(s, 0.2, 0.7));
      set(2, "--work", ease(s, 2.12, 2.68));
      for (let d = 0; d < 4; d++) set(3, `--d${d}`, ease(s, 2.86, 3.02) * (1 - ease(s, 3.1 + d * 0.11, 3.28 + d * 0.11)));
      set(4, "--file", ease(s, 4.15, 4.5) * (1 - ease(back, 0, 0.4)));
      film.current!.style.setProperty("--size", (1 - 0.62 * ease(s, 2.12, 2.68)).toFixed(3));

      // The film waits in the air while one board slides back, then drops onto the next.
      let z = depth(0, open) + 5 + 110 * (1 - ease(s, 0.08, 0.34));
      for (let i = 1; i <= LAST_STOP; i++) z += (depth(i, open) - depth(i - 1, open)) * ease(s, i - 0.1, i + 0.12);
      const out = s > LAST_STOP + 0.5 ? pull[LAST_STOP] : 1;
      film.current!.style.transform = `translate3d(0, ${out * PULL[0] * reach}px, ${z * tight}px)`;
      film.current!.style.opacity = String(ease(s, 0.04, 0.2));
      if (fader.current) fader.current.value = String(p * 100);
      setAt(step);
      setShut(back > 0.5);
      if (step !== 1) setChip(null);
    };

    const tick = () => {
      const { start, length } = place();
      const target = clamp(-start / length);
      // Catches up smoothly, so a mouse wheel does not make it jump.
      const next = shown < 0 || still.matches ? target : shown + (target - shown) * 0.2;
      shown = Math.abs(target - next) < 0.0004 ? target : next;
      draw(shown);
      frame = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (near && !frame) frame = requestAnimationFrame(tick);
    };
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = stage.current!;
      tight = w < 420 ? 0.8 : 1;
      reach = w < 420 ? 0.94 : 1;
      fitted = Math.min(w / (tight < 1 ? 540 : 570), h / (tight < 1 ? 480 : 570), 1.25);
      stack.current!.style.setProperty("--fit", String(fitted));
      if (shown >= 0) draw(shown);
      wake();
    };

    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      wake();
    }, { rootMargin: "20% 0px" });
    seen.observe(track.current!);
    const sized = new ResizeObserver(fit);
    sized.observe(stage.current!);
    fit();
    addEventListener("scroll", wake, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      removeEventListener("scroll", wake);
    };
  }, []);

  const title = chip !== null ? modules[chip].name : shut ? "All closed up" : parts[at].name;
  const text = chip !== null ? modules[chip].text : shut ? closed : parts[at].text;

  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <div className="story-pin lg:flex lg:flex-col lg:justify-center">
          {children}
          <ol className="mt-8 max-lg:hidden">
            {parts.map((b, i) => (
              <li key={b.name} className="border-t border-line">
                <button
                  type="button"
                  aria-current={i === at && !shut ? "step" : undefined}
                  onClick={() => goTo(OPENING + ((i + 0.45) / parts.length) * (1 - OPENING - ENDING))}
                  className="row"
                >
                  <i aria-hidden className="size-3.5 rounded-[0.2rem] transition-colors" style={{ background: i === at && !shut ? "var(--mark)" : "var(--line)" }} />
                  {b.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div ref={track} className="story-track">
        <div ref={pin} className="story-pin py-3 sm:py-6">
          <Bay light="window" className="flex h-full max-h-190 w-full flex-col px-4 pt-3 pb-7 sm:px-10 sm:pb-10">
            <div ref={stage} className="relative -mx-4 min-h-0 flex-1 perspective-[1700px] sm:mx-0">
              <div ref={stack} className="boards">
                {parts.map((b, i) => (
                  <div
                    key={b.name}
                    aria-hidden={b.kind !== "board" || undefined}
                    className="part"
                    data-kind={b.kind}
                    data-on={(i === at && !shut) || undefined}
                    style={{ transform: `translate3d(0, 0, ${depth(i, 1)}px)` }}
                  >
                    <Named name={b.name}>
                      {b.kind === "front" && <Front />}
                      {b.kind === "board" && <MainBoard picked={chip} active={at === 1} onPick={(n) => setChip(n === chip ? null : n)} />}
                      {b.kind === "fan" && <Compressor />}
                      {b.kind === "disks" && <Disks />}
                      {b.kind === "base" && <Base />}
                    </Named>
                  </div>
                ))}
                <div ref={film} aria-hidden className="film opacity-0">
                  <i />
                </div>
              </div>
            </div>
            <Device still deep pose={[8, 0, 0]} className="mx-auto max-w-2xl p-4 sm:grid sm:grid-cols-[1.7fr_1fr] sm:items-center sm:gap-x-6 sm:p-5">
              <div className="bezel">
                <div aria-live="polite" className="screen flex min-h-34 flex-col justify-center px-5 py-3 leading-snug sm:min-h-26">
                  <p className={`font-bold ${chip === null ? "lg:hidden" : ""}`}>{title}</p>
                  <p>{text}</p>
                </div>
              </div>
              <label className="mt-3 block sm:mt-0">
                <span className="legend sm:block sm:min-h-12 sm:content-end sm:leading-snug">{at === 1 ? "Press a chip to see what it does" : "Scroll, or slide the video through"}</span>
                <input
                  ref={fader}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  defaultValue={0}
                  aria-label="Slide the video through"
                  aria-valuetext={shut ? "Finished" : `Step ${at + 1} of ${parts.length}: ${parts[at].name}`}
                  onChange={(e) => goTo(Number(e.target.value) / 100, "instant")}
                  className="fader"
                />
              </label>
            </Device>
          </Bay>
        </div>
      </div>
    </div>
  );
}
