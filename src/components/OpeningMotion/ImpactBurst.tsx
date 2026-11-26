import type { CSSProperties } from "react";

const sparks = Array.from({ length: 38 }, (_, index) => {
  // Deterministic variation keeps the server-rendered burst identical after hydration.
  const direction = index % 4 === 0 ? -1 : 1;
  const reach = direction * (9 + (index * 13) % 29);
  const rise = -3 - (index * 11) % 24;
  const isStreak = index % 5 === 0;
  return {
    "--spark-left": `${12 + (index * 17) % 76}%`,
    "--spark-top": `${14 + (index * 23) % 72}%`,
    "--spark-x": `${reach}vmin`,
    "--spark-y": `${rise}vmin`,
    "--spark-drop": `${3 + (index * 7) % 17}vmin`,
    // Stable angles and stagger keep the prerendered burst identical after hydration.
    "--spark-angle": `${Math.atan2(rise, reach) * 180 / Math.PI}deg`,
    "--spark-delay": `${isStreak ? (index * 7) % 24 : (index * 19) % 66}ms`,
    "--spark-time": `${420 + (index * 37) % 340}ms`,
    "--spark-length": `${isStreak ? 23 + index % 21 : 4 + index % 11}px`,
  } as CSSProperties;
});

export function ImpactBurst() {
  return <div className="impact-burst" aria-hidden="true">
    <i className="impact-flash" />
    {sparks.map((style, index) => (
      <i key={index} className={index % 5 === 0 ? "impact-spark impact-spark-streak" : "impact-spark"} style={style} />
    ))}
  </div>;
}
