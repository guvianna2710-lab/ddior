import { useEffect, useRef } from 'react';
import { reduced, isSmall } from '@/lib/motion';

/**
 * Fios de ouro: milhares de fios de luz desenhados num único shader (WebGL2).
 * O cursor "penteia" os fios; o scroll faz a luz cair e apagar.
 * Sem WebGL2 ou com movimento reduzido, fica um quadro parado.
 */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uComb; uniform float uFade; uniform float uMobile; uniform vec4 uHole;
out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<3;i++){ v+=a*n(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return v; }

float strands(vec2 q, float freq, float width, float t, float seed){
  // fios quase paralelos: a deformação é lenta no sentido do fio, então não formam laços
  float w1 = fbm(q*vec2(.5,.28) + vec2(seed, -t*.5));
  float w2 = n(q*vec2(1.6,.9) + vec2(t*.3, seed*2.));
  float c = q.x + q.y*.42 + w1*.55 + w2*.05 + sin(q.y*1.6 + t*2.2 + w1*3.)*.045;
  float f = c*freq;
  float id = floor(f);
  float d = abs(fract(f)-.5);
  float aa = fwidth(f)*1.1;
  float wid = width*(.5 + h(vec2(id, seed))*.9);
  float line = 1.-smoothstep(wid-aa, wid+aa, d);
  float bright = .18 + pow(h(vec2(id*.37, seed+3.)), 2.6)*1.35;
  // cada fio some e reaparece ao longo do comprimento, como cabelo de verdade
  float len = smoothstep(.15, .7, n(vec2(id*.71, q.y*1.3 - t*.8 + seed)));
  return line*bright*(.35 + len*.9);
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5*uRes)/uRes.y;
  float t = uTime*.055;
  vec2 m = (uMouse - .5*uRes)/uRes.y;
  vec2 d = p - m;
  float infl = exp(-dot(d,d)*7.)*uComb;
  // pentear: os fios se afastam e escorrem a partir do cursor
  vec2 q = p + vec2(d.x*1.6, d.y*.3)*infl*.35 + vec2(0., infl*.06);
  q.y += uFade*.35;

  float a = strands(q, mix(70., 46., uMobile), .09, t, 0.);
  float b = strands(q*1.35 + vec2(.4,.0), mix(120., 80., uMobile), .07, t*1.25, 7.) * .55;

  // brilho anisotrópico: a faixa de luz que corre pelo cabelo
  float wv = fbm(q*vec2(1.2,.6) + vec2(0., -t*.6));
  float band = q.y*1.2 + wv*.7 - .05 + sin(t*2.4)*.22 - q.x*.35;
  float sheen = exp(-band*band*7.);
  float glow = exp(-band*band*1.6);

  // máscara: fios concentrados à direita e embaixo, o texto à esquerda respira
  // máscara: os fios ficam EM VOLTA da foto. Um oval sobre o cabelo (uHole, em pixels)
  // fica vazio, e do lado do texto eles somem aos poucos.
  float mask = 1.;
  if (uHole.z > 0.) {
    vec2 hp = (gl_FragCoord.xy - uHole.xy) / uHole.zw;
    mask *= smoothstep(.82, 1.25, length(hp));
  }
  mask *= mix(smoothstep(-.3, .08, p.x), 1., uMobile);
  mask *= mix(1., smoothstep(-.02, .2, p.y), uMobile);
  float s = (a + b) * (.18 + sheen*1.6) * mask;
  vec3 deep = vec3(.22,.03,.05), gold = vec3(.78,.13,.18), pale = vec3(.80,.87,.94);
  vec3 col = mix(deep, gold, clamp(s*1.4, 0., 1.));
  col = mix(col, pale, clamp(s - .55, 0., 1.));
  float alpha = clamp(s, 0., 1.) + glow*mask*.10;
  col += gold*glow*mask*.08;
  alpha *= 1. - uFade;
  o = vec4(col*alpha, alpha);
}`;

export function GoldStrands({ className = '', around }: { className?: string; around?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true, powerPreference: 'high-performance' });
    if (!gl) { canvas.classList.add('no-gl'); return; }
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add('no-gl'); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('uRes'), uTime = u('uTime'), uMouse = u('uMouse'), uComb = u('uComb'), uFade = u('uFade'), uMobile = u('uMobile'), uHole = u('uHole');
    const hole = [0, 0, 0, 0];

    const small = isSmall();
    const still = reduced();
    // Orçamento de pixels: o shader nunca desenha mais que ~0,55 MP (celular ~0,3 MP),
    // e baixa sozinho a resolução se o aparelho não aguentar 50 quadros por segundo.
    const budget = small ? 220_000 : 380_000;
    let quality = 1;
    let scale = 1;
    let w = 0, h = 0;
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      scale = Math.min(devicePixelRatio || 1, Math.sqrt(budget / Math.max(1, w * h))) * quality;
      const target = around ? document.querySelector(around) : null;
      if (target) {
        const c = canvas.getBoundingClientRect(), r = target.getBoundingClientRect();
        // o cabelo ocupa o meio da foto: oval mais estreito que a foto e um pouco mais alto
        const cx = r.left - c.left + r.width / 2, cy = r.top - c.top + r.height * (small ? 0.48 : 0.52);
        hole[0] = cx * scale; hole[1] = (c.height - cy) * scale;
        hole[2] = r.width * (small ? 0.36 : 0.27) * scale; hole[3] = r.height * (small ? 0.5 : 0.56) * scale;
      }
      canvas.width = Math.max(1, Math.round(w * scale)); canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const mouse = { x: w * 0.72, y: h * 0.5, tx: w * 0.72, ty: h * 0.5, comb: 0, tcomb: 0 };
    let last = performance.now(), idle = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = e.clientX - r.left, ny = e.clientY - r.top;
      const v = Math.hypot(nx - mouse.tx, ny - mouse.ty);
      mouse.tx = nx; mouse.ty = ny;
      mouse.tcomb = Math.min(1.4, mouse.tcomb + v * 0.012);
      idle = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true, raf = 0, t = 0;
    const start = performance.now() - 20000;
    let slow = 0, samples = 0;
    const frame = (now: number) => {
      const raw = now - last;
      const dt = Math.min(50, raw); last = now;
      if (raw < 200) { samples++; if (raw > 20) slow++; }
      if (samples >= 45) {
        if (slow > 15 && quality > 0.45) { quality *= 0.75; resize(); }
        slow = 0; samples = 0;
      }
      idle += dt;
      // Sem cursor (celular, ou parado), um "pente" invisível passeia sozinho.
      if (idle > 2500) {
        const k = now * 0.00025;
        mouse.tx = w * (0.62 + Math.sin(k) * 0.22); mouse.ty = h * (0.5 + Math.cos(k * 1.3) * 0.25);
        mouse.tcomb = 0.55;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.comb += (mouse.tcomb - mouse.comb) * 0.06;
      mouse.tcomb *= 0.965;
      t = (now - start) / 1000;
      const r = canvas.getBoundingClientRect();
      const fade = Math.min(1, Math.max(0, -r.top / (r.height * 0.9)));
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x * scale, (h - mouse.y) * scale);
      gl.uniform1f(uComb, mouse.comb);
      gl.uniform1f(uFade, fade);
      gl.uniform1f(uMobile, small ? 1 : 0);
      gl.uniform4f(uHole, hole[0]!, hole[1]!, hole[2]!, hole[3]!);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    canvas.classList.add('ready');

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible && !still) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(canvas);
    const onVis = () => { visible = !document.hidden; cancelAnimationFrame(raf); if (visible && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(() => { resize(); if (still) raf = requestAnimationFrame(frame); });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);
  return <canvas ref={ref} className={`strands ${className}`} aria-hidden />;
}
