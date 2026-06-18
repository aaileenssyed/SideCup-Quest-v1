import Link from "next/link";

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-stadium-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-stadium-gold/50 bg-stadium-gold/10 font-mono text-lg font-black text-stadium-gold shadow-goldGlow">
            01
          </span>
          <span>
            <span className="block text-sm font-black uppercase tracking-[0.25em] text-white">
              SideQuest Cup
            </span>
            <span className="hidden text-xs text-stadium-green/80 sm:block">
              matchday cyber lab hub
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 text-sm font-bold">
          <Link
            href="/about"
            className="rounded-full border border-white/10 px-4 py-2 text-white/80 transition hover:border-stadium-green/40 hover:text-stadium-green"
          >
            About
          </Link>
          <Link
            href="/reports"
            className="hidden rounded-full border border-white/10 px-4 py-2 text-white/80 transition hover:border-stadium-gold/40 hover:text-stadium-gold sm:inline-flex"
          >
            Reports
          </Link>
        </div>
      </div>
    </nav>
  );
}
