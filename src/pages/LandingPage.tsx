import { useEffect } from 'react';
import '../styles/landing.css';

import Topo from '../landing/Topo';
import BotaoPlayStore, { SeloPlayStore } from '../landing/BotaoPlayStore';
import VideoDemonstracao from '../landing/VideoDemonstracao';
import TelasScroll from '../landing/TelasScroll';
import Rodape from '../landing/Rodape';
import useRevelar from '../landing/useRevelar';
import usePalco from '../landing/usePalco';
import {
  FEEDBACKS,
  FUNDADORES,
  MAILTO_PRO,
  NOTA_LOJA,
  PERGUNTAS,
  PRINT_LOJA,
  TELAS_DO_APP,
} from '../landing/constantes';

function Rotulo({ children }: { children: string }) {
  return <p className="mono" style={{ color: 'var(--mint-texto)' }}>{children}</p>;
}

/** Quebra o texto em palavras animadas uma a uma (o leitor de tela lê o aria-label do H1). */
function Palavras({ texto, inicio = 0 }: { texto: string; inicio?: number }) {
  const palavras = texto.split(' ');
  return (
    <>
      {palavras.map((palavra, i) => (
        <span key={i} className="palavra" style={{ ['--i' as string]: inicio + i }}>
          {palavra}
          {i < palavras.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  );
}

const TIRA = [
  'Questionário em 3 etapas',
  'Plano dividido por refeição',
  'Macros em cada refeição',
  'Ajuste por conversa com a IA',
  'Registro de água e de peso',
  'Sequência de hábitos',
  'Android, na Play Store',
];

/** Links internos (#secao) com rolagem suave via JS, sem `scroll-behavior` no CSS (que atrapalha o ScrollTrigger). */
function useAncorasSuaves() {
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href')!.slice(1);
      const alvo = id ? document.getElementById(id) : null;
      if (!alvo) return;
      e.preventDefault();
      const menos = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      alvo.scrollIntoView({ behavior: menos ? 'auto' : 'smooth' });
      history.replaceState(null, '', `#${id}`);
    };
    document.addEventListener('click', clique);
    return () => document.removeEventListener('click', clique);
  }, []);
}

/** Recursos que aparecem nas telas do app. Confirmar se valem para os dois planos. */
const RECURSOS_DO_PLANO = [
  'Plano alimentar montado pela IA',
  'Ajustes por conversa com a IA',
  'Registro de refeições, calorias e macros',
  'Progresso de peso, meta e IMC',
  'Lembretes de refeição e água',
];

export default function LandingPage() {
  useRevelar();
  useAncorasSuaves();
  const palco = usePalco();

  return (
    <div className="dietai" id="inicio">
      <div className="progresso" aria-hidden="true" />
      <Topo />

      <main>
        {/* ====================================================== HERO */}
        <section className="hero">
          <div className="brilho" aria-hidden="true" />

          <div className="wrap">
            <div className="topo-texto">
              <p className="etiqueta entra entra-1">
                <b>Android</b>
                <span>Disponível na Google Play</span>
              </p>

              <h1 className="h1" aria-label="Um app, dois jeitos de cuidar da alimentação.">
                <span aria-hidden="true">
                  <Palavras texto="Um app," />{' '}
                  <span className="apagado">
                    <Palavras texto="dois jeitos de cuidar da alimentação." inicio={2} />
                  </span>
                </span>
              </h1>

              <p className="lead entra entra-3">
                DietAI Individual para a sua rotina. DietAI Pro, em breve, para quem acompanha
                pacientes e alunos.
              </p>

              <div className="acoes entra entra-4">
                <BotaoPlayStore origem="hero" texto="Baixar no Android" comSeta />
                <a className="btn btn--vazio" href="#pro">
                  Conhecer o Pro
                </a>
              </div>

              <div className="micro entra entra-5">
                <SeloPlayStore origem="hero" />
                <span className="nota">Grátis para baixar no Android.</span>
              </div>
            </div>
          </div>

          <div className="wrap">
            <div className="palco entra entra-6" ref={palco}>
              <div className="painel">
                <div className="grade" aria-hidden="true" />
                <div className="aro" aria-hidden="true" />

                <div className="vitrine">
                  <div className="aparelho aparelho--esq" style={{ ['--tela' as string]: 'url(/app/refeicoes.webp)' }}>
                    <span className="status" aria-hidden="true">
                      <i>9:41</i>
                      <em />
                    </span>
                    <img
                      src="/app/refeicoes.webp"
                      width={PRINT_LOJA.largura}
                      height={PRINT_LOJA.altura}
                      alt="Tela de refeições do dietAI com calorias de hoje e macronutrientes"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="aparelho aparelho--centro" style={{ ['--tela' as string]: 'url(/app/inicio.webp)' }}>
                    <span className="status" aria-hidden="true">
                      <i>9:41</i>
                      <em />
                    </span>
                    <img
                      src="/app/inicio.webp"
                      width={PRINT_LOJA.largura}
                      height={PRINT_LOJA.altura}
                      alt="Tela inicial do dietAI com o plano de hoje em quatro refeições, calorias do dia e progresso da semana"
                      {...{ fetchpriority: 'high' }}
                      decoding="async"
                    />
                  </div>

                  <div className="aparelho aparelho--dir" style={{ ['--tela' as string]: 'url(/app/progresso.webp)' }}>
                    <span className="status" aria-hidden="true">
                      <i>9:41</i>
                      <em />
                    </span>
                    <img
                      src="/app/progresso.webp"
                      width={PRINT_LOJA.largura}
                      height={PRINT_LOJA.altura}
                      alt="Tela de progresso do dietAI com peso atual, meta de peso e IMC"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <p className="ficha ficha--a">
                    <span className="ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                    </span>
                    <span>
                      <b>Plano com horário e porção</b>
                      <small>4 refeições no dia</small>
                    </span>
                  </p>
                  <p className="ficha ficha--b">
                    <span className="ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    </span>
                    <span>
                      <b>Você ajusta o que não serve</b>
                      <small>troca e remove direto no plano</small>
                    </span>
                  </p>
                </div>
              </div>

              <p className="legenda-painel">
                <span className="pt" aria-hidden="true" />
                <b>Prints reais do app</b>
                <span>Versão Android publicada na Google Play, consultada em 19/11/2026</span>
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================== TIRA */}
        <div className="tira" aria-hidden="true">
          <div className="pista">
            {[0, 1].map((volta) => (
              <div key={volta} style={{ display: 'flex' }}>
                {TIRA.map((item) => (
                  <span className="item" key={`${volta}-${item}`}>
                    <i>&#9679;</i>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ============================================ DOIS PRODUTOS */}
        <section className="sec">
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '54ch', marginInline: 'auto' }}>
              <Rotulo>01 / Os dois produtos</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                Escolha por onde <span className="risco">você entra.</span>
              </h2>
            </div>

            <div className="produtos rev-grupo">
              <article className="produto">
                <div className="cabeca">
                  <h3 className="h3">DietAI Individual</h3>
                  <span className="etiqueta">
                    <b>Android</b>
                    <span>Disponível</span>
                  </span>
                </div>
                <p>
                  Responda algumas perguntas e receba um plano com horários, refeições e macros.
                  Registre o que comeu, a água e o peso.
                </p>
                <BotaoPlayStore origem="meio" texto="Baixar no Android" comSeta />
              </article>

              <article className="produto produto--pro">
                <div className="cabeca">
                  <h3 className="h3">DietAI Pro</h3>
                  <span className="selo-breve">Em breve</span>
                </div>
                <p>
                  Planos montados e editados pelo nutricionista, com acompanhamento em tempo real.
                  Educadores físicos acompanham a adesão dos alunos.
                </p>
                <a className="btn btn--vazio" href={MAILTO_PRO}>
                  Quero ser avisado
                  <span className="bolha" aria-hidden="true">
                    &#8594;
                  </span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ====================================== A IA MONTA, VOCÊ DECIDE */}
        <section className="sec">
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '58ch', marginInline: 'auto' }}>
              <Rotulo>02 / Antes de tudo</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                A IA monta. <span className="risco" style={{ color: 'var(--mint-texto)' }}>Você decide.</span>
              </h2>
              <p className="lead" style={{ marginTop: '18px' }}>
                No Individual, a primeira versão do plano sai em segundos. Ela é uma sugestão
                automática, não uma prescrição: você ajusta o que não serve antes de seguir.
              </p>
            </div>

            <div className="bento rev-grupo" style={{ marginTop: 'clamp(32px,4vw,52px)' }}>
              <article className="cartao cartao--escuro cartao--largo">
                <p className="selo-num">01</p>
                <h3 className="h3">O plano é seu para ajustar</h3>
                <p>
                  O app sugere refeições, horários e quantidades. Você troca ou remove alimentos
                  direto no plano e corrige a porção. O próprio app avisa isso no fim de cada
                  plano:
                </p>
                <div className="recorte">
                  <img
                    src="/app/aviso-ia.webp"
                    width={362}
                    height={125}
                    alt="Aviso dentro do app: este plano foi gerado automaticamente pela IA com base nas suas informações e objetivos, e você pode ajustar as refeições depois no app"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              <article className="cartao cartao--estreito">
                <p className="selo-num">02</p>
                <h3 className="h3">Menos conta na mão</h3>
                <p>
                  Cálculo de calorias do dia, distribuição de macros e montagem das refeições saem
                  prontos. Você parte de algo pronto em vez de uma tabela em branco.
                </p>
              </article>

              <article className="cartao cartao--mint cartao--cheio">
                <p className="selo-num">03</p>
                <h3 className="h3">O que o app não faz</h3>
                <p>
                  Não avalia exame, não diagnostica e não substitui consulta. O questionário não
                  pergunta doença, alergia nem medicamento. Se for o seu caso, fale com um
                  nutricionista antes de seguir qualquer plano.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================== COMO FUNCIONA */}
        <section className="sec" id="como-funciona" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '54ch', marginInline: 'auto' }}>
              <Rotulo>03 / Como funciona o Individual</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                Três passos, um plano na tela.
              </h2>
            </div>

            <div className="passos rev-grupo" style={{ marginTop: 'clamp(32px,4vw,52px)' }}>
              <article className="passo-cartao">
                <div className="cabeca">
                  <span className="bola" aria-hidden="true">
                    1
                  </span>
                  <h3 className="h3">Conte a sua rotina</h3>
                </div>
                <p className="nota" style={{ fontSize: '0.97rem' }}>
                  Idade, peso, altura, gênero, nível de atividade e objetivo. São três telas curtas,
                  e o app mostra uma revisão dos dados antes de gerar qualquer coisa.
                </p>
                <div className="tela">
                  <img
                    src="/app/passo-1-dados.webp"
                    width={724}
                    height={822}
                    alt="Formulário do dietAI pedindo nome completo, idade, peso e altura"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              <article className="passo-cartao">
                <div className="cabeca">
                  <span className="bola" aria-hidden="true">
                    2
                  </span>
                  <h3 className="h3">Receba a primeira versão</h3>
                </div>
                <p className="nota" style={{ fontSize: '0.97rem' }}>
                  O plano volta dividido por refeição, com horário, itens e os macros de cada uma. É
                  daí que você parte, em vez de uma tabela em branco.
                </p>
                <div className="tela">
                  <img
                    src="/app/passo-2-plano.webp"
                    width={724}
                    height={536}
                    alt="Cartão plano de hoje do dietAI: próxima refeição café da manhã às 8h, quatro refeições no dia e meta de 1410 kcal"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              <article className="passo-cartao">
                <div className="cabeca">
                  <span className="bola" aria-hidden="true">
                    3
                  </span>
                  <h3 className="h3">Ajuste e acompanhe</h3>
                </div>
                <p className="nota" style={{ fontSize: '0.97rem' }}>
                  Não toma leite? Você troca ou remove o alimento direto no plano, ou pede o ajuste
                  conversando com a IA e confirma depois de ler o que mudou.
                </p>
                <div className="tela">
                  <img
                    src="/app/passo-3-ajuste.webp"
                    width={724}
                    height={697}
                    alt="Sugestões rápidas para a IA do dietAI, como meu orçamento caiu para 300 reais por mês e agora treino à noite"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            </div>

            <p className="nota rev" style={{ marginTop: '30px', maxWidth: '70ch' }}>
              No vídeo desta página, o plano aparece 1 min 18 s depois do início do cadastro.
            </p>
          </div>
        </section>

        {/* ===================================================== VÍDEO */}
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="video-cartao rev-zoom">
              <div className="conteudo">
                <div>
                  <p className="mono" style={{ color: 'var(--mint)' }}>
                    04 / Demonstração
                  </p>
                  <h2 className="h2" style={{ marginTop: '14px' }}>
                    O fluxo inteiro, sem corte.
                  </h2>
                  <p className="lead" style={{ marginTop: '18px' }}>
                    Gravação de tela do DietAI Individual em Android, 2 min 15 s. O vídeo só começa
                    a baixar quando você clica.
                  </p>

                </div>

                <VideoDemonstracao />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================ DENTRO DO APP */}
        <section className="sec" id="dentro-do-app" style={{ paddingTop: 0 }}>
          <TelasScroll
            telas={TELAS_DO_APP}
            cabecalho={
              <div className="ts-cabeca rev">
                <Rotulo>05 / Dentro do app</Rotulo>
                <h2 className="h2" style={{ marginTop: '14px' }}>
                  O que acontece <span className="risco">depois que o plano sai.</span>
                </h2>
                <p className="lead" style={{ marginTop: '16px' }}>
                  O plano não termina quando sai da tela. Você marca as refeições feitas, registra
                  a água e atualiza o peso.
                </p>
              </div>
            }
          />

          <div className="wrap">
            <p className="nota centro rev" style={{ marginTop: '28px', maxWidth: '74ch', marginInline: 'auto' }}>
              O que está publicado hoje é o DietAI Individual: cada pessoa responde o questionário
              no próprio celular. O painel para profissionais é o DietAI Pro, que ainda não está
              disponível.
            </p>
          </div>
        </section>

        {/* ======================================================== PRO */}
        <section className="sec" id="pro" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="pro-cartao rev-zoom">
              <p className="mono" style={{ color: 'var(--mint)' }}>
                06 / DietAI Pro
              </p>

              <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <h2 className="h2">Para quem acompanha outras pessoas.</h2>
                <span className="selo-breve">Em breve</span>
              </div>

              <p className="lead" style={{ marginTop: '18px' }}>
                O painel do DietAI Pro ainda está em construção. Quando ele existir, é isto que você
                vai poder fazer:
              </p>

              <ul className="pro-lista">
                <li>Monte e ajuste o plano de cada paciente.</li>
                <li>Veja refeições registradas, água e peso conforme o paciente atualiza.</li>
                <li>O paciente autoriza o acesso e pode retirar essa autorização quando quiser.</li>
              </ul>

              <p className="pro-nota">
                Profissionais de educação física acompanham a rotina e a adesão dos alunos. Montar e
                editar a dieta continua sendo do nutricionista. Nada do Pro está no ar: não há preço,
                assinatura nem área de acesso.
              </p>

              <div className="acoes-legal">
                <a className="btn btn--mint" href={MAILTO_PRO}>
                  Quero ser avisado
                  <span className="bolha" aria-hidden="true">
                    &#8594;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================== FEEDBACK */}
        <section className="sec" id="feedback" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '58ch', marginInline: 'auto' }}>
              <Rotulo>07 / Feedback do app</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                O que diz <span className="risco">quem já testou.</span>
              </h2>
              <p className="lead" style={{ marginTop: '16px' }}>
                Mensagens enviadas por pessoas que baixaram o DietAI e usaram o app no próprio
                celular. Texto do jeito que chegou, sem nome, para preservar quem escreveu.
              </p>
            </div>

            <div className="feedback rev" style={{ marginTop: 'clamp(30px,4vw,48px)' }}>
              {[FEEDBACKS, [...FEEDBACKS].reverse()].map((itens, linha) => (
                <div
                  className={linha === 0 ? 'fila' : 'fila fila--volta'}
                  key={linha}
                  aria-hidden={linha === 1 ? true : undefined}
                >
                  {[0, 1].map((volta) => (
                    <div key={volta} aria-hidden={volta === 1 ? true : undefined}>
                      {itens.map((texto, i) => {
                        const tom = (i + linha) % 3;
                        return (
                          <figure
                            key={`${volta}-${i}`}
                            className={`balao${tom === 1 ? ' balao--escuro' : tom === 2 && i % 2 === 0 ? ' balao--mint' : ''}`}
                          >
                            <blockquote>{texto}</blockquote>
                            <figcaption>
                              <span className="av" aria-hidden="true">
                                {i + 1}
                              </span>
                              Usuário do DietAI · Android
                            </figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <p className="nota centro rev" style={{ marginTop: '22px' }}>
              Relatos de usuários do app, não de profissionais de saúde. {NOTA_LOJA}
            </p>
          </div>
        </section>

        {/* ===================================================== PREÇO */}
        <section className="sec" id="preco" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '50ch', marginInline: 'auto' }}>
              <Rotulo>08 / Preço do Individual</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                Quanto custa.
              </h2>
              <p className="lead" style={{ marginTop: '18px' }}>
                Grátis: registrar refeições, água e progresso, e fazer perguntas à IA.
              </p>
            </div>

            <div className="planos rev-grupo">
              <article className="plano">
                <p className="mono plano-nome">Mensal</p>
                <p className="plano-preco">
                  <span className="moeda">R$</span>
                  <b>19</b>
                  <span className="centavos">,99</span>
                  <span className="periodo">/mês</span>
                </p>
                <p className="plano-resumo">Para começar agora e pagar mês a mês.</p>
                <ul className="plano-lista">
                  {RECURSOS_DO_PLANO.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <span className="btn btn--inerte">Planos em breve</span>
              </article>

              <article className="plano plano--destaque">
                <span className="plano-selo">Mais escolhido</span>
                <p className="mono plano-nome">Anual</p>
                <p className="plano-preco">
                  <span className="moeda">R$</span>
                  <b>239</b>
                  <span className="periodo">/ano</span>
                </p>
                <p className="plano-resumo">
                  Um pagamento só, o equivalente a <strong>R$ 19,92 por mês</strong>. Um ano inteiro
                  sem pensar em renovação.
                </p>
                <ul className="plano-lista">
                  {RECURSOS_DO_PLANO.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <span className="btn btn--inerte">Planos em breve</span>
              </article>
            </div>

            <p className="nota centro rev" style={{ marginTop: '22px', maxWidth: '74ch', marginInline: 'auto' }}>
              Os planos mensal e anual ainda não estão disponíveis para assinatura dentro do app.
              Hoje o DietAI Individual é gratuito na Google Play.
            </p>
          </div>
        </section>

        {/* ================================================ FUNDADORES */}
        <section className="sec" id="fundadores" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '58ch', marginInline: 'auto' }}>
              <Rotulo>09 / Quem faz</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                Os fundadores <span className="risco">do DietAI.</span>
              </h2>
              <p className="lead" style={{ marginTop: '16px' }}>
                O DietAI foi criado por Eliel Nicolas e Gabriel Mota. São eles que respondem pelo
                produto, leem o feedback que chega e decidem o que entra na próxima versão.
              </p>
            </div>

            <div className="fundadores" style={{ marginTop: 'clamp(30px,4vw,48px)' }}>
              {FUNDADORES.map((f, i) => (
                <article key={f.nome} className={`fundador ${i === 0 ? 'rev-esq' : 'rev-dir'}`}>
                  <div className={`retrato retrato--${f.recorte ? 'recorte' : 'foto'}`}>
                    <img
                      src={f.foto}
                      width={f.dimensoes[0]}
                      height={f.dimensoes[1]}
                      alt={`Foto de ${f.nome}, ${f.papel} do dietAI`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="identidade">
                      <p className="mono papel">{f.papel}</p>
                      <h3 className="h3">{f.nome}</h3>
                    </div>
                  </div>
                  <div className="corpo">
                    <p>{f.bio}</p>
                    {f.tags.length > 0 && (
                      <div className="tags">
                        {f.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="manifesto rev">
              <p className="mono" style={{ color: 'var(--mint-texto)', fontSize: 'var(--t-mini)' }}>
                Por que existe
              </p>
              <p>
                O DietAI nasceu porque dieta pronta da internet não conhece a rotina de quem vai
                segui-la. Eliel Nicolas e Gabriel Mota querem tornar o plano alimentar mais fácil de
                entender e de cumprir.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================== DÚVIDAS */}
        <section className="sec" id="duvidas" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="centro rev" style={{ maxWidth: '54ch', marginInline: 'auto' }}>
              <Rotulo>10 / Dúvidas</Rotulo>
              <h2 className="h2" style={{ marginTop: '14px' }}>
                Perguntas que chegam antes do download.
              </h2>
            </div>

            <div
              className="faq rev-grupo"
              style={{ marginTop: 'clamp(28px,3vw,42px)', marginInline: 'auto' }}
            >
              {PERGUNTAS.map((item, indice) => (
                <details key={item.id} open={indice === 0}>
                  <summary>
                    {item.pergunta}
                    <span className="cruz" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="resposta">
                    {item.resposta.map((paragrafo) => (
                      <p key={paragrafo}>{paragrafo}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================= CTA FINAL */}
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta rev-zoom">
              <div className="conteudo">
                <div>
                  <p className="mono" style={{ color: 'var(--mint)' }}>
                    11 / Começar
                  </p>
                  <h2 className="h2" style={{ marginTop: '14px' }}>
                    Comece pelo seu plano.
                  </h2>
                  <p className="lead" style={{ marginTop: '18px' }}>
                    Responda o questionário no seu celular e veja o plano na tela em poucos minutos.
                  </p>

                  <div className="acoes">
                    <BotaoPlayStore origem="final" texto="Baixar na Play Store" comSeta />
                    <SeloPlayStore origem="final" />
                  </div>

                  <p className="nota" style={{ marginTop: '22px', color: '#8E9A97' }}>
                    Disponível para Android. Grátis para baixar.
                  </p>
                </div>

                <img
                  className="fone-cta"
                  src="/app/chat-ia.webp"
                  width={PRINT_LOJA.largura}
                  height={PRINT_LOJA.altura}
                  alt="Assistente nutricional do dietAI com resumo do dia e sugestões rápidas de perguntas para a IA"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </div>
  );
}
