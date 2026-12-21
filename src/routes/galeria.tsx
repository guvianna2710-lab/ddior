import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { salon, galleryCategories, pageHead } from '@/config/salon';
import { PageIntro } from '@/components/layout';
import { Reveal } from '@/components/fx';

export const Route = createFileRoute('/galeria')({
  validateSearch: z.object({ categoria: z.string().optional() }),
  head: () => pageHead('Galeria de trabalhos'),
  component: Gallery,
});

function Gallery() {
  const { categoria } = Route.useSearch();
  const active = categoria && galleryCategories.includes(categoria) ? categoria : undefined;
  const photos = salon.gallery.filter((g) => !active || g.cat === active);
  const [idx, setIdx] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length));
  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIdx(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [idx]);
  const current = idx !== null ? photos[idx] : undefined;
  const n = (c?: string) => salon.gallery.filter((g) => !c || g.cat === c).length;
  return (
    <main>
      <PageIntro eyebrow="Galeria de trabalhos" photo="/fotos/ondas-morena.jpg" photoAlt="Cabelo castanho com ondas iluminadas" title={['Cada foto,', 'uma cliente', <em key="e">real.</em>]}>
        Trabalhos feitos no salão e publicados no Instagram. Toque em uma foto para ver em tela cheia.
      </PageIntro>
      <section className="wide gallery" data-tone="night">
        <nav className="filters" aria-label="Filtrar por categoria">
          <Link to="/galeria" search={{}} replace resetScroll={false} className={!active ? 'active' : ''}>Todos<sup>{n()}</sup></Link>
          {galleryCategories.map((c) => <Link key={c} to="/galeria" search={{ categoria: c }} replace resetScroll={false} className={active === c ? 'active' : ''}>{c}<sup>{n(c)}</sup></Link>)}
        </nav>
        <div className="g-grid" key={active ?? 'all'}>
          {photos.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 70} className={`g-item g-${i % 7}`}>
              <button onClick={() => setIdx(i)} aria-label={`Ampliar: ${g.title}`} data-cursor="Ampliar">
                <span className="g-media"><img src={g.src} alt={g.title} loading="lazy" /></span>
                <span className="g-cap"><span className="mono-label">N°{String(i + 1).padStart(2, '0')} — {g.cat}</span><span className="g-title">{g.title}</span></span>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="g-more">
          <a className="link-line" href={`https://instagram.com/${salon.instagram}`} target="_blank" rel="noreferrer">Mais trabalhos no @{salon.instagram} <ArrowUpRight size={16} /></a>
        </div>
      </section>
      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setIdx(null)}
          onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => { const s = touch.current, x = e.changedTouches[0]?.clientX; if (s !== null && x !== undefined && Math.abs(x - s) > 50) go(x < s ? 1 : -1); touch.current = null; }}>
          <button className="lb-close" aria-label="Fechar" onClick={() => setIdx(null)}><X size={20} /></button>
          <figure onClick={(e) => e.stopPropagation()} key={current.src}>
            <img src={current.src} alt={current.title} />
            <figcaption>
              <span className="mono-label">{current.cat}</span>
              <span className="lb-title">{current.title}</span>
              <span className="lb-count mono-label">{String((idx ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
            </figcaption>
          </figure>
          <div className="lb-navs" onClick={(e) => e.stopPropagation()}>
            <button className="lb-nav" aria-label="Anterior" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
            <button className="lb-nav" aria-label="Próxima" onClick={() => go(1)}><ArrowRight size={18} /></button>
          </div>
        </div>
      )}
    </main>
  );
}
