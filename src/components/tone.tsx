import { useEffect, useRef } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { clamp, lerp, onFrameScroll, reduced } from '@/lib/motion';

/**
 * "Da noite ao brilho": cada seção declara um tom (data-tone) e a luz do site inteiro
 * muda conforme o scroll. As cores antigas (--bg, --text, --gold…) também mudam, então
 * qualquer componente já existente acompanha sem precisar ser reescrito.
 */
type RGBA = [number, number, number, number];
type Palette = Record<string, RGBA>;

const hex = (h: string, a = 1): RGBA => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), a];

export const palettes: Record<string, Palette> = {
  night: {
    bg: hex('#0a0907'), bg2: hex('#110f0b'), bg3: hex('#18150f'),
    text: hex('#f2ece0'), muted: hex('#a69d8c'),
    gold: hex('#d6b07e'), 'gold-l': hex('#ecd3ab'), 'gold-d': hex('#a98552'),
    line: hex('#d6b07e', 0.18), 'line-2': hex('#d6b07e', 0.36),
    panel: hex('#fff4dc', 0.035), 'panel-2': hex('#fff4dc', 0.06),
  },
  dusk: {
    bg: hex('#1b110b'), bg2: hex('#23160e'), bg3: hex('#2d1c12'),
    text: hex('#f6e9d9'), muted: hex('#c0aa92'),
    gold: hex('#e0b26a'), 'gold-l': hex('#f3d6a4'), 'gold-d': hex('#a2753a'),
    line: hex('#e0b26a', 0.2), 'line-2': hex('#e0b26a', 0.4),
    panel: hex('#fff0dc', 0.04), 'panel-2': hex('#fff0dc', 0.07),
  },
  dawn: {
    bg: hex('#e8d9c8'), bg2: hex('#dfcdb9'), bg3: hex('#d4bfa8'),
    text: hex('#1e150e'), muted: hex('#5e4a3a'),
    gold: hex('#8a5a1f'), 'gold-l': hex('#6b4413'), 'gold-d': hex('#9c6c2c'),
    line: hex('#46301a', 0.2), 'line-2': hex('#46301a', 0.42),
    panel: hex('#3c230f', 0.045), 'panel-2': hex('#3c230f', 0.08),
  },
  day: {
    bg: hex('#f5f0e8'), bg2: hex('#ede6da'), bg3: hex('#e4dbcc'),
    text: hex('#16110c'), muted: hex('#615a50'),
    gold: hex('#8f611d'), 'gold-l': hex('#6e4a14'), 'gold-d': hex('#a57a35'),
    line: hex('#2a1e10', 0.16), 'line-2': hex('#2a1e10', 0.38),
    panel: hex('#2a1e10', 0.035), 'panel-2': hex('#2a1e10', 0.065),
  },
};
const keys = Object.keys(palettes.night!);
const lum = (c: RGBA) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
const mix = (a: Palette, b: Palette, t: number): Palette => {
  const o: Palette = {};
  for (const k of keys) { const x = a[k]!, y = b[k]!; o[k] = [lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t), lerp(x[3], y[3], t)]; }
  return o;
};
const css = (c: RGBA) => `rgba(${c[0].toFixed(0)},${c[1].toFixed(0)},${c[2].toFixed(0)},${c[3].toFixed(3)})`;

/** Progresso da "noite" da página inteira (0 = noite, 1 = manhã), usado pelo relógio. */
export const toneState = { light: 0, progress: 0 };

export function ToneController() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = useRef<Palette>(palettes.night!);

  useEffect(() => {
    const root = document.documentElement;
    let target: Palette = palettes.night!;
    let raf = 0;
    const still = reduced();

    const apply = (p: Palette) => {
      for (const k of keys) root.style.setProperty(`--${k}`, css(p[k]!));
      const light = lum(p.bg!);
      toneState.light = light;
      root.dataset.light = light > 0.5 ? '1' : '0';
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', css([...p.bg!.slice(0, 3), 1] as RGBA));
    };

    const step = () => {
      const c = current.current;
      let diff = 0;
      const next: Palette = {};
      for (const k of keys) {
        const a = c[k]!, b = target[k]!;
        const v: RGBA = [lerp(a[0], b[0], 0.14), lerp(a[1], b[1], 0.14), lerp(a[2], b[2], 0.14), lerp(a[3], b[3], 0.14)];
        diff += Math.abs(v[0] - b[0]) + Math.abs(v[3] - b[3]) * 255;
        next[k] = v;
      }
      current.current = diff < 1.2 ? target : next;
      apply(current.current);
      raf = diff < 1.2 ? 0 : requestAnimationFrame(step);
    };

    const compute = () => {
      const secs = Array.from(document.querySelectorAll<HTMLElement>('[data-tone]'));
      const vh = window.innerHeight;
      const c = vh * 0.55;
      const band = Math.min(vh * 0.14, 120);
      const doc = document.documentElement.scrollHeight - vh;
      toneState.progress = doc > 0 ? clamp(window.scrollY / doc) : 0;
      if (!secs.length) { target = palettes.night!; }
      else {
        const rects = secs.map((s) => s.getBoundingClientRect());
        let i = rects.findIndex((r) => r.top <= c && r.bottom > c);
        if (i < 0) i = rects[0]!.top > c ? 0 : rects.length - 1;
        const tone = (n: number) => palettes[secs[n]!.dataset.tone || 'night'] ?? palettes.night!;
        const r = rects[i]!;
        let t = tone(i);
        if (i < secs.length - 1 && r.bottom - c < band) {
          const s = clamp((c - (r.bottom - band)) / (band * 2));
          t = mix(t, tone(i + 1), s * s * (3 - 2 * s));
        } else if (i > 0 && c - r.top < band) {
          const s = clamp(((r.top + band) - c) / (band * 2));
          t = mix(t, tone(i - 1), s * s * (3 - 2 * s));
        }
        target = t;
      }
      if (still) { current.current = target; apply(target); return; }
      if (!raf) raf = requestAnimationFrame(step);
    };

    // Ao trocar de página, espera o novo conteúdo montar.
    const t1 = setTimeout(compute, 30);
    const off = onFrameScroll(compute);
    const ro = new ResizeObserver(() => compute());
    ro.observe(document.body);
    return () => { clearTimeout(t1); off(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [path]);

  return null;
}
