import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-stadium-black text-white terminal-grid">
      <Nav />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/" className="font-mono text-sm font-bold text-stadium-green">
          ← back to SideQuest Cup
        </Link>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-stadium-panel/90 p-6 shadow-2xl sm:p-10">
          <p className="font-mono text-sm font-black uppercase tracking-[0.3em] text-stadium-gold">
            reports
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
            Build notes, screenshots, and lessons learned.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
            This section will collect project writeups, screenshots, module summaries, what changed between
            versions, and the skills demonstrated by each dashboard.
          </p>
        </section>
      </section>
    </main>
  );
}
