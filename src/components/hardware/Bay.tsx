"use client";

import { useRef, type ReactNode } from "react";

type Props = {
  /** Where the light in this bay comes from. */
  light: "lamp" | "window" | "disc" | "edge" | "dots";
  className?: string;
  children: ReactNode;
};

/** The lit stand a device is shown on. A soft light follows the mouse. */
export function Bay({ light, className = "", children }: Props) {
  const torch = useRef<HTMLElement>(null);
  return (
    <div
      className={`bay ${className}`}
      data-light={light}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !torch.current) return;
        const box = e.currentTarget.getBoundingClientRect();
        torch.current.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px)`;
      }}
    >
      <i ref={torch} aria-hidden className="torch" />
      {children}
    </div>
  );
}

/** Facts about a project, on a maker's plate. */
export function Plate({ facts, className = "" }: { facts: [name: string, value: string][]; className?: string }) {
  return (
    <dl className={`plate ${className}`}>
      {facts.map(([name, value]) => (
        <div key={name} className="flex items-baseline justify-between gap-6 border-line py-2.5 not-first:border-t">
          <dt className="text-soft">{name}</dt>
          <dd className="text-right font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
