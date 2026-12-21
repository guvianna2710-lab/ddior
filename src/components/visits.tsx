import { useEffect, useRef } from 'react';
import { useRouterState } from '@tanstack/react-router';

/** Conta a visita: um id aleatório por navegador (sem cookie), a página e, na entrada, de onde a pessoa veio. */
export function VisitBeacon() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const search = useRouterState({ select: (s) => s.location.searchStr });
  const last = useRef('');
  useEffect(() => {
    if (path.startsWith('/admin') || path === last.current) return;
    if (!/\.pages\.dev$|ddior/.test(location.hostname)) return; // não conta o ambiente de desenvolvimento
    last.current = path;
    let v = '';
    try {
      v = localStorage.getItem('hb-v') ?? '';
      if (!v) { v = crypto.randomUUID(); localStorage.setItem('hb-v', v); }
    } catch { v = crypto.randomUUID(); }
    let entry = false;
    try { entry = !sessionStorage.getItem('hb-s'); sessionStorage.setItem('hb-s', '1'); } catch { entry = true; }
    const utm = new URLSearchParams(search).get('utm_source') ?? '';
    const data = JSON.stringify({ v, p: path, e: entry, r: entry ? document.referrer : '', u: entry ? utm : '' });
    try {
      if (!navigator.sendBeacon?.('/api/visit', data)) fetch('/api/visit', { method: 'POST', body: data, keepalive: true }).catch(() => {});
    } catch { /* nada */ }
  }, [path, search]);
  return null;
}
