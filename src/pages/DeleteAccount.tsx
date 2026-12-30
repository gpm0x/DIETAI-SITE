import { Link } from 'react-router-dom';
import '../styles/landing.css';
import Topo from '../landing/Topo';
import Rodape from '../landing/Rodape';
import {
  EMAIL_PRIVACIDADE,
  NOME_APP_LOJA,
  PLAY_STORE_ID,
  PLAY_STORE_URL,
  PRAZO_RESPOSTA_DIAS,
} from '../landing/constantes';

const ASSUNTO = 'Excluir minha conta DietAI';

const MAILTO =
  `mailto:${EMAIL_PRIVACIDADE}` +
  `?subject=${encodeURIComponent(ASSUNTO)}` +
  `&body=${encodeURIComponent(
    'Quero excluir minha conta do DietAI.\n\n' +
      'E-mail cadastrado no app: \n' +
      'Quero apagar: todos os meus dados (ou escreva aqui quais dados).\n'
  )}`;

/**
 * Pagina exigida pelo Google Play para exclusao de conta.
 * Publica, sem login e sem precisar do app instalado.
 */
export default function DeleteAccount() {
  return (
    <div className="dietai">
      <Topo />

      <main className="sec">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--mint-texto)' }}>
            Documento / Exclusão de conta
          </p>

          <h1 className="h2" style={{ marginTop: '14px' }}>
            Excluir sua conta do DietAI
          </h1>

          <div className="texto-legal">
            <p>
              Esta página vale para o aplicativo <strong>DietAI</strong>, publicado na{' '}
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                Google Play
              </a>{' '}
              como <strong>{NOME_APP_LOJA}</strong>, identificador <strong>{PLAY_STORE_ID}</strong>,
              e para este site.
            </p>
            <p>
              Responsáveis: <strong>Eliel Nicolas</strong> e <strong>Gabriel Mota</strong>. Contato
              para privacidade e exclusão de dados:{' '}
              <a href={`mailto:${EMAIL_PRIVACIDADE}`}>{EMAIL_PRIVACIDADE}</a>.
            </p>

            <h2 className="h3">Como pedir a exclusão</h2>
            <ol className="passos">
              <li>
                Envie um e-mail para{' '}
                <a href={`mailto:${EMAIL_PRIVACIDADE}`}>{EMAIL_PRIVACIDADE}</a>.
              </li>
              <li>
                Use o assunto <strong>“{ASSUNTO}”</strong>.
              </li>
              <li>Escreva do mesmo e-mail que você cadastrou no app, para confirmarmos que é você.</li>
              <li>
                Diga se quer apagar tudo ou só parte dos dados. Se for só parte, escreva quais.
              </li>
            </ol>

            <div className="acao-legal">
              <a className="btn btn--principal" href={MAILTO}>
                Escrever o e-mail de exclusão
                <span className="bolha" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>

            <p className="nota" style={{ marginTop: '14px' }}>
              O botão abre o seu programa de e-mail com o assunto já preenchido. Não há formulário
              nesta página: o pedido é feito por e-mail, e é esse e-mail que registra a sua
              solicitação.
            </p>

            <h2 className="h3">O que é apagado</h2>
            <p>Apagamos tudo o que estiver ligado à sua conta:</p>
            <ul className="lista-legal">
              <li>
                <strong>Cadastro:</strong> nome, e-mail e telefone.
              </li>
              <li>
                <strong>Dados de saúde:</strong> idade, peso, altura, sexo, nível de atividade e
                objetivo.
              </li>
              <li>
                <strong>Registros do dia a dia:</strong> refeições do plano, alimentos registrados à
                mão, água, medidas e peso do progresso, sequência de dias.
              </li>
              <li>
                <strong>Conversas com o assistente</strong> dentro do app e a foto de perfil, se você
                tiver enviado uma.
              </li>
            </ul>

            <h2 className="h3">O que é mantido, por qual motivo e por quanto tempo</h2>
            <p>
              Fica guardado apenas o próprio e-mail do seu pedido e a nossa resposta, na caixa de
              e-mail do suporte. O motivo é poder comprovar que o pedido foi recebido e atendido.
              Esse registro é apagado depois de 6 meses, ou antes se você pedir no mesmo e-mail.
            </p>
            <p>
              Hoje não há nenhum outro dado que precisemos manter por obrigação legal. Se em algum
              pedido isso mudar, nós dizemos na resposta qual é o dado, por qual motivo ele precisa
              ficar e por quanto tempo.
            </p>

            <h2 className="h3">Prazo de resposta</h2>
            <p>
              Respondemos em até <strong>{PRAZO_RESPOSTA_DIAS} dias</strong> contados do recebimento
              do e-mail, confirmando o que foi apagado.
            </p>

            <h2 className="h3">Apagar só alguns dados, sem excluir a conta</h2>
            <p>
              Dá para pedir a exclusão parcial. Use o mesmo e-mail e liste o que você quer apagar —
              por exemplo, só o histórico de peso e medidas, só os registros de refeições, ou só a
              foto de perfil. A conta e o restante dos dados continuam como estão.
            </p>

            <div className="bloco-legal">
              <p className="h3">Na versão publicada hoje, você mesmo apaga tudo na hora</p>
              <p>
                Na versão do DietAI que está na Google Play, o que você digita fica só no seu
                aparelho: o app não envia esses dados para nenhum servidor nosso e não guarda nada em
                banco de dados. Por isso você não precisa esperar e-mail nenhum para apagar.
              </p>
              <ul className="lista-legal">
                <li>Encerrar o app já limpa os dados daquela sessão.</li>
                <li>
                  Desinstalar o app, ou usar <strong>Configurações &rsaquo; Apps &rsaquo; DietAI
                  &rsaquo; Armazenamento &rsaquo; Limpar dados</strong> no Android, apaga tudo
                  imediatamente.
                </li>
              </ul>
              <p>
                O canal por e-mail continua valendo e é o caminho oficial para registrar o pedido,
                para pedir confirmação por escrito e para apagar qualquer troca de mensagens que você
                tenha tido com o suporte.
              </p>
            </div>

            <h2 className="h3">Política de privacidade</h2>
            <p>
              O detalhamento de quais dados o app usa, para quê e onde ficam está em{' '}
              <Link to="/privacidade">/privacidade</Link>.
            </p>

            <p className="nota" style={{ marginTop: '26px' }}>
              O DietAI não substitui o acompanhamento de um nutricionista ou médico.
            </p>
          </div>
        </div>
      </main>

      <Rodape />
    </div>
  );
}
