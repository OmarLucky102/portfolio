"use client";

import { toggleLights, useLights } from "@/lib/lights";

export function LightSwitch() {
  const on = useLights();
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="legend max-sm:hidden">
        Lights
      </span>
      <button type="button" role="switch" aria-checked={on} aria-label="Lights" onClick={toggleLights} className="rocker" />
    </span>
  );
}
