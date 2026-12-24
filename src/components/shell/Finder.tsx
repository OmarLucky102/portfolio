"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toggleLights } from "@/lib/lights";
import { site } from "@/lib/site";
import { PLUG, stack } from "@/lib/stack";

type Item = { name: string; note: string; words?: string; go: () => void };

const jump = (id: string) => () => {
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(null, "", `#${id}`);
};
const open = (url: string) => () => location.assign(url);

const items: Item[] = [
  { name: "EuroInspect", note: "Vehicle inspections", words: "work project euro assist car nestjs", go: jump("euroinspect") },
  { name: "DuckOps", note: "AI security assistant", words: "work project go terminal graduation", go: jump("duckops") },
  { name: "Tour Booking API", note: "Express and MongoDB", words: "work project", go: jump("tours") },
  { name: "Technologies", note: "What I used, and where", words: "skills stack", go: jump("stack") },
  { name: "Experience", note: "2022 to now", words: "cv resume education university job", go: jump("experience") },
  { name: "Services", note: "What I can build for you", words: "freelance hire", go: jump("services") },
  { name: "Contact", note: "Write me a note", words: "hire email talk", go: jump("contact") },
  { name: "Email", note: site.email, words: "contact mail", go: open(`mailto:${site.email}`) },
  { name: "LinkedIn", note: "Profile", go: open(site.linkedin) },
  { name: "GitHub", note: "Code", go: open(site.github) },
  { name: "Switch the lights", note: "Dark or light page", words: "theme mode", go: toggleLights },
  ...stack.map((t) => ({
    name: t.name,
    note: "See where I used it",
    words: `technology ${t.use}`,
    go: () => {
      jump("stack")();
      window.dispatchEvent(new CustomEvent(PLUG, { detail: t.name }));
    },
  })),
];

/** Search box for the whole page: Ctrl K, or the button in the header. */
export function Finder() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);

  const found = useMemo(() => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items.slice(0, 11);
    const hit = (i: Item) => words.every((w) => `${i.name} ${i.note} ${i.words ?? ""}`.toLowerCase().includes(w));
    const first = (i: Item) => (i.name.toLowerCase().startsWith(words[0]) ? 0 : 1);
    return items.filter(hit).sort((a, b) => first(a) - first(b));
  }, [text]);

  const show = () => {
    setText("");
    setAt(0);
    dialog.current?.showModal();
  };
  const choose = (item?: Item) => {
    if (!item) return;
    dialog.current?.close();
    // After closing, so the page can scroll and take focus back.
    setTimeout(item.go);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const move = (to: number) => {
    const next = (to + found.length) % found.length;
    setAt(next);
    document.getElementById(`found-${next}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  return (
    <>
      <button type="button" onClick={show} className="search">
        <svg aria-hidden viewBox="0 0 20 20" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4 4" />
        </svg>
        Search
        <kbd className="max-lg:hidden">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Search this page"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="finder"
      >
        <div className="p-4">
          <div className="bezel">
            <div className="screen">
              <input
                type="text"
                role="combobox"
                aria-label="Search"
                aria-expanded="true"
                aria-controls="found"
                aria-activedescendant={found.length ? `found-${at}` : undefined}
                autoComplete="off"
                spellCheck={false}
                autoFocus
                placeholder="A project, a technology, a link"
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setAt(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    if (found.length) move(at + (e.key === "ArrowDown" ? 1 : -1));
                  }
                  if (e.key === "Enter") {
                    e.preventDefault();
                    choose(found[at]);
                  }
                }}
                className="h-14 w-full bg-transparent px-4 text-lg outline-none placeholder:text-current/65"
              />
              <ul id="found" role="listbox" aria-label="Results" className="h-80 overflow-auto border-t border-current/25 p-2">
                {found.map((item, i) => (
                  <li
                    key={item.name}
                    id={`found-${i}`}
                    role="option"
                    aria-selected={i === at}
                    onPointerMove={() => setAt(i)}
                    onClick={() => choose(item)}
                    className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-1.5 aria-selected:bg-[#c8ffe9] aria-selected:text-[#06211f]"
                  >
                    <span className="font-bold">{item.name}</span>
                    <span className="truncate text-sm">{item.note}</span>
                  </li>
                ))}
                {found.length === 0 && <li className="px-3 py-3">Nothing here for “{text}”. Try a project or a technology.</li>}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
