import { Link } from 'react-router-dom';
import { EMAIL_PRIVACIDADE, INSTAGRAM_URL } from './constantes';

export default function Rodape() {
  const ano = new Date().getFullYear();

  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="colunas">
          <div>
            <p className="marca" style={{ marginBottom: '12px' }}>
              <img className="icone" src="/logo-dietai.svg" width={34} height={34} alt="" aria-hidden="true" />
              diet<span className="ai">AI</span>
            </p>
            <p className="nota" style={{ maxWidth: '44ch' }}>
              App que monta o seu plano alimentar e acompanha refeições, água e peso. Em breve,
              painel para quem acompanha pacientes e alunos.
            </p>
          </div>

          <nav className="links" aria-label="Links do rodapé">
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/termos">Termos</Link>
            <Link to="/excluir-conta">Excluir conta</Link>
            <a href={`mailto:${EMAIL_PRIVACIDADE}`}>Contato</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </nav>
        </div>

        <p className="aviso">
          O plano gerado pelo DietAI é uma sugestão automática. Não é diagnóstico nem prescrição e
          não substitui nutricionista ou médico. Não use sem orientação profissional se você é menor
          de 18 anos, está gestante ou amamentando, tem alguma doença ou histórico de transtorno
          alimentar.
        </p>

        <p className="nota" style={{ marginTop: '18px' }}>
          © {ano} dietAI
        </p>
      </div>
    </footer>
  );
}
