// Cloudflare Pages Function: recebe o "toque" de visita do site, acrescenta a cidade
// (que o próprio Cloudflare descobre pela rede, sem guardar IP) e grava no Supabase.
const SUPABASE_URL = 'https://xdfheipbibidglfwjbsf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Kt6uDjp-Uf_blkz1mVNmBQ_p88ykICh'; // chave pública, a mesma do site
const SALON = 'ddior';

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse/i;

function source(ref, utm, host) {
  if (utm) return utm.slice(0, 40);
  if (!ref) return 'Direto';
  let h = '';
  try { h = new URL(ref).hostname.replace(/^www\./, ''); } catch { return 'Direto'; }
  if (!h || h === host) return 'Direto';
  if (/instagram/.test(h)) return 'Instagram';
  if (/facebook|fb\.com|fb\.me/.test(h)) return 'Facebook';
  if (/whatsapp|wa\.me/.test(h)) return 'WhatsApp';
  if (/google\./.test(h)) return 'Google';
  if (/bing\.|duckduckgo|yahoo/.test(h)) return 'Outros buscadores';
  if (/tiktok/.test(h)) return 'TikTok';
  return h.slice(0, 40);
}

function device(ua) {
  if (/ipad|tablet/i.test(ua)) return 'Tablet';
  if (/mobi|iphone|android/i.test(ua)) return 'Celular';
  return 'Computador';
}

export async function onRequestPost({ request }) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (BOT.test(ua)) return new Response(null, { status: 204 });
    const raw = await request.text();
    if (raw.length > 2000) return new Response(null, { status: 413 });
    const b = JSON.parse(raw);
    const host = new URL(request.url).hostname;
    const cf = request.cf || {};
    const entry = !!b.e;
    const body = {
      p_salon: SALON,
      p_visitor: String(b.v || ''),
      p_entry: entry,
      p_path: String(b.p || '/'),
      p_source: entry ? source(String(b.r || ''), String(b.u || ''), host) : null,
      p_referrer: entry && b.r ? String(b.r).slice(0, 120) : null,
      p_city: cf.city || null,
      p_region: cf.regionCode || cf.region || null,
      p_country: cf.country || null,
      p_device: device(ua),
    };
    await fetch(`${SUPABASE_URL}/rest/v1/rpc/salao_track`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}` },
      body: JSON.stringify(body),
    });
  } catch { /* medição nunca pode quebrar o site */ }
  return new Response(null, { status: 204 });
}

export const onRequest = () => new Response('Method Not Allowed', { status: 405 });
