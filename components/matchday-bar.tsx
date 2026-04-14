import { results } from "@/data/site-content";

export function MatchdayBar() {
  return (
    <div id="matchday" className="matchday-bar">
      {results.map((item) => (
        <div key={item.label} className="matchday-item">
          <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-fog)]">
            {item.label}
          </span>
          <strong className="mt-3 block text-2xl text-white">{item.value}</strong>
          <span className="mt-2 block text-sm text-white/70">{item.meta}</span>
        </div>
      ))}
    </div>
  );
}
