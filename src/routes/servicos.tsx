import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { ArrowRight, ArrowUpRight, Eye, Gem, Leaf, Scissors } from 'lucide-react';
import { salon, pageHead, priceLabel } from '@/config/salon';
import { PageIntro, StatsBar } from '@/components/layout';
import { Reveal } from '@/components/fx';
import { catalogQuery } from '@/lib/api';
import { durationLabel } from '@/lib/booking';

export const Route = createFileRoute('/servicos')({
  validateSearch: z.object({ categoria: z.string().optional() }),
  head: () => pageHead('Serviços'),
  component: Services,
});

const icons = { scissors: Scissors, eye: Eye, gem: Gem, leaf: Leaf };

function Services() {
  const { categoria } = Route.useSearch();
  const { data, isLoading, error, refetch } = useQuery(catalogQuery);
  const cats = salon.categories.map((c) => c.name);
  const active = categoria && cats.includes(categoria) ? categoria : cats[0]!;
  const cat = salon.categories.find((c) => c.name === active)!;
  const list = data?.services.filter((s) => s.category === active) ?? [];
  const count = (c: string) => data?.services.filter((s) => s.category === c).length;
  return (
    <main>
      <PageIntro eyebrow="Nossos serviços" photo="/fotos/mechas-cachos.jpg" photoAlt="Mechas loiras com cachos definidos" title={['Beleza.', 'Cuidado.', <em key="e">Técnica.</em>]}>
        Cabelo, olhar, unhas e estética no mesmo endereço. Valores sob consulta: alguns serviços dependem do comprimento e do volume do cabelo.
      </PageIntro>
      <StatsBar />
      <section className="wide svc-cards-wrap" data-tone="night">
        <div className="svc-cards" role="tablist" aria-label="Categorias">
          {salon.categories.map((c) => {
            const Icon = icons[c.icon as keyof typeof icons] ?? Gem;
            const on = c.name === active;
            return (
              <Link key={c.name} to="/servicos" search={{ categoria: c.name }} replace resetScroll={false} role="tab" aria-selected={on} className={`svc-card ${on ? 'active' : ''}`} data-cursor="Ver">
                <span className="svc-card-img">{c.icon === 'leaf' ? <span className="svc-card-pattern" /> : <img src={c.photo} alt="" loading="lazy" />}<i className="svc-card-icon"><Icon size={20} strokeWidth={1.3} /></i></span>
                <span className="svc-card-body">
                  <b>{c.name}{count(c.name) !== undefined && <sup>{count(c.name)}</sup>}</b>
                  <small>{c.detail}</small>
                  <span className="svc-card-more">{on ? 'Vendo agora' : 'Ver serviços'} <ArrowRight size={13} /></span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="wide menu" data-tone="night">
        <h2 className="menu-head">{active}</h2>
        <div className="menu-body">
          <aside className="menu-aside" key={active}>
            <span className="menu-photo"><img src={cat.photo} alt="" /></span>
            <p>{cat.detail}</p>
          </aside>
          <div className="menu-list" key={`l-${active}`}>
            {isLoading && [1, 2, 3, 4, 5].map((i) => <div key={i} className="dish skeleton" />)}
            {error && <div className="alert">Não foi possível carregar os serviços. <button className="text-link" onClick={() => refetch()}>Tentar novamente</button></div>}
            {list.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i, 8) * 45}>
                <Link to="/agendar" search={{ servico: s.id }} className="dish" data-cursor="Agendar">
                  <span className="dish-num mono-label">{String(i + 1).padStart(2, '0')}</span>
                  <span className="dish-main">
                    <span className="dish-line"><span className="dish-name">{s.name}</span><span className="dish-dots" /><span className="dish-price">{priceLabel(Number(s.price))}</span></span>
                    {s.description && <span className="dish-desc">{s.description}</span>}
                    <span className="dish-meta mono-label">{durationLabel(s.duration)}<span className="dish-book">Agendar <ArrowUpRight size={13} /></span></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
