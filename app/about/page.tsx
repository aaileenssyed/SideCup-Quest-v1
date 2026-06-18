import Link from "next/link";
import { Nav } from "@/components/Nav";

const skillGroups = [
  "SOC/NOC alert triage",
  "Network segmentation",
  "IAM and access reviews",
  "Threat awareness",
  "Incident documentation",
  "AI-assisted building",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-stadium-black text-white terminal-grid">
      <Nav />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/" className="font-mono text-sm font-bold text-stadium-green">
          ← back to SideQuest Cup
        </Link>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-stadium-panel/90 p-6 shadow-2xl sm:p-10">
          <p className="font-mono text-sm font-black uppercase tracking-[0.3em] text-stadium-gold">
            about the build
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
            I learn better when the work has a story.
          </h1>
          <div className="mt-6 space-y-5 text-lg leading-8 text-white/70">
            <p>
              SideQuest Cup is a cybersecurity lab hub built around simulated matchday operations. Instead
              of studying SOC/NOC, networking, IAM, phishing awareness, uptime, and incident response as
              disconnected topics, this project turns them into one themed learning environment.
            </p>
            <p>
              The goal is not to test real event infrastructure. The goal is to create safe, portfolio-ready
              dashboards that show how security analysts, network teams, access reviewers, and support teams
              think through risk during high-pressure, high-traffic moments.
            </p>
            <p>
              This project is also an AI-assisted build. AI tools can help brainstorm, structure, and speed up
              development, but the product direction, safety boundaries, module design, writing, and validation
              still need human judgment.
            </p>
          </div>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((skill) => (
            <div key={skill} className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 font-bold text-white/75">
              {skill}
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-[2rem] border border-stadium-gold/20 bg-stadium-gold/10 p-6 sm:p-8">
          <p className="font-mono text-sm font-black uppercase tracking-[0.25em] text-stadium-gold">
            safety note
          </p>
          <p className="mt-4 leading-7 text-white/75">
            All data, domains, alerts, access requests, service states, and incidents in this project are
            simulated. This project does not scan, test, monitor, or represent any real tournament, team,
            stadium, ticketing, broadcast, vendor, or event infrastructure.
          </p>
        </section>
      </section>
    </main>
  );
}
