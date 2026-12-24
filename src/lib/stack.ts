export const projects = ["EuroInspect", "DuckOps", "Tour Booking", "MEAN training"] as const;

type Tech = { name: string; use: string; in: number[] };

/** Five technologies in each, in the order of the list below. */
export const groups = ["Backend", "Data and files", "Screens and live updates", "Security and delivery"];

/** What each technology was for, and which projects it plugs into. */
export const stack: Tech[] = [
  { name: "Node.js", use: "Runs EuroInspect and the Tour Booking API.", in: [0, 2, 3] },
  { name: "TypeScript", use: "EuroInspect is written in it, from the database to the screens.", in: [0] },
  { name: "NestJS", use: "EuroInspect's backend: one application split into six modules.", in: [0] },
  { name: "Express", use: "The Tour Booking API.", in: [2, 3] },
  { name: "Go", use: "DuckOps, where I worked on the HTTP API.", in: [1] },
  { name: "PostgreSQL", use: "EuroInspect's database, with its schema, migrations and indexes.", in: [0] },
  { name: "Prisma", use: "Queries and migrations in EuroInspect.", in: [0] },
  { name: "MongoDB", use: "Tours, reviews and users in the Tour Booking API.", in: [2, 3] },
  { name: "SeaweedFS", use: "Stores EuroInspect's photos and video on our own server, to avoid paying for cloud storage.", in: [0] },
  { name: "FFmpeg", use: "Compresses EuroInspect's video in the background.", in: [0] },
  { name: "React", use: "EuroInspect's dashboard, and this site.", in: [0] },
  { name: "TanStack Query", use: "Loads EuroInspect's data in React and keeps it fresh.", in: [0] },
  { name: "Zod", use: "Checks what people type in EuroInspect before it is sent.", in: [0] },
  { name: "Angular", use: "The A in MEAN. I learned it in training in 2025.", in: [3] },
  { name: "SSE", use: "Server-Sent Events. DuckOps uses them to show an answer while it is being written.", in: [1] },
  { name: "JWT", use: "Sign-in for EuroInspect and the Tour Booking API.", in: [0, 2] },
  { name: "Docker", use: "EuroInspect runs on Docker Compose.", in: [0] },
  { name: "Nginx", use: "Sits in front of EuroInspect on the server.", in: [0] },
  { name: "GitHub Actions", use: "Checks, tests and builds EuroInspect on every push.", in: [0] },
  { name: "Jest", use: "263 unit tests in EuroInspect.", in: [0] },
];

export const projectNotes = [
  "My work at Euro Assist. I built all of it, so it uses the most.",
  "Written in Go. I was one of two backend developers.",
  "A smaller API in Express and MongoDB.",
  "120 hours at NTI, then ITI, in summer 2025.",
];

/** Lets the search box plug something in on the patch bay. */
export const PLUG = "plug";
