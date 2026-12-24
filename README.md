# Omar AbdElaty, portfolio

My work as a software engineer, shown as equipment you can switch on, turn and take apart.

**[omar-abdelaty.vercel.app](https://omar-abdelaty.vercel.app)**

[![The top of the site: a painted console with a car drawn on its screen, a dial and a power switch](src/app/opengraph-image.jpg)](https://omar-abdelaty.vercel.app)

![Next.js 16](https://img.shields.io/badge/Next.js-16-0d1c20)
![React 19](https://img.shields.io/badge/React-19-0d1c20)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-0d1c20)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0d1c20)

## What you can try

| Device | What it does |
| --- | --- |
| **Console** | Turn the knob to pick a project, then slide to scan it. |
| **Inspection scanner** | Mark damage on a car, send it, and a report comes out. |
| **Take-apart scanner** | Comes apart as you scroll, to follow a video from upload to storage. |
| **Token box** | Shows how reusing a stolen sign-in token closes every session. |
| **DuckOps terminal** | An AI security assistant that asks before it runs a command. You can say no. |
| **API tester** | Send requests to a small copy of the Tour Booking API as nobody, a guide or an admin. |
| **Patch panel** | Press a project to light up the technologies behind it, or the other way round. |
| **Tuner** | Tune through the years to see what I was doing each month. |
| **Brief machine** | Flip the board, print a note about your project and send it to me. |

`Ctrl K` searches the whole page, and the switch in the header turns the lights on or off.

![The take-apart scanner, open in the middle of the scroll, with the video at the FFmpeg queue](docs/take-apart-scanner.jpg)

## How it is built

- **HTML and CSS only.** Every device is drawn with markup, gradients and CSS transforms. There is no 3D, canvas or animation library.
- **Three runtime dependencies:** Next.js, React and React DOM.
- **Static pages.** Everything is rendered at build time and served from Vercel.
- **Light on the network.** About 315 KB of code, styles and fonts, measured in December 2026, before the photo and film.
- **Accessible.** The page respects reduced motion, and text contrast is checked with the lights on and off.

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/OmarLucky102/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production version |
| `npm run start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

No environment variables are needed. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to its full address.

## Project structure

```text
src/
├── app/                 The page, its text, global styles and metadata
├── components/
│   ├── devices/         The interactive devices and their parts
│   ├── hardware/        Shared parts: the painted body, knob, lamps and stand
│   └── shell/           Search and the light switch
└── lib/                 Links, projects, technologies, work history and the sample API
public/media/            Photo and the DuckOps film
```

## Publishing

Vercel publishes every push to `main`.

## About the projects shown

- **EuroInspect** belongs to Euro Assist. Its devices are drawings with made-up data. This repository holds no screens, code or data from the real product.
- **[DuckOps](https://github.com/OmarLucky102/duckops)** was a graduation project by a team of five. I was one of its two backend developers.
- **[Tour Booking API](https://github.com/OmarLucky102/tour-booking-app)** is my own project in Express and MongoDB.

This repository has no open-source licence, so please ask before reusing the code, text or images.

## Contact

I'm open to full-time roles and freelance projects, in Cairo or remote. Reach me through [the site](https://omar-abdelaty.vercel.app/#contact) or on [LinkedIn](https://www.linkedin.com/in/omarlucky102/).
