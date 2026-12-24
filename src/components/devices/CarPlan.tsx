/** A car seen from above, cut into the panels an inspector checks. */
export type Panel = { id: string; name: string; d: string; mirror?: boolean };

const side = [
  ["front fender", "M38 50 L46 53 L45 113 L33 117 L32 74 Z"],
  ["front door", "M33 121 L45 117 L56 151 L56 199 L31 199 Z"],
  ["rear door", "M31 203 L56 203 L56 251 L46 284 L31 271 Z"],
  ["rear fender", "M31 276 L46 289 L46 350 L38 347 L33 318 Z"],
] as const;

export const panels: Panel[] = [
  { id: "front-bumper", name: "Front bumper", d: "M38 45 C44 17 70 10 100 10 C130 10 156 17 162 45 L153 49 C148 30 128 24 100 24 C72 24 52 30 47 49 Z" },
  { id: "hood", name: "Hood", d: "M50 51 C54 33 74 28 100 28 C126 28 146 33 150 51 L151 109 C130 99 70 99 49 109 Z" },
  { id: "windshield", name: "Windshield", d: "M50 114 C72 103 128 103 150 114 L140 147 C122 141 78 141 60 147 Z" },
  { id: "roof", name: "Roof", d: "M60 151 C78 145 122 145 140 151 L140 252 C122 257 78 257 60 252 Z" },
  { id: "rear-window", name: "Rear window", d: "M60 256 C78 261 122 261 140 256 L149 285 C128 294 72 294 51 285 Z" },
  { id: "trunk", name: "Trunk", d: "M50 290 C72 299 128 299 150 290 L150 350 C146 365 126 369 100 369 C74 369 54 365 50 350 Z" },
  { id: "rear-bumper", name: "Rear bumper", d: "M41 353 C46 380 70 388 100 388 C130 388 154 380 159 353 L153 353 C148 369 128 373 100 373 C72 373 52 369 47 353 Z" },
  ...side.map(([name, d]) => ({ id: `left-${name}`, name: `Left ${name}`, d })),
  ...side.map(([name, d]) => ({ id: `right-${name}`, name: `Right ${name}`, d, mirror: true })),
];

export const mirrored = "translate(200 0) scale(-1 1)";

export function Wheels() {
  return (
    <g fill="currentColor" opacity="0.55">
      {[70, 296].map((y) => (
        <g key={y}>
          <rect x="24" y={y} width="9" height="44" rx="4" />
          <rect x="167" y={y} width="9" height="44" rx="4" />
        </g>
      ))}
    </g>
  );
}

/** The plain drawing, for small screens that only show it. */
export function CarDrawing({ className }: { className?: string }) {
  return (
    <svg viewBox="16 4 168 390" aria-hidden className={className}>
      <Wheels />
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
        {panels.map((p) => (
          <path key={p.id} d={p.d} pathLength={1} className="draw" transform={p.mirror ? mirrored : undefined} />
        ))}
      </g>
    </svg>
  );
}
