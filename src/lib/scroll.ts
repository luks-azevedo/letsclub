/**
 * Progresso de rolagem de uma seção "alta + sticky" (0 → 1), sem prender o scroll.
 * Chama `render(p)` no máximo uma vez por frame. Com "reduzir movimento", chama `render(0)` uma vez.
 */
export function onSectionProgress(section: HTMLElement, render: (p: number) => void, onResize?: () => void) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sticky = section.firstElementChild as HTMLElement;
  let ticking = false;
  const update = () => {
    ticking = false;
    const total = section.offsetHeight - sticky.clientHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0;
    render(p);
  };
  const schedule = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  onResize?.();
  if (reduce) {
    render(0);
  } else {
    addEventListener('scroll', schedule, { passive: true });
    update();
  }
  addEventListener('resize', () => {
    onResize?.();
    reduce ? render(0) : schedule();
  });
  return { reduce };
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 → 1 suave entre a e b */
export const ramp = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Prepara um <path> de um SVG esticado (viewBox 0–100, preserveAspectRatio="none") para ser desenhado
 * por fração: mede o comprimento real em pixels e devolve `draw(frac)` e `point(frac)` em px.
 */
export function stretchedPath(path: SVGPathElement, box: HTMLElement) {
  let len = 0;
  let px = 0;
  let w = 1;
  let h = 1;
  const point = (f: number) => {
    const q = path.getPointAtLength(Math.min(1, Math.max(0, f)) * len);
    return { x: (q.x / 100) * w, y: (q.y / 100) * h };
  };
  const measure = () => {
    w = box.clientWidth;
    h = box.clientHeight;
    len = path.getTotalLength();
    px = 0;
    let prev = point(0);
    for (let i = 1; i <= 160; i++) {
      const pt = point(i / 160);
      px += Math.hypot(pt.x - prev.x, pt.y - prev.y);
      prev = pt;
    }
    path.style.strokeDasharray = `${px.toFixed(1)} ${px.toFixed(1)}`;
  };
  const draw = (f: number) => {
    path.style.strokeDashoffset = (px * (1 - Math.min(1, Math.max(0, f)))).toFixed(1);
  };
  return { measure, draw, point };
}
