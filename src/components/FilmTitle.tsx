import { useEffect, useRef } from "react";

export function FilmTitle() {
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = title.current;
    if (!heading) return;
    const edges = Array.from(heading.querySelectorAll<HTMLElement>(".film-title-sparks"));
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
    const lastBand = edges.map(() => -1);
    const lastBurst = edges.map(() => -Infinity);
    let frame = 0;

    function emit() {
      frame = 0;
      if (!motion.matches || document.hidden) return;
      const now = performance.now();
      edges.forEach((edge, row) => {
        const bounds = edge.getBoundingClientRect();
        const center = bounds.top + bounds.height / 2;
        if (center < 0 || center > innerHeight) return;
        // Distance gates emission on a slow drag; the time gate limits bursts during a fling.
        const band = Math.floor((innerHeight - center) / Math.max(55, innerHeight * .1));
        if (band === lastBand[row] || now - lastBurst[row] < 190) return;
        lastBand[row] = band;
        lastBurst[row] = now;
        const direction = (band + row) % 2 ? 1 : -1;
        const originY = 42 + (band * 13 + row * 7) % 28;
        for (let i = 0; i < 6; i++) {
          const spark = document.createElement("i");
          spark.className = i === 0 ? "impact-spark impact-spark-streak" : "impact-spark";
          const reach = direction * (16 + (i * 17 + band * 3) % 45);
          const rise = -8 - (i * 13 + band * 5) % 35;
          const style = spark.style;
          style.left = direction > 0 ? "98%" : "2%";
          style.top = originY + "%";
          style.setProperty("--spark-x", reach + "px");
          style.setProperty("--spark-y", rise + "px");
          style.setProperty("--spark-drop", (4 + (i * 11) % 17) + "px");
          style.setProperty("--spark-angle", Math.atan2(rise, reach) + "rad");
          style.setProperty("--spark-length", (i === 0 ? 13 : 3 + i) + "px");
          style.animationDuration = (290 + i * 29) + "ms";
          style.animationDelay = (i * 7) + "ms";
          spark.addEventListener("animationend", () => spark.remove(), { once: true });
          edge.appendChild(spark);
        }
      });
    }

    function schedule() {
      if (!frame && motion.matches) frame = requestAnimationFrame(emit);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
    }, { rootMargin: "80px" });
    observer.observe(heading);

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      edges.forEach(edge => edge.replaceChildren());
    }

    motion.addEventListener("change", clear);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return (
    <h2 ref={title} id="tattoo-film-title" data-reveal>
      {["Omuzdan", "bileğe."].map(word => (
        <span className="film-title-word" key={word}>
          <span className="reveal-line"><span>{word}</span></span>
          <i className="film-title-sparks" aria-hidden="true" />
        </span>
      ))}
    </h2>
  );
}
