import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, CalendarCheck, CalendarDays, Clock, Crown, MessageCircle, MessageSquareQuote, Phone, Star, Users } from 'lucide-react';
import { salon, whatsappUrl, mapsUrl } from '@/config/salon';
import { Lines, Magnetic, Reveal } from './fx';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className={`logo logo-${size}`} aria-label={salon.fullName}>
      <span className="logo-mono" aria-hidden>D’D</span>
      <span className="logo-name">D’Dior</span>
      <span className="logo-top">O SEU SALÃO DE BELEZA</span>
    </span>
  );
}

const links = [
  { to: '/' as const, name: 'Início' },
  { to: '/servicos' as const, name: 'Serviços' },
  { to: '/galeria' as const, name: 'Galeria' },
  { to: '/equipe' as const, name: 'Equipe' },
  { to: '/eventos' as const, name: 'Noivas & Eventos' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 300 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; document.documentElement.classList.toggle('menu-open', open); }, [open]);
  if (path.startsWith('/admin')) return null;
  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${hidden && !open ? 'tucked' : ''} ${open ? 'open' : ''}`}>
      <div className="wide header-inner">
        <Link to="/" className="brand" aria-label={`${salon.fullName} — início`}><Logo size="sm" /></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((l) => (
            <Link key={l.to} to={l.to} activeProps={{ className: 'active' }} activeOptions={{ exact: l.to === '/' }}>
              <span data-text={l.name}>{l.name}</span>
            </Link>
          ))}
        </nav>
        <a className="header-phone" href={`tel:+55${salon.phone}`} aria-label={`Ligar para ${salon.phoneDisplay}`}><Phone size={15} /></a>
        <Link className="btn btn-outline-x header-book" to="/agendar" data-cursor="Agendar"><CalendarDays size={15} /> Agendar</Link>
        <button className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="burger" aria-hidden><i /><i /></span>
          <span className="mono-label">{open ? 'Fechar' : 'Menu'}</span>
        </button>
      </div>
      <button type="button" className="nav-backdrop" aria-label="Fechar menu" tabIndex={-1} onClick={() => setOpen(false)} />
      <nav className="mobile-nav" aria-label="Menu" aria-hidden={!open}>
        <div className="mobile-links">
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} style={{ transitionDelay: `${120 + i * 60}ms` }} tabIndex={open ? 0 : -1}>
              <small className="mono-label">0{i + 1}</small>{l.name}
            </Link>
          ))}
          <Link to="/consultar" style={{ transitionDelay: '420ms' }} tabIndex={open ? 0 : -1}><small className="mono-label">06</small>Meu agendamento</Link>
        </div>
        <div className="mobile-foot" style={{ transitionDelay: '480ms' }}>
          <Link to="/agendar" className="btn btn-gold btn-lg" tabIndex={open ? 0 : -1}><CalendarDays size={17} /> Agendar horário</Link>
          <p className="mono-label">{salon.address} · {salon.district}</p>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith('/admin')) return null;
  const isBooking = path.startsWith('/agendar');
  const isHome = path === '/';
  return (
    <>
      {!isBooking && !isHome && <CtaBanner />}
      {isHome && (
        <section className="closing">
          <div className="wide">
            <Reveal className="sec-head mono-label"><span>—</span><span>Agendamento online</span><span>24 horas por dia</span></Reveal>
            <Lines className="closing-title">{['Sua vez', <em key="e">de brilhar.</em>]}</Lines>
            <div className="closing-row">
              <Reveal as="p" className="closing-text" delay={120}>Escolha o serviço, a profissional e o horário em menos de um minuto. Sem esperar resposta no WhatsApp.</Reveal>
              <Magnetic strength={0.35}>
                <Link to="/agendar" className="closing-btn" data-cursor="Agendar">
                  <span>Agendar<br />meu horário</span>
                  <ArrowRight size={26} strokeWidth={1.3} />
                </Link>
              </Magnetic>
            </div>
          </div>
        </section>
      )}
      <footer className="site-footer">
        <div className="wide footer-grid">
          <div className="footer-col">
            <h3 className="mono-label">Visite</h3>
            <a href={mapsUrl} target="_blank" rel="noreferrer">{salon.address}<br />{salon.district} · {salon.city}</a>
          </div>
          <div className="footer-col">
            <h3 className="mono-label">Horários</h3>
            {salon.hours.map((h) => <p key={h.days}>{h.days} — <strong>{h.time}</strong></p>)}
          </div>
          <div className="footer-col">
            <h3 className="mono-label">Contato</h3>
            <a href={`tel:+55${salon.phone}`}>{salon.phoneDisplay}</a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a>
            <a href={`https://instagram.com/${salon.instagram}`} target="_blank" rel="noreferrer">@{salon.instagram} <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-col">
            <h3 className="mono-label">Navegue</h3>
            <Link to="/servicos">Serviços</Link>
            <Link to="/galeria">Galeria</Link>
            <Link to="/equipe">Equipe</Link>
            <Link to="/eventos">Noivas & Eventos</Link>
            <Link to="/consultar">Meu agendamento</Link>
            <Link to="/privacidade">Privacidade e termos</Link>
          </div>
        </div>
        <div className="footer-mark" aria-hidden>
          <span className="fm-mono">D’D</span><span className="fm-name">D’Dior</span>
        </div>
        <div className="wide footer-bottom mono-label">
          <span>© {new Date().getFullYear()} {salon.legal.razaoSocial || salon.fullName}{salon.legal.documento && ` · ${salon.legal.documento}`}</span>
          <span>O seu salão de beleza · há 17 anos na Zona Sul</span>
          <span className="footer-links"><Link to="/privacidade">Privacidade</Link><Link to="/admin" className="admin-link">Área do salão</Link></span>
        </div>
      </footer>
      {!isBooking && (
        <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp" data-cursor="WhatsApp"><MessageCircle size={22} /></a>
      )}
    </>
  );
}

/** Abertura das páginas internas: número, título gigante em linhas e um parágrafo curto. */
/**
 * Abertura das páginas internas: título em linhas com a última palavra em itálico dourado,
 * nota do Google, botões e uma foto grande à direita.
 */
export function PageIntro({ eyebrow, title, children, tone = 'night', aside, photo, photoAlt = '' }: { eyebrow: string; title: ReactNode[]; children?: ReactNode; index?: string; tone?: string; aside?: ReactNode; photo?: string; photoAlt?: string }) {
  return (
    <section className={`pg-hero ${photo ? 'with-photo' : ''}`} data-tone={tone}>
      {photo && <div className="pg-hero-photo"><img src={photo} alt={photoAlt} /></div>}
      <div className="wide pg-hero-inner">
        <div className="pg-hero-copy">
          <Reveal><span className="eyebrow-x">{eyebrow}</span></Reveal>
          <Lines as="h1" immediate delay={380} className="pg-title">{title}</Lines>
          {children && <Reveal as="p" className="pg-lead" delay={300}>{children}</Reveal>}
          {photo && (
            <Reveal className="pg-actions" delay={380}>
              <Link to="/agendar" className="btn btn-gold" data-cursor="Agendar">Agendar horário <ArrowRight size={15} /></Link>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="pg-trust">
                <span className="pg-avatars" aria-hidden>{['/fotos/mechas-cachos.jpg', '/fotos/francesinha-joias.jpg', '/fotos/cilios-extensao.jpg', '/fotos/ondas-morena.jpg'].map((src) => <img key={src} src={src} alt="" />)}</span>
                <span><span className="stars">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={11} fill="currentColor" />)}</span><small>{salon.googleRatingLabel} · {salon.googleRating.count} avaliações no Google</small></span>
              </a>
            </Reveal>
          )}
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Faixa de números com ícones (só dados reais do salão). */
export function StatsBar({ tone = 'night' }: { tone?: string }) {
  const items = [
    { icon: Star, value: salon.googleRatingLabel, label: 'Nota no Google' },
    { icon: MessageSquareQuote, value: String(salon.googleRating.count), label: 'Avaliações de clientes' },
    { icon: Crown, value: String(salon.years), label: 'Anos na Zona Sul' },
    { icon: Clock, value: '24h', label: 'Agendamento online' },
  ];
  return (
    <section className="wide stats-bar" data-tone={tone}>
      {items.map(({ icon: Icon, value, label }, i) => (
        <Reveal key={label} delay={i * 80} className="stat-x">
          <Icon size={30} strokeWidth={1} />
          <span><strong>{value}</strong><small>{label}</small></span>
        </Reveal>
      ))}
    </section>
  );
}

/** Banner final das páginas internas. */
export function CtaBanner() {
  const feats = [
    { icon: CalendarCheck, label: 'Agende em menos de 1 minuto' },
    { icon: Clock, label: 'Horários livres na hora' },
    { icon: Users, label: 'Equipe especializada' },
  ];
  return (
    <section className="wide cta-banner-wrap">
      <Reveal className="cta-banner">
        <span className="cta-icon"><CalendarDays size={30} strokeWidth={1.1} /></span>
        <h2>Pronta para<br />um novo visual?</h2>
        <p>Escolha o serviço, a profissional e o horário. Confirmação na hora, a qualquer momento do dia.</p>
        <div className="cta-feats">{feats.map(({ icon: Icon, label }) => <span key={label}><Icon size={20} strokeWidth={1.2} />{label}</span>)}</div>
        <Link to="/agendar" className="btn btn-gold" data-cursor="Agendar">Agendar horário <ArrowRight size={15} /></Link>
      </Reveal>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, children, center = false }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={`section-title ${center ? 'center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}

export { ArrowRight };
