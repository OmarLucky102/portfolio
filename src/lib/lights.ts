"use client";

import { useSyncExternalStore } from "react";

const isOn = () => document.documentElement.dataset.lights === "on";

export function setLights(on: boolean) {
  document.documentElement.dataset.lights = on ? "on" : "off";
  try {
    localStorage.lights = on ? "on" : "off";
  } catch {
    // Private windows may refuse storage. The switch still works for this visit.
  }
  window.dispatchEvent(new Event("lights"));
}

export const toggleLights = () => setLights(!isOn());

export function useLights() {
  return useSyncExternalStore(
    (changed) => {
      window.addEventListener("lights", changed);
      return () => window.removeEventListener("lights", changed);
    },
    isOn,
    () => false,
  );
}
