import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Coffee, Gem, Instagram, Sparkles, Star } from 'lucide-react';
import { salon, pageHead } from '@/config/salon';
import { PageIntro, StatsBar } from '@/components/layout';
import { Lines, Reveal } from '@/components/fx';

export const Route = createFileRoute('/equipe')({ head: () => pageHead('Equipe'), component: Team });

const initials = (n: string) => n.split(' ').map((p) => p[0]).slice(0, 2).join('');

function Team() {
  const feats = [
    { icon: Gem, label: 'Produtos profissionais' },
    { icon: Sparkles, label: 'Cabelo, olhar, unhas e estética' },
    { icon: Coffee, label: 'Cafezinho na chegada' },
    { icon: Star, label: `Nota ${salon.googleRatingLabel} no Google` },
  ];
  return (
    <main>
      <PageIntro eyebrow="Nossa equipe" photo="/fotos/sobrancelha-pinca.jpg" photoAlt="Profissional fazendo design de sobrancelhas" title={['Talento.', 'Carinho.', <em key="e">Confiança.</em>]}>
        Cabelo, olhar, unhas e estética, cada área com quem entende dela.
      </PageIntro>
      <StatsBar />
      <section className="wide team-cards" data-tone="night">
        {salon.team.map((p, i) => (
          <Reveal key={p.id} delay={i * 90} className="t-card">
            <span className="t-mono" aria-hidden>{initials(p.name)}</span>
            <h2>{p.name}</h2>
            <p>{p.role}</p>
            <div className="t-actions">
              <Link to="/agendar" search={{ profissional: p.id }} className="btn btn-gold btn-sm" data-cursor="Agendar">Agendar <ArrowUpRight size={14} /></Link>
              <a href={`https://instagram.com/${p.instagram}`} target="_blank" rel="noreferrer" className="icon-btn" aria-label={`Instagram de ${p.name}`}><Instagram size={16} /></a>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="wide about-x" data-tone="night">
        <Reveal className="about-x-photo"><img src="/fotos/noiva-producao.jpg" alt="Produção de make e penteado em uma cliente" loading="lazy" /></Reveal>
        <div className="about-x-copy">
          <Reveal><span className="eyebrow-x">Sobre o salão</span></Reveal>
          <Lines className="pg-h2">{['Feito com carinho,', <em key="e">há 17 anos.</em>]}</Lines>
          <Reveal as="p" delay={100}>{salon.keune.text}</Reveal>
          <Reveal className="about-feats" delay={160}>
            {feats.map(({ icon: Icon, label }) => <span key={label}><Icon size={22} strokeWidth={1.2} />{label}</span>)}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
