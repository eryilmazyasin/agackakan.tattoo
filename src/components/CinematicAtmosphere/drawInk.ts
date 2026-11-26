export function drawInk(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  // Render soft pigment blooms once, then composite them on a small canvas.
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 128;
  const pigment = stamp.getContext("2d");
  if (!pigment) return () => {};
  const wash = pigment.createRadialGradient(64, 64, 0, 64, 64, 64);
  wash.addColorStop(0, "#98634e");
  wash.addColorStop(.32, "#634b43");
  wash.addColorStop(1, "transparent");
  pigment.fillStyle = wash;
  pigment.fillRect(0, 0, 128, 128);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const particles = Array.from({ length: 28 }, () => ({
    phase: Math.random() * Math.PI * 2,
    speed: .12 + Math.random() * .25,
    radius: .1 + Math.random() * .27,
    opacity: .035 + Math.random() * .1,
    offset: Math.random() - .5,
  }));
  let pointerX = 0;
  let pointerY = 0;
  let driftX = 0;
  let driftY = 0;
  let frame = 0;
  let timer = 0;

  function resize() {
    const scale = Math.min(.45, 720 / Math.max(innerWidth, innerHeight));
    const width = Math.max(1, Math.round(innerWidth * scale));
    const height = Math.max(1, Math.round(innerHeight * scale));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  }

  function draw(now: number) {
    // The subtle drift only needs 24 updates a second.
    const next = now + 1000 / 24;
    timer = window.setTimeout(() => { frame = requestAnimationFrame(draw); }, Math.max(0, next - performance.now() - 8));
    const { width, height } = canvas;
    const time = now / 1000;
    driftX += (pointerX - driftX) * .04;
    driftY += (pointerY - driftY) * .04;
    context!.clearRect(0, 0, width, height);
    particles.forEach(({ phase, speed, radius, opacity, offset }) => {
      const angle = time * speed + phase;
      const x = width * (.66 + offset * .74 + Math.cos(angle) * .23 + driftX * .14);
      const y = height * (.46 + Math.sin(angle * 1.38 + phase) * .36 + driftY * .11);
      const size = Math.max(width, height) * radius * (1 + Math.sin(angle) * .2);
      context!.globalAlpha = opacity * (.6 + .4 * Math.cos(angle));
      context!.drawImage(stamp, x - size / 2, y - size / 2, size, size);
    });
  }

  function follow(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointerX = event.clientX / innerWidth - .5;
    pointerY = event.clientY / innerHeight - .5;
  }

  function sync() {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(draw);
    else context!.clearRect(0, 0, canvas.width, canvas.height);
  }

  resize();
  sync();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", follow, { passive: true });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  return () => {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", follow);
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
  };
}
