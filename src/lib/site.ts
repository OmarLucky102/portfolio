/** Links and facts used in more than one place. Edit them here. */
export const site = {
  name: "Omar AbdElaty",
  role: "Software engineer",
  // Set NEXT_PUBLIC_SITE_URL once there is a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  description:
    "Omar AbdElaty builds backends in Node.js, NestJS and Go, and the React apps on top of them. Cairo, open to remote and freelance work.",
  email: "omarabdelaty101@gmail.com",
  linkedin: "https://www.linkedin.com/in/omarlucky102/",
  github: "https://github.com/OmarLucky102",
  duckops: "https://github.com/OmarLucky102/duckops",
  tours: "https://github.com/OmarLucky102/tour-booking-app",
} as const;
