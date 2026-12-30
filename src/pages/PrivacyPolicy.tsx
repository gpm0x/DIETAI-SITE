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
  SITE_URL,
} from '../landing/constantes';

/**
 * Politica de privacidade do DietAI.
 *
 * Cada afirmacao desta pagina foi conferida no codigo do app publicado
 * (Expo/React Native, ElielM10100/DietAI, branch DIETAI-VERSION2.0):
 * nenhuma chamada de rede, nenhuma persistencia, nenhum SDK de analytics,
 * publicidade ou telemetria, e a senha nao entra no estado do app.
 *
 * Regra de manutencao: nao escrever aqui nenhuma protecao que o codigo nao
 * tenha. Se o app passar a enviar dados para um servidor, esta pagina muda
 * antes do release.
 */
export default function PrivacyPolicy() {
  return (
    <div className="dietai">
      <Topo />

      <main className="sec">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--mint-texto)' }}>
            Documento / Privacidade
          </p>

          <h1 className="h2" style={{ marginTop: '14px' }}>
            Política de Privacidade
          </h1>

          <div className="texto-legal">
            <p className="nota">
              Versão 2.0 &middot; Em vigor desde 29 de dezembro de 2026 &middot; Aplica-se ao
              aplicativo DietAI para Android e a este site.
            </p>

            <p>
              A privacidade do DietAI não é uma promessa de texto: ela está na forma como o
              aplicativo foi construído. O app funciona inteiramente dentro do seu aparelho. Ele não
              tem servidor para onde mandar os seus dados, não carrega nenhum rastreador e não
              depende de nenhuma empresa terceira para montar o seu plano.
            </p>

            <div className="bloco-legal">
              <p className="h3">Em resumo</p>
              <ul className="lista-legal">
                <li>
                  <strong>Seus dados não saem do aparelho.</strong> O app não faz nenhuma conexão
                  com a internet para enviar o que você escreve.
                </li>
                <li>
                  <strong>Sua senha não é guardada.</strong> Ela não é salva no aparelho nem em
                  lugar nenhum.
                </li>
                <li>
                  <strong>Nenhum rastreador.</strong> Não há ferramenta de análise, de publicidade
                  nem de relatório de erros dentro do app.
                </li>
                <li>
                  <strong>Nada é vendido nem compartilhado.</strong> Não existe terceiro recebendo
                  dados seus.
                </li>
                <li>
                  <strong>Você apaga tudo quando quiser</strong>, sem pedir autorização a ninguém.
                </li>
              </ul>
            </div>

            <h2 className="h3">1. Quem é o responsável pelos seus dados</h2>
            <p>
              O DietAI é desenvolvido e mantido por <strong>Eliel Nicolas</strong> e{' '}
              <strong>Gabriel Mota</strong>, que respondem como controladores na forma da Lei Geral
              de Proteção de Dados (Lei nº 13.709/2018) e atuam como canal de atendimento ao
              titular.
            </p>
            <p>
              Contato para qualquer assunto de privacidade:{' '}
              <a href={`mailto:${EMAIL_PRIVACIDADE}`}>{EMAIL_PRIVACIDADE}</a>.
            </p>

            <h2 className="h3">2. A quem esta política se aplica</h2>
            <p>
              Ao site <strong>{SITE_URL.replace('https://', '')}</strong> e ao aplicativo{' '}
              <strong>DietAI</strong>, publicado na{' '}
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                Google Play
              </a>{' '}
              como <strong>{NOME_APP_LOJA}</strong>, identificador{' '}
              <strong>{PLAY_STORE_ID}</strong>. O aplicativo existe hoje apenas para Android.
            </p>

            <h2 className="h3">3. Quais dados o aplicativo trata</h2>
            <p>
              Somente o que você digita ou escolhe na tela. O app não coleta nada em segundo plano e
              não deduz informação sobre você a partir do uso.
            </p>
            <ul className="lista-legal">
              <li>
                <strong>Identificação:</strong> nome, e-mail e telefone (opcional).
              </li>
              <li>
                <strong>Dados de saúde:</strong> idade, peso, altura, sexo, nível de atividade
                física e objetivo. São dados sensíveis na definição do art. 5º, II da LGPD, e por
                isso ficam restritos ao seu aparelho.
              </li>
              <li>
                <strong>Registros de rotina:</strong> refeições marcadas como consumidas, alimentos
                registrados manualmente, consumo de água, peso e medidas corporais, sequência de
                dias cumpridos.
              </li>
              <li>
                <strong>Foto de perfil (opcional):</strong> uma imagem escolhida por você na
                galeria.
              </li>
              <li>
                <strong>Mensagens que você escreve</strong> para o assistente dentro do app.
              </li>
            </ul>

            <h2 className="h3">4. O que o aplicativo não coleta</h2>
            <p>
              Para deixar claro o que está fora do escopo: o DietAI não acessa localização,
              contatos, agenda, câmera, microfone, SMS nem histórico de navegação. Não usa
              identificador de publicidade, não cria perfil comportamental e não registra nenhum
              evento de telemetria.
            </p>
            <p>
              <strong>A sua senha não é armazenada.</strong> Ela é usada no momento em que você a
              digita e não é gravada no aparelho, não é enviada para lugar nenhum e não fica em
              nenhum banco de dados nosso.
            </p>

            <h2 className="h3">5. Para que os dados são usados</h2>
            <p>
              Exclusivamente para entregar o que você pediu ao abrir o app: calcular o seu IMC e a
              meta diária de água, montar a sugestão de plano alimentar com as calorias e os
              macronutrientes do dia, e acompanhar o seu progresso. Todo esse processamento acontece
              dentro do próprio aplicativo.
            </p>
            <p>
              Os dados não são usados para publicidade, para treinar modelos, para pontuar crédito,
              para seguros nem para qualquer finalidade diferente da que está escrita aqui.
            </p>

            <h2 className="h3">6. Base legal</h2>
            <p>
              O tratamento se apoia no seu consentimento, nos termos do art. 7º, I e, para os dados
              de saúde, do art. 11, I da LGPD. Você fornece cada informação de forma voluntária, ao
              preencher o questionário, e pode retirar o consentimento a qualquer momento fechando,
              limpando ou desinstalando o aplicativo, ou pelo canal do item 11.
            </p>

            <h2 className="h3">7. Onde os dados ficam e como são protegidos</h2>
            <p>
              <strong>Os dados ficam no seu aparelho.</strong> Esta é a proteção central do DietAI e
              a razão pela qual ele não precisa prometer camadas de segurança que você não teria
              como verificar: não existe servidor nosso armazenando o que você escreve, portanto não
              existe banco de dados que possa vazar, ser invadido ou ser requisitado por um
              terceiro.
            </p>
            <ul className="lista-legal">
              <li>
                <strong>Sem transmissão.</strong> O aplicativo não realiza chamadas de rede para
                enviar os seus dados. Não há conta hospedada em servidor: o cadastro e o acesso
                acontecem no aparelho.
              </li>
              <li>
                <strong>Sem processamento externo.</strong> O plano alimentar, a tabela de alimentos
                e as respostas do assistente vêm de cálculos e de uma base que estão dentro do
                próprio app. Nenhum serviço de inteligência artificial é consultado pela internet.
              </li>
              <li>
                <strong>Sem bibliotecas de terceiros coletando dados.</strong> O app não embarca SDK
                de análise, de publicidade, de atribuição ou de monitoramento de falhas.
              </li>
              <li>
                <strong>Permissão pedida na hora e só quando necessária.</strong> O acesso à galeria
                é solicitado apenas quando você escolhe trocar a foto de perfil, e a imagem
                permanece no seu aparelho.
              </li>
              <li>
                <strong>Volatilidade como proteção.</strong> As informações ficam na memória do app
                enquanto ele está aberto e deixam de existir quando ele é encerrado. Não há arquivo,
                cache ou banco local guardando o seu histórico.
              </li>
            </ul>
            <p>
              Por consequência direta disso, <strong>não há backup e não há recuperação</strong>: se
              o app for encerrado, desinstalado ou tiver os dados limpos, as informações não voltam.
              Preferimos informar isso com clareza a sugerir uma segurança que o aplicativo não
              oferece hoje.
            </p>
            <p>
              A proteção do que está no aparelho depende também das medidas do próprio Android, como
              bloqueio de tela e a sua conta no dispositivo. Recomendamos mantê-las ativas.
            </p>

            <h2 className="h3">8. Compartilhamento com terceiros</h2>
            <p>
              Não vendemos, não alugamos e não cedemos dados pessoais. Na versão publicada, o
              aplicativo não envia dados a nenhum terceiro, o que significa que não há operador,
              parceiro de publicidade ou corretor de dados com acesso a eles.
            </p>
            <p>
              A única informação que pode sair do seu aparelho é aquela que você mesmo escreve em um
              e-mail para o nosso suporte. Esse e-mail trafega e é armazenado no Gmail, do Google,
              provedor da nossa caixa de mensagens. Se recebermos ordem judicial ou obrigação legal
              de apresentar alguma informação, cumprimos e avisamos você, salvo quando a própria lei
              proibir o aviso.
            </p>

            <h2 className="h3">9. O que o site registra</h2>
            <p>
              Este site não instala ferramenta de análise de audiência, não usa cookie de
              publicidade e não carrega fontes ou scripts de domínios externos: tudo é servido pelo
              próprio site. O que existe é o registro técnico de acesso mantido pela Vercel, empresa
              que hospeda a página, com dados como endereço IP, data, hora e página visitada,
              necessários para operar e proteger o serviço.
            </p>

            <h2 className="h3">10. Por quanto tempo guardamos</h2>
            <p>
              Enquanto os dados estiverem apenas no seu aparelho, o prazo é definido por você:
              encerrar o app, desinstalá-lo ou limpar os dados do aplicativo nas configurações do
              Android faz as informações desaparecerem na hora. Os e-mails trocados com o suporte
              ficam guardados por até 6 meses, apenas para comprovar o atendimento, e são apagados
              antes disso se você pedir.
            </p>

            <h2 className="h3">11. Seus direitos como titular</h2>
            <p>
              A LGPD assegura a você o direito de confirmar a existência do tratamento, acessar seus
              dados, corrigi-los, solicitar anonimização, bloqueio ou eliminação, pedir a
              portabilidade, ser informado sobre compartilhamentos e revogar o consentimento a
              qualquer momento.
            </p>
            <p>
              Para exercer qualquer um deles, escreva para{' '}
              <a href={`mailto:${EMAIL_PRIVACIDADE}`}>{EMAIL_PRIVACIDADE}</a>. Respondemos em até{' '}
              {PRAZO_RESPOSTA_DIAS} dias. O passo a passo para excluir a conta e os dados está em{' '}
              <Link to="/excluir-conta">/excluir-conta</Link>.
            </p>
            <p>
              Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados
              (ANPD).
            </p>

            <h2 className="h3">12. Crianças e adolescentes</h2>
            <p>
              O DietAI não é destinado a menores de 12 anos. Adolescentes devem usar o aplicativo
              com acompanhamento dos pais ou responsáveis, que respondem pelo consentimento previsto
              no art. 14 da LGPD. Orientação alimentar para menores de 18 anos deve partir de um
              profissional de saúde.
            </p>

            <h2 className="h3">13. Alterações nesta política</h2>
            <p>
              Esta página é atualizada sempre que o funcionamento do aplicativo mudar, e a data de
              vigência no topo é alterada junto. Se o DietAI passar a enviar dados para um servidor,
              a usar login do Google ou a consultar um serviço de inteligência artificial pela
              internet, a política será atualizada <strong>antes</strong> de a nova versão chegar à
              Google Play.
            </p>

            <h2 className="h3">14. Aviso de saúde</h2>
            <p>
              O DietAI não substitui o acompanhamento de nutricionista ou médico. O plano gerado é
              uma sugestão automática feita a partir dos dados que você informou e não constitui
              diagnóstico nem prescrição.
            </p>

            <p className="nota" style={{ marginTop: '26px' }}>
              Veja também os <Link to="/termos">Termos de Uso</Link> e como{' '}
              <Link to="/excluir-conta">excluir sua conta</Link>.
            </p>
          </div>
        </div>
      </main>

      <Rodape />
    </div>
  );
}
