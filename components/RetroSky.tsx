export function RetroSky({ compact = false }: { compact?: boolean }) {
  // Deterministic coordinates: no hydration mismatch, canvas loop or network request.
  const stars = Array.from({ length: 68 }, (_, i) => ({
    x: ((i * 137.508 + 37) % 360) / 360 * 100,
    y: ((i * 97.31 + 19) % 290) / 290 * 68,
    size: i % 13 === 0 ? 2 : 1,
    delay: -(i % 17) * 0.63,
    duration: 5 + (i % 7),
    opacity: 0.22 + (i % 5) * 0.095,
  }));
  return (
    <div className={"retro-sky" + (compact ? " retro-sky--compact" : "")} aria-hidden="true">
      <div className="retro-stars">
        {stars.map((s, i) => (
          <span key={i} style={{
            left: s.x + "%", top: s.y + "%", width: s.size, height: s.size,
            opacity: s.opacity, animationDelay: s.delay + "s",
            animationDuration: s.duration + "s",
          }} />
        ))}
      </div>
      <div className="retro-horizon">
        <div className="retro-grid" />
      </div>
      <div className="retro-shade" />
    </div>
  );
}
