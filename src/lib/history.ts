/** Months are counted from September 2022, the first one on the tuner. */
const START = { year: 2022, month: 8 };
export const LAST = 51; // December 2026

const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const monthName = (m: number) => {
  const at = START.month + m;
  return `${names[at % 12]} ${START.year + Math.floor(at / 12)}`;
};

/** January of each year, for the scale. */
export const years = [2023, 2024, 2025, 2026].map((year) => ({ year, at: (year - START.year) * 12 - START.month }));

export const history = [
  { from: 43, to: LAST, when: "Apr 2026 to now", what: "Software engineer, Euro Assist", detail: "Sole developer of EuroInspect, on-site in Cairo." },
  { from: 38, to: 46, when: "Nov 2025 to Jul 2026", what: "Backend developer, DuckOps", detail: "Graduation project, built by a team of five." },
  { from: 34, to: 36, when: "Jul to Sep 2025", what: "MEAN stack training, NTI and ITI", detail: "Scored 99% at NTI, in the top 100 of about 5,000 participants." },
  { from: 24, to: 32, when: "Sep 2024 to May 2025", what: "Team leader, MSP Game Committee", detail: "Ain Shams University. Led groups of about six at coding events." },
  { from: 0, to: 44, when: "Sep 2022 to May 2026", what: "B.Tech in Information Technology", detail: "6 October Technological University, software major. GPA 3.7 out of 4.0." },
];
