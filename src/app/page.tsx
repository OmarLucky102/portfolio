import type { ReactNode } from "react";
import { Badge } from "@/components/devices/Badge";
import { Boards } from "@/components/devices/Boards";
import { BriefMachine } from "@/components/devices/BriefMachine";
import { Console } from "@/components/devices/Console";
import { DuckTerminal } from "@/components/devices/DuckTerminal";
import { PatchBay } from "@/components/devices/PatchBay";
import { Scanner } from "@/components/devices/Scanner";
import { TokenBox } from "@/components/devices/TokenBox";
import { TourTester } from "@/components/devices/TourTester";
import { Tuner } from "@/components/devices/Tuner";
import { Bay, Plate } from "@/components/hardware/Bay";
import { Finder } from "@/components/shell/Finder";
import { LightSwitch } from "@/components/shell/LightSwitch";
import { site } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[86rem] px-5 sm:px-8 lg:px-12";
const h2 = "title text-[clamp(2.25rem,4.8vw,4.25rem)]";
const h3 = "title text-2xl sm:text-[2.125rem]";
const lead = "text-xl leading-snug";

const nav = [["Work", "euroinspect"], ["Technologies", "stack"], ["Experience", "experience"], ["Services", "services"], ["Contact", "contact"]];

const changes = [
  { what: "Photos and video", before: "Sent over messaging apps", now: "Uploaded from the phone into the dashboard" },
  { what: "Sending a long video", before: "Could time out after a minute", now: "Saved in about 150 ms, compressed later" },
  { what: "Time per inspection", before: "Set by a five-year-old system", now: "30–35% shorter, by the team's own estimate" },
];

const services = [
  { name: "APIs and backends", text: "Sign-in, permissions, uploads, reports and the database behind them, with tests and documentation your next developer can use." },
  { name: "Dashboards and internal tools", text: "A React app your team works in every day, on a backend I build or one you already have." },
  { name: "Replacing an old system", text: "I learn how your team works today, rebuild the system around that, and move you over. EuroInspect was exactly this." },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="overflow-x-clip pt-24 sm:pt-32 lg:pt-40">
      <div className={wrap}>
        <div className="grid items-end gap-x-16 gap-y-6 border-t border-line pt-8 lg:grid-cols-[1.25fr_1fr]">
          <h2 id={`${id}-title`} className={h2}>
            {title}
          </h2>
          {intro && <p className={`max-w-xl ${lead} lg:pb-2`}>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-black">
        Skip to content
      </a>

      <header className="bar">
        <div className={`${wrap} flex h-16 items-center gap-x-4 sm:gap-x-6`}>
          <a href="#main" className="mr-auto flex min-h-11 items-center font-bold">
            {site.name}
          </a>
          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex">
              {nav.map(([name, to]) => (
                <li key={to}>
                  <a href={`#${to}`} className="link flex min-h-11 items-center px-3 font-medium decoration-transparent">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Finder />
          <LightSwitch />
        </div>
      </header>

      <main id="main" className="pb-24 sm:pb-32">
        <section aria-labelledby="name" className="hero overflow-x-clip">
          <div className={`${wrap} grid items-center gap-x-12 gap-y-14 pt-14 pb-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1fr_1.6fr] lg:py-12`}>
            <div>
              <h1 id="name" className="title text-[clamp(3rem,13vw,5.75rem)] lg:text-[clamp(3rem,5.2vw,5.25rem)]">
                Omar AbdElaty
              </h1>
              <p className="mt-7 max-w-md text-xl leading-snug sm:text-2xl">
                I build backends in Node.js, NestJS and Go, and the React apps people use on top of them.
              </p>
              <p className="mt-4 max-w-md text-soft">Software engineer in Cairo. Open to full-time roles and freelance projects, remote included.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#euroinspect" data-main className="action">
                  See my work
                </a>
                <a href="#contact" className="action">
                  Contact me
                </a>
              </div>
            </div>
            <Console />
          </div>
        </section>

        <Section
          id="euroinspect"
          title="EuroInspect"
          intro="The platform Euro Assist uses to inspect vehicles. I rebuilt it alone, from the database to the React screens, for about 100 people."
        >
          <div className="mt-12 grid items-center gap-x-16 gap-y-10 lg:mt-16 xl:grid-cols-[1.35fr_1fr]">
            <Bay light="lamp" className="px-5 py-14 sm:py-20">
              <Scanner />
            </Bay>
            <div>
              <dl>
                {changes.map((c) => (
                  <div key={c.what} className="border-t border-line py-6 first:border-0">
                    <dt className="font-bold">{c.what}</dt>
                    <dd className="mt-2">
                      <span className="block text-soft line-through decoration-1">{c.before}</span>
                      <span className="mt-1 block text-xl leading-snug font-medium">{c.now}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-line pt-6 text-soft">The scanner is a demo I drew for this page, with made-up data. It is not a screen from the real product.</p>
            </div>
          </div>

          <div className="mt-20 lg:mt-32">
            <Boards>
              <h3 className={h3}>What happens to a video</h3>
              <p className="mt-5 max-w-md text-lg">Uploads used to fail when a video was long. Scroll to follow one through the system and see why they don&apos;t any more.</p>
            </Boards>
          </div>

          <div className="mt-20 grid items-center gap-x-16 gap-y-12 lg:mt-32 lg:grid-cols-[1.25fr_1fr]">
            <div className="lg:order-2">
              <h3 className={h3}>A stolen login locks itself out</h3>
              <p className="mt-5 max-w-lg text-lg">
                Each sign-in token works once, then it is replaced. If a used one comes back, someone copied it, and the system closes every session for that person.
              </p>
              <Plate
                className="mt-9 max-w-md"
                facts={[
                  ["People using it", "About 100"],
                  ["Roles", "7"],
                  ["Photos in one upload", "Up to 36"],
                  ["Unit tests", "263"],
                ]}
              />
            </div>
            <Bay light="edge" className="px-5 py-14 sm:px-14 sm:py-20">
              <TokenBox />
            </Bay>
          </div>
        </Section>

        <Section
          id="duckops"
          title="DuckOps"
          intro="An AI security assistant that lives in the terminal. It can run real commands on your computer, so it asks you first. Try saying no."
        >
          <Bay light="dots" className="mt-12 px-4 py-12 sm:px-12 sm:py-20 lg:mt-16 lg:px-24">
            <DuckTerminal />
          </Bay>
          <p className="mt-5 text-soft">This conversation is scripted and the file in it is made up. The command is real.</p>
          <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="max-w-xl text-lg">
                Our graduation project. I worked on the HTTP API, live streaming of the answers, sessions, and the permissions you just used.
              </p>
              <a href={site.duckops} className="link mt-3 inline-flex min-h-11 items-center text-lg font-semibold">
                DuckOps on GitHub
              </a>
            </div>
            <Plate
              facts={[
                ["Written in", "Go"],
                ["Team", "5 people"],
                ["My part", "Backend, one of two"],
                ["Built", "Nov 2025 to Jul 2026"],
              ]}
            />
          </div>
        </Section>

        <Section id="tours" title="Tour Booking API" intro="A smaller project in Express and MongoDB. Pick a request, choose who is signed in, and send it.">
          <div className="mt-12 grid items-center gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-[1.9fr_1fr]">
            <Bay light="disc" className="px-4 py-12 sm:px-14 sm:py-16">
              <TourTester />
            </Bay>
            <div>
              <h3 className={h3}>Try to delete a tour</h3>
              <p className="mt-5 max-w-md text-lg">Nobody gets a 401, a guide gets a 403, and only an admin can do it.</p>
              <p className="mt-4 max-w-md text-soft">
                This copy runs in your browser with the sample tours and rules from the repository, and shortens the replies.
              </p>
              <a href={site.tours} className="link mt-4 inline-flex min-h-11 items-center text-lg font-semibold">
                Tour Booking on GitHub
              </a>
            </div>
          </div>
        </Section>

        <Section id="stack" title="What I work with" intro="Press a project to light up everything it runs on, or a technology to see where I used it.">
          <Bay light="lamp" className="mt-12 px-4 py-12 sm:px-10 sm:py-20 lg:mt-16 lg:px-20">
            <PatchBay />
          </Bay>
        </Section>

        <Section id="experience" title="Experience">
          <div className="mt-12 lg:mt-14">
            <Tuner />
          </div>
        </Section>

        <section id="services" aria-labelledby="services-title" className="mt-24 overflow-x-clip sm:mt-32 lg:mt-40">
          <div className={wrap}>
            <div className="grid gap-x-16 border-t border-line lg:grid-cols-[1fr_1.6fr]">
              <Badge />
              <div className="pt-14 lg:pt-24">
                <h2 id="services-title" className={h2}>
                  Work with me
                </h2>
                <ul className="mt-10">
                  {services.map((s) => (
                    <li key={s.name} className="grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[14rem_1fr]">
                      <h3 className="text-xl leading-snug font-bold">{s.name}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-line pt-7 text-lg">
                  Hiring for a team? I&apos;m looking for backend or full-stack roles, in Cairo or remote. I speak Arabic and English.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="overflow-x-clip pt-24 sm:pt-32 lg:pt-40">
          <div className={`${wrap} grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]`}>
            <div>
              <h2 id="contact-title" className="title text-[clamp(3rem,7.5vw,6.75rem)]">
                Let’s talk
              </h2>
              <p className={`mt-7 max-w-md ${lead}`}>Flip the board until it says what you need, print the note, and send it. I&apos;ll reply with questions or a plan.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${site.email}`} data-main className="action">
                  Email me
                </a>
                <a href={site.linkedin} className="action">
                  LinkedIn
                </a>
                <a href={site.github} className="action">
                  GitHub
                </a>
              </div>
            </div>
            <Bay light="window" className="px-4 py-12 sm:px-12 sm:py-20">
              <BriefMachine />
            </Bay>
          </div>
        </section>
      </main>
    </>
  );
}
