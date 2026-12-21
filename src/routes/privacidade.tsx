import { createFileRoute } from '@tanstack/react-router';
import { MessageCircle } from 'lucide-react';
import { salon, pageHead, whatsappUrl } from '@/config/salon';
import { PageIntro } from '@/components/layout';
import { Reveal } from '@/components/fx';

export const Route = createFileRoute('/privacidade')({
  head: () => pageHead('Privacidade e termos', 'Como a D’Dior usa e protege os dados das clientes, e as regras do agendamento online.'),
  component: Privacy,
});

const L = salon.legal;
const pedido = whatsappUrl('Olá! Quero fazer um pedido sobre os meus dados pessoais (acesso, correção ou exclusão).');

const toc = [
  ['quem', 'Quem cuida dos seus dados'],
  ['dados', 'Quais dados usamos e para quê'],
  ['navegador', 'Cookies e armazenamento'],
  ['compartilhamento', 'Com quem compartilhamos'],
  ['prazo', 'Por quanto tempo guardamos'],
  ['direitos', 'Seus direitos'],
  ['seguranca', 'Segurança e incidentes'],
  ['termos', 'Termos do agendamento online'],
] as const;

function Privacy() {
  return (
    <main>
      <PageIntro eyebrow="Privacidade e termos" tone="night" title={['Seus dados,', <em key="e">bem cuidados.</em>]}>
        Em linguagem simples: o que coletamos, por que, por quanto tempo e como você pode pedir para ver, corrigir ou apagar. Última atualização: {L.atualizadoEm}.
      </PageIntro>
      <section className="wide legal" data-tone="night">
        <nav className="legal-toc" aria-label="Nesta página">
          {toc.map(([id, t], i) => <a key={id} href={`#${id}`}><small className="mono-label">{String(i + 1).padStart(2, '0')}</small>{t}</a>)}
        </nav>
        <div className="legal-body">
          <Reveal as="article" id="quem">
            <h2>Quem cuida dos seus dados</h2>
            <p>
              O responsável pelos dados pessoais tratados neste site (o "controlador", na LGPD) é o salão <b>{salon.name}</b>
              {L.razaoSocial && <>, {L.razaoSocial}</>}{L.documento && <>, inscrito sob o nº {L.documento}</>}, na {salon.address}, {salon.district}, {salon.city}.
            </p>
            <p>Para qualquer assunto sobre privacidade, fale com o salão pelo WhatsApp {salon.phoneDisplay}.</p>
          </Reveal>

          <Reveal as="article" id="dados">
            <h2>Quais dados usamos e para quê</h2>
            <div className="legal-table">
              <div><h3>Agendamento online</h3><p><b>Dados:</b> nome, WhatsApp, e-mail (opcional), observações, serviços, profissional e horário.</p><p><b>Para quê:</b> marcar, confirmar, lembrar e, se preciso, remarcar o seu atendimento.</p><p><b>Base legal:</b> procedimentos para a prestação do serviço que você pediu (art. 7º, V, da LGPD).</p></div>
              <div><h3>Pedido de orçamento (noivas e eventos)</h3><p><b>Dados:</b> nome, WhatsApp, e-mail (opcional), data do evento, pacote e mensagem.</p><p><b>Para quê:</b> responder e montar o seu orçamento.</p><p><b>Base legal:</b> procedimentos preliminares a um contrato, a seu pedido (art. 7º, V).</p></div>
              <div><h3>Consultar ou cancelar um horário</h3><p><b>Dados:</b> WhatsApp e código do agendamento.</p><p><b>Para quê:</b> encontrar o seu horário. Nada novo é guardado.</p></div>
              <div><h3>Estatísticas de visitas</h3><p><b>Dados:</b> página vista, de onde veio (Instagram, Google…), tipo de aparelho, cidade aproximada pela rede de internet e um código aleatório guardado no seu navegador. <b>Não guardamos IP, nome nem contato.</b></p><p><b>Para quê:</b> entender como as pessoas encontram o salão e melhorar o site.</p><p><b>Base legal:</b> legítimo interesse (art. 7º, IX), com dados mínimos e sem identificar você.</p></div>
            </div>
            <p>Não pedimos dados sensíveis (como saúde) e não usamos seus dados para propaganda de terceiros. O site não é voltado para menores de idade sem acompanhamento do responsável.</p>
          </Reveal>

          <Reveal as="article" id="navegador">
            <h2>Cookies e armazenamento no navegador</h2>
            <p>Este site <b>não usa cookies</b>. Ele guarda três pequenas anotações no próprio navegador, que não identificam você:</p>
            <ul>
              <li><b>hb-v</b>: código aleatório para contar pessoas diferentes nas estatísticas;</li>
              <li><b>hb-s</b>: marca o início da visita, para saber de onde ela veio;</li>
              <li><b>hb-intro</b>: lembra que você já viu a animação de abertura.</li>
            </ul>
            <p>Você pode apagá-las a qualquer momento limpando os dados de navegação. O mapa do Google, quando carregado, segue a política de privacidade do próprio Google.</p>
          </Reveal>

          <Reveal as="article" id="compartilhamento">
            <h2>Com quem compartilhamos</h2>
            <p>Seus dados não são vendidos. Eles passam apenas pelos serviços necessários para o site funcionar (os "operadores"):</p>
            <ul>
              <li><b>Supabase</b>: banco de dados onde ficam os agendamentos e pedidos;</li>
              <li><b>Cloudflare</b>: hospedagem do site e identificação da cidade aproximada nas estatísticas;</li>
              <li><b>Google</b>: o mapa da página inicial;</li>
              <li><b>WhatsApp (Meta)</b>: só quando você escolhe conversar com o salão por lá.</li>
            </ul>
            <p>Esses serviços podem manter os dados em servidores fora do Brasil, com as garantias previstas na LGPD (art. 33). Também podemos compartilhar dados se uma lei ou autoridade exigir.</p>
          </Reveal>

          <Reveal as="article" id="prazo">
            <h2>Por quanto tempo guardamos</h2>
            <ul>
              <li><b>Agendamentos e pedidos de orçamento:</b> {L.retencao} depois do atendimento ou do pedido. Depois disso, são apagados automaticamente.</li>
              <li><b>Estatísticas de visitas:</b> 400 dias, também com exclusão automática.</li>
            </ul>
            <p>Se você pedir a exclusão antes, apagamos assim que confirmarmos que o pedido é seu, salvo o que a lei obrigar a manter.</p>
          </Reveal>

          <Reveal as="article" id="direitos">
            <h2>Seus direitos</h2>
            <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
            <ul>
              <li>confirmação de que tratamos seus dados e acesso a eles;</li>
              <li>correção de dados incompletos ou errados;</li>
              <li>exclusão dos seus dados;</li>
              <li>informação sobre com quem eles são compartilhados;</li>
              <li>oposição a um uso com o qual você não concorde.</li>
            </ul>
            <p>Para pedir, mande uma mensagem ao salão. Para sua segurança, confirmamos que o pedido é seu, pelo mesmo WhatsApp usado no agendamento, e respondemos em até 15 dias.</p>
            <a className="btn btn-gold" href={pedido} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Fazer um pedido sobre meus dados</a>
            <p className="legal-small">Se não ficar satisfeita com a resposta, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD), em gov.br/anpd.</p>
          </Reveal>

          <Reveal as="article" id="seguranca">
            <h2>Segurança e incidentes</h2>
            <p>O site usa conexão criptografada (HTTPS). Os dados das clientes não ficam abertos ao público: só o salão acessa, com senha, e o sistema bloqueia tentativas repetidas de adivinhá-la. Se acontecer um incidente de segurança que possa trazer risco a você, avisaremos as pessoas afetadas e a ANPD, como manda a lei.</p>
          </Reveal>

          <Reveal as="article" id="termos">
            <h2>Termos do agendamento online</h2>
            <ul>
              <li>O agendamento é feito na hora e fica confirmado na tela, com um código. Guarde o código para consultar ou cancelar.</li>
              <li>Se não puder ir, cancele em <b>Meu agendamento</b> ou avise o salão pelo WhatsApp o quanto antes, para liberar o horário para outra cliente.</li>
              <li>Os valores do site são "a partir de". Serviços como mechas e alisamentos dependem do comprimento e do volume do cabelo, e o valor final é combinado no salão.</li>
              <li>O salão pode precisar remarcar um horário por imprevisto. Nesse caso, entra em contato pelo WhatsApp informado.</li>
              <li>As fotos da galeria são trabalhos reais do salão, publicados no Instagram @{salon.instagram}.</li>
              <li>Agendamentos falsos ou repetidos podem ser cancelados pelo salão.</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
