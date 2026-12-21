import { useEffect, useRef, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { finePointer, onFrameScroll, reduced, scrollToTop } from '@/lib/motion';
import { toneState } from './tone';

/** Cursor próprio: um ponto preciso e um anel que respira e ganha rótulo ("Ver", "Agendar"). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  useEffect(() => {
    if (reduced() || !finePointer()) return;
    document.documentElement.classList.add('has-cursor');
    const p = { x: -100, y: -100, rx: -100, ry: -100 };
    let raf = 0, shown = false, lastLabel = '';
    const move = (e: PointerEvent) => {
      p.x = e.clientX; p.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
      if (!shown) { shown = true; p.rx = p.x; p.ry = p.y; document.documentElement.classList.add('cursor-in'); }
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, [role="button"], label, select');
      const text = t?.dataset.cursor ?? '';
      if (text !== lastLabel) { lastLabel = text; setLabel(text); }
      ring.current?.classList.toggle('on-link', !!t && !text);
      ring.current?.classList.toggle('on-label', !!text);
    };
    const down = () => { ring.current?.classList.add('press'); setTimeout(() => ring.current?.classList.remove('press'), 160); };
    const leave = () => { shown = false; document.documentElement.classList.remove('cursor-in'); };
    const tick = () => {
      if (Math.abs(p.x - p.rx) < 0.3 && Math.abs(p.y - p.ry) < 0.3) { raf = 0; return; }
      p.rx += (p.x - p.rx) * 0.2; p.ry += (p.y - p.ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); document.removeEventListener('pointerleave', leave);
      document.documentElement.classList.remove('has-cursor', 'cursor-in');
    };
  }, []);
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden><span>{label}</span></div>
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}

/** Tempo até o título do hero entrar: espera a assinatura de abertura, quando ela toca. */
let introActive = false;
export const heroDelay = () => (introActive ? 2050 : 250);

/**
 * Cortina entre páginas. Na primeira visita da sessão, a assinatura "D’Dior"
 * é escrita em traço dourado antes de abrir; nas trocas de página é só um corte rápido.
 */
export function Curtain() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  const [state, setState] = useState<'intro' | 'cut' | 'open' | 'idle'>(() => {
    if (typeof window === 'undefined' || reduced()) return 'idle';
    try { if (sessionStorage.getItem('dd-intro')) return 'idle'; } catch { /* sem storage */ }
    introActive = true;
    return 'intro';
  });
  useEffect(() => {
    if (state === 'intro') {
      try { sessionStorage.setItem('dd-intro', '1'); } catch { /* sem storage */ }
      const t = setTimeout(() => setState('open'), 1900);
      return () => clearTimeout(t);
    }
    if (state === 'open') { const t = setTimeout(() => setState('idle'), 1100); return () => clearTimeout(t); }
  }, [state]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (path.startsWith('/admin')) return;
    scrollToTop();
    if (reduced()) return;
    setState('cut');
    const t = setTimeout(() => setState('open'), 380);
    return () => clearTimeout(t);
  }, [path]);
  if (state === 'idle' || path.startsWith('/admin')) return null;
  return (
    <div className={`curtain curtain-${state}`} aria-hidden>
      <svg className="curtain-sign" viewBox="0 0 600 200">
        <text x="300" y="138" textAnchor="middle">D’Dior</text>
      </svg>
      <span className="curtain-line" />
    </div>
  );
}

/** Relógio de luz da home: a página vai da noite (21h) até a hora em que o salão abre (9h). */
export function LightClock() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const time = el.querySelector('b')!, label = el.querySelector('em')!, bar = el.querySelector<HTMLElement>('i')!;
    return onFrameScroll(() => {
      const p = toneState.progress;
      const mins = Math.round((21 * 60 + p * 12 * 60) / 5) * 5 % (24 * 60);
      const hh = String(Math.floor(mins / 60)).padStart(2, '0'), mm = String(mins % 60).padStart(2, '0');
      time.textContent = `${hh}:${mm}`;
      label.textContent = p > 0.985 ? 'abrimos' : p < 0.22 ? 'noite' : p < 0.5 ? 'madrugada' : p < 0.75 ? 'aurora' : 'manhã';
      bar.style.transform = `scaleX(${p.toFixed(3)})`;
      const foot = document.querySelector('.site-footer');
      const nearFoot = !!foot && foot.getBoundingClientRect().top < window.innerHeight - 40;
      el.classList.toggle('hide', window.scrollY < window.innerHeight * 0.6 || nearFoot);
    });
  }, []);
  return (
    <div ref={ref} className="light-clock hide" aria-hidden>
      <b>21:00</b><em>noite</em><span><i /></span>
    </div>
  );
}
