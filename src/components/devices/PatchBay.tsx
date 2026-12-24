"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Device, Screws } from "@/components/hardware/Device";
import { groups, PLUG, projectNotes, projects, stack } from "@/lib/stack";

type Pick = { side: "project" | "tech"; at: number };

const PER_ROW = 5;
const range = (nodes: number[]) => [Math.min(...nodes), Math.max(...nodes)];

/**
 * Projects on one side, technologies on the other, joined by channels cut into
 * the panel. Light runs through the channels, so every route stays in its lane.
 */
export function PatchBay() {
  const [pick, setPick] = useState<Pick>({ side: "project", at: 0 });
  const [awake, setAwake] = useState(false);
  const board = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!board.current) return;
    const watch = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting) return;
      setAwake(true);
      watch.disconnect();
    }, { rootMargin: "-25% 0px" });
    watch.observe(board.current);
    const plug = (e: Event) => {
      const at = stack.findIndex((t) => t.name === (e as CustomEvent<string>).detail);
      if (at >= 0) setPick({ side: "tech", at });
    };
    window.addEventListener(PLUG, plug);
    return () => {
      watch.disconnect();
      window.removeEventListener(PLUG, plug);
    };
  }, []);

  const byProject = pick.side === "project";
  const usedProjects = byProject ? [pick.at] : stack[pick.at].in;
  const usedTech = byProject ? stack.flatMap((t, i) => (t.in.includes(pick.at) ? [i] : [])) : [pick.at];
  const usedRows = usedTech.map((i) => Math.floor(i / PER_ROW));

  // Side by side, a project and a group share each row. Stacked, projects come first.
  const beside = range([...usedProjects, ...usedRows]);
  const stacked = range([...usedProjects, ...usedRows.map((r) => r + projects.length)]);
  const row = byProject ? pick.at : usedRows[0];
  const from = { beside: row, stacked: byProject ? row : row + projects.length };

  /** Which stretches of the trunk are lit at one stop, and how far the light has come. */
  const trunk = (stop: number, wide?: number) => {
    const lit = (n: number, [first, last]: number[]) => ({ up: awake && n > first && n <= last, down: awake && n >= first && n < last });
    const a = lit(stop, stacked);
    const b = wide === undefined ? { up: false, down: false } : lit(wide, beside);
    return {
      "data-up": a.up || undefined,
      "data-down": a.down || undefined,
      "data-wide-up": b.up || undefined,
      "data-wide-down": b.down || undefined,
      style: {
        "--far": Math.abs(stop - from.stacked),
        "--far-wide": Math.abs((wide ?? stop) - from.beside),
        "--o": stop > from.stacked ? "top" : "bottom",
        "--o-wide": (wide ?? stop) > from.beside ? "top" : "bottom",
        "--row": (wide ?? stop) + 1,
      } as CSSProperties,
    };
  };

  const name = byProject ? projects[pick.at] : stack[pick.at].name;
  const text = byProject ? projectNotes[pick.at] : stack[pick.at].use;
  const count = byProject ? `Uses ${usedTech.length} of ${stack.length}` : usedProjects.map((p) => projects[p]).join(", ");

  return (
    <Device deep pose={[9, -4, 1]} spin={7} className="p-4 pb-9 sm:p-8 lg:p-10">
      <Screws />
      <div className="bezel">
        <div aria-live="polite" className="screen flex min-h-36 flex-col justify-center gap-x-8 gap-y-1.5 px-5 py-4 md:min-h-24 md:flex-row md:items-center md:justify-between">
          <p className="title shrink-0 text-xl sm:text-2xl">{name}</p>
          <p className="leading-snug md:max-w-md">{text}</p>
          <p className="legend shrink-0 md:max-w-36 md:text-right">{count}</p>
        </div>
      </div>

      <div ref={board} className="circuit mt-8">
        {projects.map((project, i) => (
          <div key={project} className="stop stop-project" {...trunk(i)}>
            <i aria-hidden className="channel up" />
            <i aria-hidden className="channel down" />
            <i aria-hidden className="channel stub" data-lit={(awake && usedProjects.includes(i)) || undefined} />
            <i aria-hidden className="joint" />
            <button
              type="button"
              aria-pressed={byProject && pick.at === i}
              data-lit={usedProjects.includes(i) || undefined}
              onClick={() => setPick({ side: "project", at: i })}
              className="key w-full px-2"
            >
              {project}
            </button>
          </div>
        ))}

        {groups.map((group, g) => {
          const last = Math.max(-1, ...usedTech.filter((i) => Math.floor(i / PER_ROW) === g).map((i) => i % PER_ROW));
          return (
            <div key={group} role="group" aria-label={group} className="stop stop-group" {...trunk(g + projects.length, g)}>
              <i aria-hidden className="channel up" />
              <i aria-hidden className="channel down" />
              <i aria-hidden className="channel rail" data-lit={(awake && last >= 0) || undefined} style={{ "--last": last } as CSSProperties} />
              <i aria-hidden className="joint" />
              <p aria-hidden className="legend stop-label">
                {group}
              </p>
              <div className="stop-keys">
                {stack.slice(g * PER_ROW, (g + 1) * PER_ROW).map((t, c) => {
                  const i = g * PER_ROW + c;
                  const lit = awake && usedTech.includes(i);
                  return (
                    <div key={t.name} className="relative flex" style={{ "--col": c } as CSSProperties}>
                      <i aria-hidden className="channel drop" data-lit={lit || undefined} />
                      <button
                        type="button"
                        aria-pressed={!byProject && pick.at === i}
                        data-lit={lit || undefined}
                        onClick={() => setPick({ side: "tech", at: i })}
                        className="key w-full px-0.5 text-[0.8125rem] max-sm:[font-stretch:76%] lg:text-[0.9375rem]"
                      >
                        {t.name}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Device>
  );
}
