import { createFileRoute } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { salon, pageHead, whatsappUrl } from '@/config/salon';
import { PageIntro } from '@/components/layout';
import { Lines, Reveal } from '@/components/fx';
import { requestEvent } from '@/lib/api';
import { DataNotice } from '@/components/legal';
import { phoneMask, todaySP } from '@/lib/booking';

export const Route = createFileRoute('/eventos')({ head: () => pageHead('Noivas & Eventos'), component: Events });

const roman = ['I', 'II', 'III', 'IV'];

function Events() {
  const [pkg, setPkg] = useState(salon.eventPackages[1]!.name);
  const [f, setF] = useState({ name: '', whatsapp: '', email: '', date: '', message: '' });
  const m = useMutation({ mutationFn: requestEvent });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: k === 'whatsapp' ? phoneMask(e.target.value) : e.target.value });
  return (
    <main>
      <PageIntro eyebrow="Noivas · Formaturas · Festas" photo="/fotos/make-noiva.jpg" photoAlt="Maquiadora finalizando a make de uma noiva" title={['Seu grande dia.', 'Seu brilho.', <em key="e">Sua história.</em>]}>
        Make, penteado e cuidados completos para noivas, madrinhas, formandas e convidadas.
      </PageIntro>
      <section className="wide pkgs" data-tone="night">
        {salon.eventPackages.map((p, i) => (
          <Reveal key={p.name} delay={i * 90}>
            <button type="button" className={`pkg2 ${pkg === p.name ? 'selected' : ''}`} aria-pressed={pkg === p.name} data-cursor="Escolher"
              onClick={() => { setPkg(p.name); document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="pkg2-num">{roman[i]}</span>
              <span className="mono-label">{p.subtitle}</span>
              <span className="pkg2-name">{p.name}</span>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <span className="pkg2-foot mono-label"><span>Sob consulta</span><span>{pkg === p.name ? '● Selecionado' : 'Escolher →'}</span></span>
            </button>
          </Reveal>
        ))}
      </section>

      <section className="wide quote-form" id="orcamento" data-tone="night">
        {m.isSuccess ? (
          <Reveal className="success">
            <Sparkles size={40} strokeWidth={1.2} />
            <h2>Pedido enviado.</h2>
            <p>O salão vai entrar em contato pelo WhatsApp para montar o seu orçamento.</p>
            <a className="btn btn-ghost" href={whatsappUrl(`Olá! Acabei de pedir um orçamento de ${pkg} pelo site para ${f.date.split('-').reverse().join('/')}.`)} target="_blank" rel="noreferrer">Adiantar pelo WhatsApp</a>
          </Reveal>
        ) : (
          <>
            <div className="qf-head">
              <span className="sec-head mono-label"><span>—</span><span>Orçamento</span><span>Resposta pelo WhatsApp</span></span>
              <Lines className="big-title">{['Peça seu', <em key="e">orçamento.</em>]}</Lines>
              <p className="qf-pkg">Pacote escolhido <b>{pkg}</b></p>
            </div>
            <form className="qf" onSubmit={(e) => { e.preventDefault(); m.mutate({ ...f, pkg }); }}>
              <label><span className="mono-label">Nome</span><input required minLength={2} maxLength={100} value={f.name} onChange={set('name')} autoComplete="name" /></label>
              <label><span className="mono-label">WhatsApp</span><input required type="tel" value={f.whatsapp} onChange={set('whatsapp')} placeholder="(51) 99999-9999" autoComplete="tel" /></label>
              <label><span className="mono-label">E-mail · opcional</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
              <label><span className="mono-label">Data do evento</span><input required type="date" min={todaySP()} value={f.date} onChange={set('date')} /></label>
              <label className="full"><span className="mono-label">Conte um pouco do evento · opcional</span><textarea maxLength={2000} value={f.message} onChange={set('message')} placeholder="Horário, local, quantas pessoas vão se arrumar…" /></label>
              <div className="full"><DataNotice what="para responder o seu orçamento" /></div>
              {m.error && <p className="alert full">{m.error.message}</p>}
              <button className="btn btn-gold btn-lg full-btn" disabled={m.isPending}><Send size={17} />{m.isPending ? 'Enviando…' : 'Enviar pedido'}</button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
