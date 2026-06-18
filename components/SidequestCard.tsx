import Link from "next/link";
import type { Sidequest } from "@/lib/sidequests";

export function SidequestCard({ sidequest }: { sidequest: Sidequest }) {
  return (
    <Link
      href={`/${sidequest.slug}`}
      className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-stadium-green/40 hover:bg-white/[0.085]"
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${sidequest.accent}`} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-stadium-green/80">
            {sidequest.eyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-black text-white">{sidequest.title}</h3>
          <p className="mt-1 text-sm font-bold text-stadium-gold">{sidequest.shortTitle}</p>
        </div>
        <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-bold text-white/70">
          {sidequest.status}
        </span>
      </div>
      <p className="mt-4 min-h-[90px] text-sm leading-6 text-white/65">{sidequest.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {sidequest.demonstrates.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs font-semibold text-white/70"
          >
            {skill.split(" ").slice(0, 3).join(" ")}
          </span>
        ))}
      </div>
      <div className="mt-6 font-mono text-sm font-black text-stadium-green transition group-hover:translate-x-1">
        open sidequest →
      </div>
    </Link>
  );
}
