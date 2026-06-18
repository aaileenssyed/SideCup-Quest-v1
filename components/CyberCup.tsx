const binaryLines = ["0101", "1100", "0011", "1010", "0110", "1001", "1110", "0001"];

export function CyberCup() {
  return (
    <div className="relative mx-auto flex min-h-[340px] w-full max-w-xl items-end justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-black/25 p-8 shadow-2xl scanlines binary-noise sm:min-h-[460px]">
      <div className="absolute bottom-0 h-36 w-[105%] border border-stadium-green/20 bg-stadium-green/5 stadium-oval shadow-glow" />
      <div className="absolute bottom-6 h-24 w-[76%] border border-stadium-gold/20 bg-stadium-gold/5 stadium-oval" />
      <div className="absolute bottom-16 h-20 w-[46%] border border-white/10 bg-white/5 stadium-oval" />

      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-stadium-black via-stadium-black/70 to-transparent" />

      <div className="relative z-10 animate-rise">
        <div className="relative mx-auto h-64 w-56 animate-floaty sm:h-80 sm:w-72">
          <div className="absolute inset-x-6 top-4 h-52 rounded-[44%] bg-gradient-to-b from-stadium-gold via-orange-500 to-stadium-amber opacity-95 trophy-shell shadow-goldGlow sm:h-64" />
          <div className="absolute inset-x-12 top-12 grid grid-cols-2 gap-2 font-mono text-xs font-black leading-none text-stadium-black/75 sm:text-sm">
            {binaryLines.map((line, index) => (
              <span key={`${line}-${index}`} className={index % 2 ? "text-right" : ""}>
                {line}
              </span>
            ))}
          </div>
          <div className="absolute left-1/2 top-24 h-24 w-24 -translate-x-1/2 rounded-full border border-white/25 bg-white/10 blur-sm" />
          <div className="absolute bottom-2 left-1/2 h-12 w-32 -translate-x-1/2 rounded-t-3xl border border-stadium-gold/40 bg-stadium-gold/20" />
          <div className="absolute bottom-0 left-1/2 h-6 w-44 -translate-x-1/2 rounded-full bg-stadium-gold/70 shadow-goldGlow" />
        </div>
      </div>

      <div className="absolute left-4 top-5 font-mono text-xs text-stadium-green/70 sm:left-6 sm:top-6">
        &gt; cup.render()<span className="animate-blink">_</span>
      </div>
      <div className="absolute right-5 top-8 h-3 w-3 rounded-full bg-stadium-green shadow-glow animate-pulseGlow" />
    </div>
  );
}
