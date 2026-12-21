import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Coffee, Gem, Sparkles, Star } from 'lucide-react';
import { salon, pageHead, mapsUrl } from '@/config/salon';
import { Lines, Magnetic, Parallax, Reveal } from '@/components/fx';
import { GoldStrands } from '@/components/strands';
import { heroDelay } from '@/components/chrome';
import { clamp, finePointer, isSmall, onFrameScroll, reduced } from '@/lib/motion';

export const Route = createFileRoute('/')({ head: () => pageHead('Salão de beleza na Hípica'), component: Home });

function Home() {
  return (
    <main className="home">
      <Hero />
      <Experience />
      <Moment />
      <Runway />
      <Proof />
      <Address />
    </main>
  );
}

/** Selo circular que gira devagar, com o monograma no centro. */
function Seal() {
  const text = "D’DIOR · O SEU SALÃO DE BELEZA · HÍPICA · ";
  return (
    <div className="seal" aria-hidden>
      <svg viewBox="0 0 200 200">
        <defs><path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <circle cx="100" cy="100" r="96" fill="none" />
        <text><textPath href="#seal-path">{text}{text}</textPath></text>
      </svg>
      <span>D’D</span>
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="lx-hero" data-tone="night">
      <div className="lx-hero-photo">
        <Parallax speed={0.06}>
          <img src={salon.heroPhoto} alt="Cabelo castanho com ondas iluminadas" width={828} height={1106} fetchPriority="high" />
        </Parallax>
      </div>
      <GoldStrands className="lx-strands" around=".lx-hero-photo" />
      <div className="wide lx-hero-inner">
        <div className="lx-hero-copy">
          <Lines as="h1" immediate delay={heroDelay()} stagger={110} className="lx-title">
            {[<span key="a" className="big">O seu</span>, <span key="b" className="mid">salão de</span>, <span key="c" className="big">beleza</span>, <span key="d" className="mid"><em>há 17 anos.</em></span>]}
          </Lines>
          <Reveal className="lx-hero-foot" delay={200}>
            <span className="rule" />
            <p>Cabelo, sobrancelhas, cílios, make, unhas e estética facial.<br />A escolha de tantas clientes na Zona Sul de Porto Alegre.</p>
            <div className="lx-actions">
              <Magnetic><Link to="/agendar" className="btn btn-gold btn-lg" data-cursor="Agendar">Agendar horário <ArrowUpRight size={16} /></Link></Magnetic>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="lx-rating">
                <span className="stars">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={12} fill="currentColor" />)}</span>
                <b>{salon.googleRatingLabel}</b> no Google · {salon.googleRating.count} avaliações
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <Seal />
    </section>
  );
}

/* ---------------- Nude · É uma experiência ---------------- */
const cards = [
  { name: 'Cabelo', sub: 'Cortes, mechas e alisamentos', photo: '/fotos/mechas-cachos.jpg' },
  { name: 'Unhas', sub: 'Gel, soft gel e fibra de vidro', photo: '/fotos/francesinha-joias.jpg' },
  { name: 'Olhar & Make', sub: 'Sobrancelhas, cílios e make', photo: '/fotos/sobrancelha-design.jpg' },
];

function Experience() {
  return (
    <section className="lx-exp" data-tone="dawn">
      <div className="wide lx-exp-grid">
        <div className="lx-exp-copy">
          <Reveal><span className="eyebrow-x">Mais que um salão</span></Reveal>
          <Lines className="lx-h2">{['É uma', 'experiência']}</Lines>
          <Reveal delay={120}>
            <span className="rule" />
            <p>Há 17 anos, a Aline e a equipe da D’Dior cuidam das clientes da Zona Sul com técnica, atualização constante e um cafezinho na chegada.</p>
            <Link to="/servicos" className="btn btn-dark" data-cursor="Ver">Ver serviços <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>
        <div className="lx-cards">
          {cards.map((c, i) => (
            <Reveal key={c.name} delay={i * 110}>
              <Link to="/servicos" search={{ categoria: c.name }} className="lx-card" data-cursor="Ver">
                <span className="lx-card-img"><img src={c.photo} alt="" loading="lazy" /></span>
                <span className="lx-card-cap"><b>{c.name}</b><small>{c.sub}</small></span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={330}>
            <Link to="/servicos" search={{ categoria: 'Estética' }} className="lx-card lx-card-text" data-cursor="Ver">
              <span className="lx-card-img"><Sparkles size={34} strokeWidth={1} /><em>Estética facial, limpeza de pele e depilação</em></span>
              <span className="lx-card-cap"><b>Estética</b><small>Cuidado com a sua pele</small></span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Escuro · Reserve seu momento ---------------- */
function Moment() {
  const feats = [
    { icon: Gem, label: 'Produtos profissionais' },
    { icon: Sparkles, label: 'Cabelo, olhar, unhas e estética' },
    { icon: Coffee, label: 'Cafezinho na chegada' },
  ];
  return (
    <section className="lx-moment" data-tone="night">
      <div className="lx-moment-photo">
        <Parallax speed={0.05}><img src="/fotos/salao-cadeiras.jpg" alt="Cadeiras e bancada de um salão de beleza" loading="lazy" /></Parallax>
      </div>
      <div className="wide lx-moment-inner">
        <div className="lx-moment-copy">
          <Reveal><span className="eyebrow-x">Porque você merece</span></Reveal>
          <Lines className="lx-h2">{['Reserve seu', 'momento']}</Lines>
          <Reveal delay={120}>
            <span className="rule" />
            <p>Escolha o serviço, a profissional e o horário em menos de um minuto, a qualquer hora do dia. Sem esperar resposta no WhatsApp.</p>
            <Link to="/agendar" className="btn btn-gold" data-cursor="Agendar">Agendar agora <ArrowUpRight size={15} /></Link>
          </Reveal>
          <Reveal className="lx-feats" delay={200}>
            {feats.map(({ icon: Icon, label }) => <span key={label}><Icon size={26} strokeWidth={1.1} />{label}</span>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Galeria horizontal ---------------- */
function Runway() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const items = salon.gallery.slice(0, 12);
  useEffect(() => {
    const o = outer.current, t = track.current;
    if (!o || !t) return;
    const canPin = !reduced() && !isSmall() && finePointer();
    setPinned(canPin);
    if (!canPin) return;
    let dist = 0, lastX = 0, skew = 0, raf = 0;
    const size = () => {
      dist = Math.max(0, t.scrollWidth - window.innerWidth);
      o.style.height = `${dist + window.innerHeight}px`;
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(t);
    window.addEventListener('resize', size);
    const off = onFrameScroll(() => {
      const r = o.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const p = clamp(-r.top / Math.max(1, dist));
      const x = -p * dist;
      skew += (clamp((x - lastX) * 0.06, -6, 6) - skew) * 0.2;
      lastX = x;
      t.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      t.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { skew *= 0.5; t.style.setProperty('--skew', `${skew.toFixed(2)}deg`); });
    });
    return () => { off(); ro.disconnect(); window.removeEventListener('resize', size); cancelAnimationFrame(raf); o.style.height = ''; };
  }, []);
  return (
    <section ref={outer} className={`runway ${pinned ? 'pinned' : ''}`} data-tone="night">
      <div className="runway-sticky">
        <div className="wide runway-head">
          <Reveal><span className="eyebrow-x">Direto do @{salon.instagram}</span></Reveal>
          <Lines className="lx-h2">{['Trabalhos reais.', <em key="e">Clientes reais.</em>]}</Lines>
        </div>
        <div className="runway-track" ref={track}>
          {items.map((g, i) => (
            <Link key={g.src} to="/galeria" search={{ categoria: g.cat }} className={`r-card r-${i % 4}`} data-cursor="Ver">
              <span className="r-media"><img src={g.src} alt={g.title} loading="lazy" /></span>
              <span className="r-cap"><span className="mono-label">{g.cat}</span>{g.title}</span>
            </Link>
          ))}
          <Link to="/galeria" className="r-card r-more" data-cursor="Abrir">
            <span>Ver a galeria<br /><em>completa</em></span>
            <ArrowRight size={30} strokeWidth={1.2} />
          </Link>
        </div>
        <div className="wide runway-progress"><span ref={bar} /></div>
      </div>
    </section>
  );
}

/* ---------------- Nude · Avaliações ---------------- */
function Proof() {
  return (
    <section className="proof" data-tone="dawn">
      <div className="wide">
        <div className="proof-grid">
          <Reveal className="proof-score">
            <span className="eyebrow-x">Avaliações no Google</span>
            <span className="proof-num">4<small>,8</small></span>
            <span className="stars">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} fill="currentColor" />)}</span>
            <p>Nota {salon.googleRatingLabel} no Google, com {salon.googleRating.count} avaliações de clientes.</p>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="link-line">Ler no Google <ArrowUpRight size={16} /></a>
          </Reveal>
          <div className="proof-quotes">
            {salon.testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 110} as="figure" className="quote">
                <blockquote>{t.text}</blockquote>
                <figcaption className="mono-label"><span>{t.name}</span><span>{t.service}</span></figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Escuro · Endereço ---------------- */
function Address() {
  return (
    <section className="address" data-tone="night">
      <div className="wide address-grid">
        <Reveal className="address-photo">
          <Parallax speed={0.06}><img src="/fotos/make-noiva.jpg" alt="Maquiadora finalizando a make de uma cliente" loading="lazy" width={760} height={992} /></Parallax>
        </Reveal>
        <div className="address-body">
          <Reveal><span className="eyebrow-x">Onde estamos · {salon.district}</span></Reveal>
          <Lines className="lx-h2">{['Edgar Pires de Castro,', <em key="e">2069</em>]}</Lines>
          <Reveal as="dl" className="spec" delay={100}>
            <div><dt className="mono-label">Endereço</dt><dd>{salon.address}<br />{salon.district} · {salon.city} · {salon.zip}</dd></div>
            {salon.hours.map((h) => <div key={h.days}><dt className="mono-label">{h.days}</dt><dd>{h.time}</dd></div>)}
            <div><dt className="mono-label">Telefone</dt><dd><a href={`tel:+55${salon.phone}`}>{salon.phoneDisplay}</a></dd></div>
          </Reveal>
          <Reveal className="address-actions" delay={160}>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">Como chegar <ArrowUpRight size={16} /></a>
            <Link to="/agendar" className="btn btn-gold" data-cursor="Agendar">Agendar <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </div>
      <Reveal className="wide map-strip">
        <iframe title="Mapa da D’Dior" src={`https://maps.google.com/maps?q=${encodeURIComponent(salon.mapsQuery)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </Reveal>
    </section>
  );
}
