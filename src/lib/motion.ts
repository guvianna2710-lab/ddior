import Lenis from 'lenis';

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isSmall = () => typeof window !== 'undefined' && window.innerWidth < 760;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Scroll suave só no computador (no celular o toque nativo já é o melhor). */
let lenis: Lenis | null = null;
export function startLenis() {
  if (lenis || reduced() || !finePointer()) return lenis;
  lenis = new Lenis({ lerp: 0.16, smoothWheel: true, wheelMultiplier: 1 });
  const raf = (t: number) => { lenis?.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.documentElement.classList.add('lenis-on');
  return lenis;
}
export const getLenis = () => lenis;
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Lista única de assinantes do scroll, para não espalhar listeners. */
type Sub = () => void;
const subs = new Set<Sub>();
let ticking = false;
const run = () => { ticking = false; subs.forEach((f) => f()); };
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
export function onFrameScroll(fn: Sub) {
  if (subs.size === 0 && typeof window !== 'undefined') {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }
  subs.add(fn);
  fn();
  return () => {
    subs.delete(fn);
    if (subs.size === 0) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
  };
}
