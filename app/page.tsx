import Link from "next/link";
import { CyberCup } from "@/components/CyberCup";
import { Nav } from "@/components/Nav";
import { SidequestCard } from "@/components/SidequestCard";
import { sidequests } from "@/lib/sidequests";

const terminalLines = [
  "> initializing sidequest cup...",
  "> loading matchday systems...",
  "> analyst mode: standby",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-stadium-black text-white terminal-grid">
      <Nav />

      <section className="relative mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(255,184,77,0.14),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(41,255,147,0.10),transparent_30%)]" />

        <section className="space-y-7">
          <div className="inline-flex rounded-full border border-stadium-green/20 bg-stadium-green/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-stadium-green">
            matchday cyber sidequests
          </div>

          <div className="space-y-3 font-mono text-sm text-stadium-green/75">
            {terminalLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div>
            <h1 className="max-w-3xl text-6xl font-black leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Can you keep matchday online?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              SideQuest Cup is a cyber lab hub for SOC/NOC thinking, network architecture,
              IAM access reviews, uptime monitoring, domain threat awareness, and fan safety.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#sidequests"
              className="rounded-full bg-stadium-green px-6 py-3 text-center font-black text-stadium-black shadow-glow transition hover:-translate-y-0.5"
            >
              Choose a sidequest
            </a>
            <Link
              href="/about"
              className="rounded-full border border-white/15 bg-white/[0.055] px-6 py-3 text-center font-black text-white transition hover:-translate-y-0.5 hover:border-stadium-gold/50"
            >
              Why this exists
            </Link>
          </div>
        </section>

        <section className="relative">
          <CyberCup />
        </section>
      </section>

      <section id="sidequests" className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-sm font-black uppercase tracking-[0.3em] text-stadium-gold">
              missions unlocked
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              Pick your dashboard.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/55">
            Version 1 ships the hub, About page, and module placeholders. Each dashboard will be
            built one at a time with simulated data only.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sidequests.map((sidequest) => (
            <SidequestCard key={sidequest.slug} sidequest={sidequest} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055]">
          <div className="flex w-max animate-marquee gap-8 px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.22em] text-white/45">
            <span>simulated data only</span>
            <span>no real infrastructure testing</span>
            <span>mobile-first dashboards</span>
            <span>built for learning proof</span>
            <span>safe cyber labs</span>
            <span>simulated data only</span>
            <span>no real infrastructure testing</span>
            <span>mobile-first dashboards</span>
            <span>built for learning proof</span>
            <span>safe cyber labs</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm leading-6 text-white/45 sm:px-6 lg:px-8">
        Educational cybersecurity project using simulated data only. Not affiliated with FIFA, the World Cup,
        teams, stadiums, ticketing providers, or event infrastructure.
      </footer>
    </main>
  );
}
