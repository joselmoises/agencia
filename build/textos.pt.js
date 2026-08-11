/* =========================================================================
   Agência360 — textos de interface e de página, em português.

   Aqui vive tudo o que não é catálogo: rótulos de navegação, botões,
   cabeçalhos de secção e a cópia das páginas institucionais. O catálogo
   propriamente dito — serviços, sectores, FAQ, preços, equipa — está em
   `data.js`.

   `textos.en.js` tem exactamente as mesmas chaves. Se acrescentar uma
   aqui, acrescente-a lá também, senão o build parte.
   ========================================================================= */

module.exports = {
  /* --- Identidade da língua --------------------------------------------- */
  codigo: "pt",
  lang: "pt-MZ",
  hreflang: "pt-MZ",
  ogLocale: "pt_MZ",
  rotulo: "Português",
  rotuloCurto: "PT",
  /* `x-default` aponta para esta língua — é a original do site. */
  omissao: true,

  /* --- Segmentos de caminho ---------------------------------------------
     O português vive na raiz; o inglês em /en/. As páginas de serviço e de
     sector herdam os slugs de `data.js`.                                   */
  caminhos: {
    base: "",
    sobre: "sobre-nos",
    servicos: "servicos",
    portfolio: "portfolio",
    contacto: "contacto",
  },

  /* --- Chrome ------------------------------------------------------------ */
  saltar: "Saltar para o conteúdo",
  horario: "Segunda a Sexta, 8h–17h",
  idioma: "Idioma",
  verEmIngles: "Ver esta página em inglês",
  verEmPortugues: "Ver esta página em português",

  nav: {
    home: "Home",
    sobre: "Sobre Nós",
    servicos: "Serviços",
    portfolio: "Portfólio",
    contacto: "Contacto",
    todosServicos: "Todos os serviços",
    menuPrincipal: "Menu principal",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
  },

  aria: {
    inicial: (n) => `${n} — página inicial`,
    instagram: (n) => `Instagram da ${n}`,
    whatsapp: (n) => `WhatsApp da ${n}`,
    falarWhatsapp: "Falar connosco pelo WhatsApp",
    voltarTopo: "Voltar ao topo",
  },

  botoes: {
    cotacao: "Pedir Cotação",
    solicitarCotacao: "Solicitar Cotação",
    verServicos: "Ver Serviços",
    contacto: "Entrar em Contacto",
    whatsapp: "WhatsApp",
    falarWhatsapp: "Falar no WhatsApp",
    contactarAgora: "Contactar Agora",
    saberMais: "Saber mais",
    lerArtigo: "Ler artigo",
    verMais: "Ver Mais",
  },

  waMensagem:
    "Olá, vim através do vosso website e gostaria de pedir mais informações ou um orçamento.",

  /* --- Rodapé ------------------------------------------------------------ */
  rodape: {
    contactos: "Contactos",
    informacoes: "Informações",
    servicos: "Serviços",
    websites: "Criação de Websites",
    blog: "Blog",
    direitos: "Todos os direitos reservados.",
  },

  /* --- Blocos reutilizáveis ---------------------------------------------- */
  paystrip: "Pagamentos aceites",

  processo: {
    eyebrow: "O Nosso Processo",
    titulo: "Como Trabalhamos",
    intro:
      "Um website bem desenvolvido não é apenas uma presença online — é uma ferramenta de vendas activa. Trabalhamos com estratégia, design e tecnologia para garantir que o seu site transmite credibilidade e converte visitantes em clientes.",
  },

  sectores: {
    eyebrow: "Websites Personalizados",
    titulo: "Explore os Nossos Modelos por Sector",
    intro:
      "Escolha um segmento e descubra exemplos de websites desenvolvidos para diferentes áreas de negócio.",
  },

  beneficios: {
    eyebrow: "Vantagens",
    tituloPadrao: "O que está incluído",
    porqueConnosco: "Porquê connosco",
  },

  precos: {
    eyebrow: "Planos",
    nota: (lista, ultimo) => `Pagamento por ${lista} ou ${ultimo}.`,
  },

  faq: {
    eyebrow: "FAQ",
    tituloPadrao: "Perguntas Frequentes",
  },

  cta: {
    eyebrow: "Solicitar Orçamento",
    tituloPadrao: "Vamos Trabalhar!",
    textoPadrao:
      "Conte-nos o que precisa. Respondemos no mesmo dia útil, com uma proposta clara e sem compromisso.",
  },

  parceiros: {
    titulo: "Nossos Parceiros e Plataformas",
    intro:
      "Trabalhamos sobre as plataformas que as suas campanhas e o seu website já usam.",
  },

  artigos: {
    eyebrow: "Blog",
    titulo: "Artigos &amp; Dicas",
    intro:
      "Escrevemos sobre o que nos perguntam mais vezes — preços, prazos e o que muda de facto nos resultados.",
    relacionado: "Leitura relacionada",
  },

  sidebar: {
    titulo: "Todos os serviços",
    ctaTitulo: "Precisa de um orçamento?",
    ctaTexto: "Diga-nos o que precisa e respondemos no mesmo dia útil.",
  },

  visaoGeral: "Visão geral",

  /* --- Página inicial ---------------------------------------------------- */
  home: {
    metaTitulo:
      "Agência360 — Criação de Websites e Marketing Digital em Moçambique",
    metaDesc:
      "Criação de websites em Moçambique, desenvolvimento web e lojas online. A Agência360 oferece marketing digital, gestão de redes sociais, branding e criação de logotipos para empresas.",
    badge: "Agência digital em Maputo",
    /* O meio vai dentro de <em>. */
    h1: ["Agência Digital Mais ", "Premiada", " de Moçambique"],
    sub: "Como uma das principais agências de marketing digital de Moçambique, catapultamos a presença da sua empresa para a estratosfera.",
    cartaoTitulo: "O que fazemos",
    cartaoEstado: "Disponível",
    sobreAlt: "Equipa da Agência360 a trabalhar num projecto digital",
    sobreBadgeValor: "360°",
    sobreBadgeTexto: "Serviço completo",
    sobreEyebrow: "Sobre Nós",
    sobreTitulo: "Impulsionamos o Seu Crescimento Digital",
    sobreParagrafos: [
      "Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados. Combinamos criatividade, tecnologia e marketing para desenvolver websites, marcas e campanhas que aumentam a visibilidade, atraem clientes e impulsionam o crescimento dos negócios.",
      "Trabalhamos lado a lado com empresas de todas as dimensões, oferecendo soluções personalizadas em desenvolvimento web, marketing digital, SEO, branding e gestão de redes sociais.",
    ],
    sobreChecklist: [
      "Websites entregues em 5 a 15 dias úteis",
      "Domínio, alojamento e e-mail configurados por nós",
      "Pagamento por M-Pesa, e-Mola, mKesh ou transferência",
    ],
    servicosEyebrow: "Serviços",
    servicosTitulo: "Nossos Serviços",
    servicosIntro:
      "Precisamos ver o Marketing Digital como uma ferramenta essencial para o crescimento de empresas de todos os tamanhos, permitindo que qualquer negócio alcance um público global com apenas um clique.",
    faqTitulo: "Perguntas Frequentes (FAQ)",
  },

  /* --- Sobre Nós --------------------------------------------------------- */
  sobre: {
    metaTitulo: "Sobre Nós | Agência360",
    metaDesc:
      "Conheça a Agência360: uma equipa de profissionais dedicados a criar soluções digitais eficazes para empresas em Moçambique.",
    h1: "Impulsionamos o Seu Crescimento Digital",
    eyebrow: "Sobre Nós",
    intro:
      "Ajudamos empresas a crescer através de estratégias digitais orientadas para resultados.",
    imagemAlt: "Equipa da Agência360",
    ideiasEyebrow: "Ideias",
    ideiasTitulo: "Damos vida às suas ideias",
    ideiasParagrafos: [
      "Transformamos ideias em soluções digitais reais, combinando criatividade, estratégia e tecnologia. Desenvolvemos projectos com foco em resultados, inovação e qualidade, garantindo uma execução cuidada em cada etapa.",
      "O nosso objectivo é ajudar a sua empresa a crescer, melhorar a sua presença digital e alcançar melhores resultados através de soluções eficientes e bem estruturadas.",
    ],
    valoresTitulo: "Os Nossos Valores",
    valoresIntro:
      "A nossa abordagem assenta em princípios sólidos de qualidade, transparência e compromisso com os resultados. Acreditamos em relações de confiança com os nossos clientes, baseadas na comunicação clara, na responsabilidade e na entrega consistente de soluções eficazes.",
    valores: [
      [
        "Qualidade",
        "Cada projecto é desenvolvido com rigor e atenção ao detalhe, do primeiro esboço até ao lançamento.",
      ],
      [
        "Transparência",
        "Prazos, preços e âmbito ficam escritos antes de começar. Sem surpresas a meio do trabalho.",
      ],
      [
        "Compromisso",
        "Acompanhamos o projecto depois de entregue. Um website que ninguém mantém deixa de dar resultado.",
      ],
      [
        "Inovação",
        "Melhoria contínua: revemos o que fazemos à medida que as ferramentas e o mercado mudam.",
      ],
    ],
    equipaEyebrow: "Equipa",
    equipaTitulo: "Conheça a Nossa Equipa",
    equipaIntro:
      "A nossa equipa é composta por profissionais dedicados, criativos e focados em resultados. Trabalhamos de forma colaborativa para desenvolver soluções digitais eficazes, garantindo qualidade, inovação e atenção ao detalhe em cada projecto.",
    servicosEyebrow: "Serviços",
    servicosTitulo: "O que fazemos",
    servicosIntro:
      "Soluções digitais completas para empresas de todas as dimensões.",
  },

  /* --- Serviços (hub) ---------------------------------------------------- */
  servicosHub: {
    metaTitulo: "Serviços | Agência360",
    metaDesc:
      "Soluções digitais completas para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online. Websites, lojas online, branding, redes sociais e mais.",
    h1: "Soluções Digitais Completas",
    eyebrow: "Nossos Serviços",
    intro:
      "Soluções digitais completas para ajudar empresas a crescer, fortalecer marcas e alcançar mais clientes online.",
    blocoEyebrow: "Serviços",
    blocoTitulo: "O que fazemos",
    blocoIntro:
      "Precisamos ver o Marketing Digital como uma ferramenta essencial para o crescimento de empresas de todos os tamanhos, permitindo que qualquer negócio alcance um público global com apenas um clique.",
  },

  /* --- Portfólio --------------------------------------------------------- */
  portfolio: {
    metaTitulo: "Portfólio | Agência360",
    metaDesc:
      "Cada projecto representa a combinação de estratégia, criatividade e tecnologia para responder às necessidades únicas dos nossos clientes.",
    h1: "Soluções Desenvolvidas por Nós",
    eyebrow: "Nossos Trabalhos",
    intro:
      "Cada projecto representa a combinação de estratégia, criatividade e tecnologia para responder às necessidades únicas dos nossos clientes.",
    /* Aviso para quem publica o site — sai daqui quando os projectos reais
       entrarem. Ver a checklist do README. Leva HTML de propósito. */
    aviso:
      "<strong>Marcadores por substituir.</strong> A página de portfólio do site original está vazia — não há trabalhos publicados. Estes seis cartões existem só para a grelha ter forma. Substitua-os pelos projectos reais em <code>build/data.js</code> (array <code>portfolio</code>) e volte a gerar o site.",
    imagemPorColocar: "Imagem por colocar",
    ctaTexto: "O seu projecto pode ser o próximo desta lista.",
  },

  /* --- Contacto ---------------------------------------------------------- */
  contacto: {
    metaTitulo: "Contacto | Agência360",
    metaDesc:
      "Tem um projecto em mente? Fale connosco e descubra como podemos ajudar a sua empresa com soluções digitais personalizadas.",
    h1: "Entre em Contacto Connosco",
    eyebrow: "Contacto",
    intro:
      "Tem um projecto em mente? Fale connosco e descubra como podemos ajudar a sua empresa com soluções digitais personalizadas.",
    conversaEyebrow: "Vamos conversar",
    conversaTitulo: "Diga-nos o que precisa",
    conversaTexto:
      "Estamos prontos para ouvir as suas ideias e transformar o seu projecto em resultados reais. Trabalhamos com foco em soluções digitais eficientes, comunicação clara e acompanhamento próximo em todas as fases do processo.",
    cartao: {
      email: "E-mail",
      telefone: "Telefone",
      escritorio: "Escritório",
      horario: "Horário",
    },
    form: {
      nome: "Nome *",
      nomePh: "O seu nome",
      empresa: "Empresa",
      empresaPh: "Nome da empresa",
      email: "E-mail *",
      emailPh: "nome@empresa.co.mz",
      telefone: "Telefone",
      telefonePh: "+258 ...",
      servico: "Serviço",
      seleccionar: "Seleccionar…",
      outro: "Outro",
      mensagem: "Mensagem *",
      mensagemPh:
        "Conte-nos o essencial: objectivo, prazo e orçamento previsto.",
      enviar: "Enviar Mensagem",
      nota: "O formulário abre o WhatsApp com o pedido já escrito — sem servidor pelo meio, nenhum contacto se perde.",
    },
  },

  /* --- Páginas legais ---------------------------------------------------- */
  legalMetaTitulo: (titulo, nome) => `${titulo} | ${nome}`,
};
