import { Link } from 'react-router-dom';
import '../styles/landing.css';
import Topo from '../landing/Topo';
import Rodape from '../landing/Rodape';
import { EMAIL_PRIVACIDADE } from '../landing/constantes';

/**
 * Termos de Uso. Texto transposto da tela TermsOfServiceScreen.tsx do app
 * (ElielM10100/DietAI, branch DIETAI-VERSION2.0), com dois ajustes de fato:
 * o nome passa a ser DietAI, como na loja, e o contato passa a ser o e-mail
 * de suporte que responde hoje.
 */
export default function Terms() {
  return (
    <div className="dietai">
      <Topo />

      <main className="sec">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--mint-texto)' }}>
            Documento / Termos
          </p>

          <h1 className="h2" style={{ marginTop: '14px' }}>
            Termos de Uso
          </h1>

          <div className="texto-legal">
            <p className="nota">Última atualização: 29 de dezembro de 2026.</p>

            <h2 className="h3">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e usar o aplicativo DietAI, você concorda em cumprir e estar vinculado aos
              seguintes termos e condições de uso. Se você não concordar com alguma parte destes
              termos, não deve usar nosso aplicativo.
            </p>

            <h2 className="h3">2. Descrição do Serviço</h2>
            <p>
              O DietAI é um aplicativo móvel que oferece ferramentas para gerenciamento nutricional,
              acompanhamento de hábitos alimentares, monitoramento de hidratação e sugestões geradas
              automaticamente. O aplicativo fornece informações e sugestões, mas não substitui o
              aconselhamento médico profissional.
            </p>

            <h2 className="h3">3. Uso do Aplicativo</h2>
            <p>
              Você concorda em usar o DietAI apenas para fins legais e de acordo com estes Termos.
              Você não deve:
            </p>
            <ul className="lista-legal">
              <li>Usar o aplicativo de forma que viole qualquer lei ou regulamento</li>
              <li>Tentar acessar áreas restritas do aplicativo</li>
              <li>Interferir ou interromper o funcionamento do aplicativo</li>
              <li>Reproduzir, duplicar ou copiar qualquer parte do aplicativo</li>
              <li>Usar o aplicativo para fins comerciais não autorizados</li>
            </ul>

            <h2 className="h3">4. Conta do Usuário</h2>
            <p>
              Para usar certas funcionalidades do DietAI, você pode precisar criar uma conta. Você é
              responsável por:
            </p>
            <ul className="lista-legal">
              <li>Manter a confidencialidade de suas credenciais de acesso</li>
              <li>Todas as atividades que ocorrem sob sua conta</li>
              <li>Notificar-nos imediatamente sobre qualquer uso não autorizado</li>
              <li>Fornecer informações precisas e atualizadas</li>
            </ul>

            <h2 className="h3">5. Informações de Saúde</h2>
            <p>
              O DietAI não é um serviço médico e não fornece diagnósticos, tratamentos ou
              prescrições. As informações fornecidas pelo aplicativo são apenas para fins
              informativos e educacionais. Sempre consulte um profissional de saúde qualificado
              antes de fazer mudanças significativas em sua dieta ou estilo de vida.
            </p>

            <h2 className="h3">6. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo do aplicativo DietAI, incluindo mas não limitado a textos, gráficos,
              logotipos, ícones, imagens e software, é propriedade do DietAI ou de seus fornecedores
              de conteúdo e está protegido por leis de direitos autorais e outras leis de
              propriedade intelectual.
            </p>

            <h2 className="h3">7. Limitação de Responsabilidade</h2>
            <p>
              O DietAI não será responsável por quaisquer danos diretos, indiretos, incidentais,
              especiais ou consequenciais resultantes do uso ou incapacidade de usar o aplicativo,
              incluindo, mas não limitado a, perda de dados ou informações.
            </p>

            <h2 className="h3">8. Modificações dos Termos</h2>
            <p>
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As
              alterações entrarão em vigor imediatamente após a publicação. É sua responsabilidade
              revisar periodicamente estes termos.
            </p>

            <h2 className="h3">9. Rescisão</h2>
            <p>
              Podemos encerrar ou suspender sua conta e acesso ao aplicativo imediatamente, sem
              aviso prévio, por qualquer motivo, incluindo se você violar estes Termos de Uso.
            </p>

            <h2 className="h3">10. Lei Aplicável</h2>
            <p>
              Estes Termos de Uso serão regidos e interpretados de acordo com as leis do Brasil, sem
              dar efeito a quaisquer princípios de conflitos de leis.
            </p>

            <h2 className="h3">11. Contato</h2>
            <p>
              Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco através do
              e-mail: <a href={`mailto:${EMAIL_PRIVACIDADE}`}>{EMAIL_PRIVACIDADE}</a>.
            </p>

            <div className="bloco-legal">
              <p>
                Ao usar o DietAI, você reconhece que leu, entendeu e concorda em estar vinculado a
                estes Termos de Uso.
              </p>
            </div>

            <p className="nota" style={{ marginTop: '26px' }}>
              Veja também a <Link to="/privacidade">Política de Privacidade</Link> e como{' '}
              <Link to="/excluir-conta">excluir sua conta</Link>.
            </p>
          </div>
        </div>
      </main>

      <Rodape />
    </div>
  );
}
