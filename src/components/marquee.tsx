const items = ["JAVA · SPRING BOOT", "NESTJS", "BUN · HONO", "NEXT.JS", "REACT", "ANGULAR", "POSTGRESQL", "AWS", "GCP", "DOCKER"];

export function Marquee() {
  const row = items.flatMap((i) => [i, "✦"]);
  return (
    <div aria-hidden="true" className="overflow-hidden whitespace-nowrap bg-crimson py-4">
      <div className="animate-marquee inline-flex gap-11 font-display text-[34px] tracking-wide">
        {[...row, ...row].map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>
    </div>
  );
}
