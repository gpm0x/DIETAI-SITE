export const SITE_URL = 'https://dietai-pearl.vercel.app';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.dietia.app';

export const INSTAGRAM_URL = 'https://www.instagram.com/dietal_oficial/';

/** Identificador do app na Google Play (o mesmo da PLAY_STORE_URL). */
export const PLAY_STORE_ID = 'com.dietia.app';

/**
 * Nome do app como a ficha da Google Play o escreve (caixa alta), ao lado do
 * wordmark usado neste site. As duas grafias convivem hoje.
 */
export const NOME_APP_LOJA = 'DIETAI';

/** Canal de privacidade e exclusao de dados (paginas /privacidade e /excluir-conta). */
export const EMAIL_PRIVACIDADE = 'suportedietai2026@gmail.com';

/** Mailto da lista de espera do DietAI Pro (painel profissional, ainda nao lancado). */
export const MAILTO_PRO = `mailto:${'suportedietai2026@gmail.com'}?subject=DietAI%20Pro`;

/** Nota da ficha da Google Play, com a data da consulta. */
export const NOTA_LOJA = 'Nota 5,0 na Google Play, com 3 avaliações. Consulta em 28/12/2026.';

/** Prazo de resposta a pedidos de titular, em dias. */
export const PRAZO_RESPOSTA_DIAS = 15;

/** Responsaveis pelo tratamento dos dados. */
export const RESPONSAVEIS = 'Eliel Nicolas e Gabriel Mota';

/** Dimensoes reais dos prints, usadas em width/height para evitar CLS. */
export const PRINT_LOJA = { largura: 720, altura: 1527 };
/**
 * Proporcao do MP4 em public/dietAI.mp4 (video 2.0, 864x1920, 2 min 15 s).
 * O poster em public/app/video-poster.webp e um frame deste mesmo arquivo
 * (t = 2:13), entao poster e video usam a mesma medida e o play nao desloca
 * o layout.
 */
export const VIDEO_DEMO = { largura: 864, altura: 1920 };

export type TelaDoApp = {
  arquivo: string;
  titulo: string;
  texto: string;
  alt: string;
};

/** Telas do novo design do app (prints de 20/11/2026, em public/app). */
export const TELAS_DO_APP: TelaDoApp[] = [
  {
    arquivo: 'login',
    titulo: 'Entrada',
    texto: 'Acesso com e-mail ou com a conta Google.',
    alt: 'Tela de boas-vindas do dietAI com login por e-mail e senha e o botão continuar com Google',
  },
  {
    arquivo: 'cadastro',
    titulo: 'Criar conta',
    texto: 'Cadastro em três passos, com o que o app entrega logo no topo.',
    alt: 'Tela de criar conta do dietAI, passo 1 de 3, com plano personalizado, acompanhamento, IA e hidratação',
  },
  {
    arquivo: 'dados-pessoais',
    titulo: 'Dados do perfil',
    texto: 'Nome, idade, peso e altura para calcular o plano.',
    alt: 'Etapa vamos começar do dietAI pedindo nome completo, idade, peso e altura',
  },
  {
    arquivo: 'nivel-atividade',
    titulo: 'Gênero e atividade',
    texto: 'Do sedentário ao atleta, para acertar o gasto do dia.',
    alt: 'Etapa quase lá do dietAI com escolha de gênero e nível de atividade, de sedentário a atleta',
  },
  {
    arquivo: 'inicio',
    titulo: 'Plano de hoje',
    texto: 'Próxima refeição, calorias do dia e a semana em sequência.',
    alt: 'Tela inicial do dietAI com o plano de hoje, próxima refeição, calorias, progresso da semana e jornada',
  },
  {
    arquivo: 'refeicoes',
    titulo: 'Refeições e macros',
    texto: 'Calorias do dia e quanto falta de proteína, carboidrato e gordura.',
    alt: 'Tela de refeições do dietAI com calorias de hoje, macronutrientes e os botões buscar alimento e manual',
  },
  {
    arquivo: 'chat-ia',
    titulo: 'Ajuste por conversa',
    texto: 'Mudou a rotina ou o orçamento? A IA reescreve o plano.',
    alt: 'Assistente nutricional do dietAI com resumo do dia e sugestões rápidas de perguntas para a IA',
  },
  {
    arquivo: 'progresso',
    titulo: 'Progresso e IMC',
    texto: 'Peso atual, meta, quanto falta e a faixa saudável.',
    alt: 'Tela de progresso do dietAI com peso de hoje, meta de peso, porcentagem da meta e IMC',
  },
  {
    arquivo: 'configuracoes',
    titulo: 'Perfil e lembretes',
    texto: 'Conta, sequência de dias e lembretes de refeição e água.',
    alt: 'Tela de configurações do dietAI com perfil, sequência, hidratação e lembretes de refeição e água',
  },
];

export type Pergunta = {
  id: string;
  pergunta: string;
  resposta: string[];
};

export const PERGUNTAS: Pergunta[] = [
  {
    id: 'substitui',
    pergunta: 'O DietAI substitui o nutricionista?',
    resposta: [
      'Não. O app monta uma sugestão de plano a partir dos dados informados. A avaliação clínica, a prescrição dietética e a responsabilidade técnica continuam com o nutricionista.',
      'No Brasil, a prescrição dietética é, em regra, atividade privativa do nutricionista.',
    ],
  },
  {
    id: 'editar',
    pergunta: 'Posso editar as dietas geradas?',
    resposta: [
      'Sim. Você troca ou remove alimentos direto no plano.',
      'Também dá para pedir o ajuste conversando com a IA e revisar o plano novo antes de confirmar.',
    ],
  },
  {
    id: 'preco',
    pergunta: 'Quanto custa?',
    resposta: [
      'Baixar e usar o DietAI Individual no Android é grátis hoje: você registra refeições, água e progresso e conversa com a IA sem pagar nada.',
      'Os planos mensal e anual ainda não estão disponíveis para assinatura dentro do app.',
    ],
  },
  {
    id: 'lgpd',
    pergunta: 'Como meus dados são tratados?',
    resposta: [
      'Usamos os dados que você informa para calcular e acompanhar o seu plano. Não vendemos dados pessoais. Para acessar, corrigir ou excluir, escreva para suportedietai2026@gmail.com. Detalhes em /privacidade.',
    ],
  },
  {
    id: 'responsabilidade',
    pergunta: 'Quem responde pelo plano?',
    resposta: [
      'No Individual: o plano é uma sugestão automática a partir do que você informa. Ele não é prescrição. Para orientação clínica, procure um nutricionista.',
      'No Pro (em breve), o nutricionista que aprovar o plano responde por ele.',
    ],
  },
  {
    id: 'patologias',
    pergunta: 'Funciona para quem tem alguma doença?',
    resposta: [
      'O questionário não pergunta doença, alergia nem medicamento. Se for o seu caso, fale com um nutricionista antes de seguir qualquer plano.',
    ],
  },
  {
    id: 'ios',
    pergunta: 'Tem iOS?',
    resposta: ['Ainda não. Hoje o DietAI está disponível só para Android.'],
  },
];

/**
 * Feedback enviado por usuários do app (mesmos textos publicados no site
 * anterior). Sem nome nem nota: a página não inventa autor nem estrelas.
 */
export const FEEDBACKS: string[] = [
  'Minha experiência com o app foi muito boa. Ele é bem claro na proposta de ajudar pessoas em dieta, oferecendo suporte para quem quer perder peso, ganhar peso ou manter o peso ideal. Gostei bastante das funções de definir metas, registrar o que consumimos no dia a dia e pesquisar alimentos.',
  'Muito interativo. Gostei das perguntas que o app fez antes de começar e principalmente dessa inteligência artificial. Ela gerou um plano de dieta com tudo que eu tenho em casa e que cabe no meu orçamento.',
  'Muito top, parabéns aos desenvolvedores.',
  'Gostei da ideia do app, bem clean e simples de entender.',
  'Achei muito daora, nunca vi uma IA que te dá uma dieta personalizada. O layout do app é muito bonito.',
  'Seu aplicativo é show para pessoas que não têm condições de pagar ou não querem pagar um personal.',
];

export type Fundador = {
  nome: string;
  papel: string;
  foto: string;
  /** largura x altura reais do arquivo, para evitar salto de layout */
  dimensoes: [number, number];
  /** foto recortada (fundo transparente): recebe o fundo de estúdio por CSS */
  recorte?: boolean;
  bio: string;
  tags: string[];
};

export const FUNDADORES: Fundador[] = [
  {
    nome: 'Eliel Nicolas',
    papel: 'CEO e cofundador',
    foto: '/app/fundador-eliel.webp',
    dimensoes: [340, 473],
    recorte: true,
    bio: 'Cuida da direção do produto e de quem usa o app. É quem lê o feedback que chega e transforma em prioridade para a próxima versão.',
    tags: ['Produto', 'Parcerias', 'Comunidade'],
  },
  {
    nome: 'Gabriel Mota',
    papel: 'CTO e cofundador',
    foto: '/app/fundador-gabriel.webp',
    dimensoes: [800, 1034],
    bio: 'Responde pela tecnologia por trás do app, da IA que monta o plano ao design das telas, e por levar cada melhoria do código até a Play Store.',
    tags: ['Tecnologia', 'IA', 'Design do app'],
  },
];
