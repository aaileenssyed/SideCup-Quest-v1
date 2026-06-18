import Link from "next/link";
import { getSidequest } from "@/lib/sidequests";

export function ModulePage({ slug }: { slug: string }) {
  const sidequest = getSidequest(slug);

  if (!sidequest) {
    return null;
  }

  return (
    <main className="min-h-screen bg-stadium-black text-white terminal-grid">
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex rounded-full border border-white/10 bg-black/30 px-4 py-2 font-mono text-sm font-bold text-stadium-green transition hover:border-stadium-green/50"
        >
          ← back to SideQuest Cup
        </Link>

        <section className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-stadium-panel/90 shadow-2xl">
          <div className={`h-2 bg-gradient-to-r ${sidequest.accent}`} />
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div>
              <p className="font-mono text-sm font-black uppercase tracking-[0.3em] text-stadium-green">
                {sidequest.eyebrow}
              </p>
              <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
                {sidequest.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                {sidequest.description}
              </p>

              <div className="mt-8 inline-flex rounded-full border border-stadium-gold/25 bg-stadium-gold/10 px-4 py-2 text-sm font-bold text-stadium-gold">
                Version 1 placeholder • dashboard coming next
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                Planned features
              </p>
              <div className="mt-4 space-y-3">
                {sidequest.plannedFeatures.map((feature) => (
                  <div key={feature} className="flex gap-3 rounded-2xl bg-white/[0.055] p-4">
                    <span className="mt-1 h-2 w-2 rounded-full bg-stadium-green shadow-glow" />
                    <span className="text-sm leading-6 text-white/75">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-[2rem] border border-white/10 bg-black/35 p-6 sm:p-8">
          <p className="font-mono text-sm font-black uppercase tracking-[0.25em] text-stadium-gold">
            What this demonstrates
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {sidequest.demonstrates.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 text-white/75">
                {item}
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
