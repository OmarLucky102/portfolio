# Omar AbdElaty, portfolio

Next.js, React and Tailwind CSS. Every device on the page is HTML and CSS: no 3D library, no canvas.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

- `src/app/page.tsx`: the sections and all the text on the page.
- `src/app/globals.css`: the palette (lights off and on), and how the equipment looks and moves.
- `src/lib/site.ts`: email, links, site description.
- `src/lib/tours.ts`: the small copy of the Tour Booking API that runs in the page.
- `src/components/hardware`: the shared parts, such as the painted body, the knob and the lamps.
- `src/components/devices`: one file for each device.
- `public/media`: Omar's photo and the DuckOps film.

EuroInspect belongs to Euro Assist. The inspection device is a drawing with made-up data, so keep real screens out of it.

On Vercel the site address is picked up automatically. With a custom domain, set `NEXT_PUBLIC_SITE_URL`.

## Publishing

Live at https://omar-abdelaty.vercel.app. After a change, run `vercel deploy --prod` in this folder.
