// Conceptual abstract visuals (no real screenshots available).
export function HeroVisual() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <g className="drift">
        <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeOpacity=".15" />
        <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeOpacity=".6" strokeDasharray="2 10" />
        <circle cx="380" cy="200" r="5" className="fill-foreground" />
      </g>
      <g className="drift-rev">
        <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeOpacity=".2" />
        <rect x="194" y="74" width="12" height="12" className="fill-accent" stroke="currentColor" />
      </g>
      <circle cx="200" cy="200" r="60" className="fill-accent" />
      <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeOpacity=".2" />
      <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeOpacity=".2" />
      <text x="200" y="206" textAnchor="middle" className="fill-foreground font-mono" fontSize="14">T × B</text>
    </svg>
  );
}

export function ProjectVisual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="grid h-full w-full grid-cols-6 grid-rows-4 gap-2 p-6 md:p-10">
        <div className="col-span-2 row-span-4 rounded-sm bg-ink-foreground/5 p-3">
          {[0, 1, 2, 3, 4].map((k) => <div key={k} className={`mb-2 h-2 rounded-full ${k === 1 ? "w-3/4 bg-accent" : "w-2/3 bg-ink-foreground/20"}`} />)}
        </div>
        {[60, 85, 40].map((h, k) => (
          <div key={k} className="col-span-4 row-span-1 flex items-end gap-1 rounded-sm bg-ink-foreground/5 p-2 sm:col-span-4">
            {Array.from({ length: 14 }).map((_, j) => (
              <div key={j} className={j === 9 ? "flex-1 bg-accent" : "flex-1 bg-ink-foreground/25"} style={{ height: `${20 + ((j * 37 + h) % 70)}%` }} />
            ))}
          </div>
        ))}
        <div className="col-span-4 row-span-1 flex items-center justify-between rounded-sm bg-ink-foreground/5 px-3 font-mono text-[10px] text-ink-muted">
          <span>SALES</span><span>STOCK</span><span>STAFF</span><span>FINANCE</span>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="grid h-full w-full grid-cols-7 content-center gap-2 p-8 md:p-12">
        {Array.from({ length: 28 }).map((_, k) => (
          <div key={k} className={`aspect-square rounded-full border border-ink-line ${[4, 11, 17, 23].includes(k) ? "bg-accent" : [2, 9, 20].includes(k) ? "bg-ink-foreground/30" : ""}`} />
        ))}
      </div>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 400 260" className="h-full w-full p-6" aria-hidden="true">
        {Array.from({ length: 150 }).map((_, k) => {
          const x = 20 + (k % 15) * 25, y = 20 + Math.floor(k / 15) * 23;
          return <circle key={k} cx={x} cy={y} r={k === 67 ? 7 : 2} className={k === 67 ? "fill-accent" : "fill-ink-foreground"} fillOpacity={k === 67 ? 1 : 0.25} />;
        })}
        <text x="380" y="250" textAnchor="end" className="fill-ink-muted font-mono" fontSize="11">1 / 150</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full p-6" aria-hidden="true">
      <circle cx="200" cy="130" r="22" className="fill-accent" />
      {Array.from({ length: 10 }).map((_, k) => {
        const a = (k / 10) * Math.PI * 2, x = 200 + Math.cos(a) * 100, y = 130 + Math.sin(a) * 90;
        return <g key={k}><line x1="200" y1="130" x2={x} y2={y} className="stroke-ink-foreground" strokeOpacity=".2" /><circle cx={x} cy={y} r="6" className="fill-ink-foreground" fillOpacity=".5" /></g>;
      })}
      <text x="380" y="250" textAnchor="end" className="fill-ink-muted font-mono" fontSize="11">10+</text>
    </svg>
  );
}
