/* =========================================================================
   Agência360 — todo o conteúdo do site vive neste ficheiro.
   O `build.js` pega nisto e escreve o HTML. Para mudar um texto, um preço
   ou um contacto, mexe-se aqui e volta a correr `node build/build.js`.

   Os textos são os do site original em WordPress. Onde o original tinha
   erros — parágrafos copiados da página errada, lorem ipsum, perguntas
   trocadas — está assinalado com o comentário CORRIGIDO e a razão.
   ========================================================================= */

const site = {
  nome: "Agência360",
  dominio: "agencia360.co.mz",
  url: "https://agencia360.co.mz",
  descricao:
    "Somos especializados na criação de websites, desenvolvimento web, lojas online, marketing digital, gestão de redes sociais, branding e criação de logotipos para empresas em Moçambique.",
  email: "info@agencia360.co.mz",
  telefone: "+258 86 661 0649",
  telefoneAlt: "+258 83 328 2000",
  telefoneHref: "+258866610649",
  whatsapp: "258866610649",
  morada: "Av. Kim Ill Sung, No: 520",
  cidade: "Maputo",
  pais: "Moçambique",
  instagram: "https://www.instagram.com/agencia360.mz/",
  grupo: "Parte do Grupo INterdata",
};

/* --- Serviços -----------------------------------------------------------
   `icone` refere um dos SVG definidos em build.js. `cor` é a classe do
   círculo do ícone, para manter as cores por serviço do original.        */
const servicos = [
  {
    slug: "criacao-de-websites-mocambique",
    nav: "Criação de Websites",
    titulo: "Criação de Websites",
    h1: "Criação de Websites em Moçambique",
    metaTitulo: "Criação de Websites em Moçambique | Websites Profissionais",
    metaDesc:
      "Criação de websites em Moçambique para empresas, profissionais e negócios. Websites profissionais, rápidos, responsivos e otimizados para Google. Peça um orçamento.",
    curto:
      "Websites modernos, responsivos e otimizados para fortalecer a presença digital da sua empresa.",
    icone: "code",
    cor: "i-red",
    destaque: true,
    subtitulo: "Especialistas em Criação de Websites em Moçambique",
    intro: [
      "Criação de websites, desenvolvimento de sites, web design, páginas web, lojas online, portais corporativos e presença digital são alguns dos termos mais procurados por empresas que pretendem destacar-se na Internet. Independentemente da designação, o objectivo é o mesmo: criar uma presença online profissional capaz de atrair clientes e gerar oportunidades de negócio.",
      "A Agência360 disponibiliza uma equipa especializada em web design, desenvolvimento web e marketing digital para criar websites modernos, rápidos e optimizados para os motores de pesquisa. Desenvolvemos soluções à medida de cada cliente, combinando criatividade, tecnologia e estratégia para garantir resultados reais.",
    ],
    porqueTitulo: "Porque investir num website profissional?",
    porque: [
      "Um website bem desenvolvido não é apenas uma presença online — é uma ferramenta de vendas activa. Trabalhamos com estratégia, design e tecnologia para garantir que o seu site transmite credibilidade e converte visitantes em clientes.",
      "Ter um site deixou de ser opcional; tornou-se essencial para fazer negócios em Moçambique. Mesmo que dependa do boca a boca ou das redes sociais, os seus clientes vão procurar a empresa online. Se não a encontrarem, encontram os seus concorrentes.",
    ],
    listaTitulo: "Setores que Atendemos em Moçambique",
    listaIntro:
      "Desenvolvemos e criamos websites para diversos sectores, ajudando empresas a fortalecer a sua presença digital e a atrair mais clientes.",
    lista: [
      "Serviços Jurídicos e Advocacia",
      "Clínicas Médicas e Saúde",
      "Farmácias e Laboratórios",
      "Imobiliárias e Construção Civil",
      "Empresas de Turismo e Hotelaria",
      "Restaurantes e Catering",
      "Escolas, Institutos e Formação Profissional",
      "E-commerce e Negócios Digitais",
      "Lojas e Comércio Local",
      "Empresas de Transportes e Logística",
      "ONGs e Projetos Sociais",
    ],
    mostrarProcesso: true,
    mostrarLanders: true,
    faq: [
      [
        "Quanto custa criar um website?",
        "O custo de um website em Moçambique varia conforme o tipo de projeto (institucional, loja online ou landing page). Em média, o valor depende das funcionalidades e nível de personalização.",
      ],
      [
        "Quanto tempo demora para desenvolver um website profissional?",
        "Normalmente entre 5 a 15 dias úteis. Projetos mais complexos, como lojas online ou sistemas personalizados, podem demorar mais.",
      ],
      [
        "Fazem criação de websites em outras províncias de Moçambique?",
        "Sim, trabalhamos com empresas em todo o país, incluindo Beira, Nampula e Pemba.",
      ],
      [
        "O website aparece no Google automaticamente?",
        "O site é configurado com SEO básico para indexação no Google. No entanto, o posicionamento avançado depende de otimização contínua e conteúdo estratégico.",
      ],
      [
        "Criam websites para empresas pequenas em Moçambique?",
        "Sim, desenvolvemos websites para pequenas e médias empresas, adaptados ao orçamento e objetivo de cada negócio.",
      ],
      [
        "Qual é a diferença entre website simples e loja online?",
        "Um website simples apresenta a empresa e os serviços. Uma loja online permite vender produtos, receber pagamentos e gerir encomendas automaticamente.",
      ],
      [
        "Preciso ter domínio e hospedagem antes de criar o site?",
        "Não necessariamente. Podemos ajudar na configuração completa de domínio, hospedagem e e-mail profissional.",
      ],
      [
        "Posso pedir alterações depois do website estar pronto?",
        "Sim, oferecemos suporte e manutenção, ou acesso para que o cliente possa actualizar conteúdos facilmente.",
      ],
    ],
  },

  {
    slug: "criacao-de-logotipos",
    nav: "Criação de Logotipos",
    titulo: "Criação de Logotipos",
    h1: "Criação de Logotipos",
    metaTitulo: "Criação de Logotipos para Empresas | Agência360",
    metaDesc:
      "Criação de logotipos profissionais e identidade visual para empresas em Moçambique. Logótipos exclusivos, entregues em ficheiros vectoriais. Peça um orçamento.",
    curto:
      "Logotipos únicos e profissionais que representam a identidade e os valores da sua marca.",
    icone: "palette",
    cor: "i-slate",
    destaque: true,
    subtitulo: "Logótipos que a sua marca merece",
    intro: [
      "Criação de logotipos, identidade visual, design de marcas, branding e imagem corporativa são fundamentais para empresas que desejam destacar-se no mercado. Um logotipo profissional é muitas vezes o primeiro contacto entre a sua marca e os seus clientes, transmitindo credibilidade, confiança e profissionalismo.",
      "A Agência360 desenvolve logotipos personalizados para empresas em Moçambique, criando identidades visuais únicas, memoráveis e alinhadas com os objectivos do seu negócio. Combinamos criatividade, estratégia e design para garantir que a sua marca se destaca da concorrência e comunica os valores certos ao seu público.",
    ],
    porqueTitulo: "Porque investir num logotipo profissional?",
    // CORRIGIDO: no original, esta secção trazia texto sobre gestão de redes
    // sociais — copiado da página de redes sociais. Reescrito para o tema.
    porque: [
      "O logótipo é o elemento da marca que aparece em mais sítios: na fachada, na factura, no cartão de visita, no perfil das redes sociais e no separador do browser. Quando é fraco ou improvisado, esse desgaste nota-se em todos eles ao mesmo tempo.",
      "Um logótipo bem desenhado funciona a qualquer escala, do carimbo ao outdoor, e continua legível a preto e branco. É esse rigor que separa uma marca profissional de um desenho feito à pressa.",
    ],
    beneficiosTitulo: "O que está incluído",
    beneficiosIntro:
      "O nosso serviço é completo e adaptado às necessidades de cada empresa.",
    beneficios: [
      [
        "Criação de Logótipo",
        "Desenvolvimento de logotipos únicos e profissionais que representam a essência da sua marca.",
      ],
      [
        "Identidade Visual",
        "Definição de cores, tipografia, estilos gráficos e elementos visuais que garantem consistência em toda a comunicação.",
      ],
      [
        "Materiais de Marketing",
        "Criação de materiais como cartões de visita, apresentações, banners e conteúdos para redes sociais.",
      ],
      [
        "Design para Redes Sociais",
        "Desenvolvimento de templates e peças visuais optimizadas para Facebook e Instagram.",
      ],
      [
        "Rebranding",
        "Modernização de marcas existentes para as tornar mais actuais, profissionais e competitivas.",
      ],
      [
        "Flyers e Panfletos",
        "Design de flyers e panfletos profissionais para divulgar produtos, serviços e promoções.",
      ],
    ],
    faq: [
      [
        "O que inclui o serviço de criação de logotipo?",
        "Inclui o desenvolvimento de uma identidade visual única para a sua marca, baseada no posicionamento, público-alvo e sector de actividade. O processo envolve pesquisa, conceito criativo, design do logótipo e entrega dos ficheiros finais em formatos adequados para uso digital e impressão.",
      ],
      [
        "Quanto tempo demora a criação de um logotipo?",
        "Varia conforme a complexidade do projeto, mas normalmente leva entre alguns dias e uma semana. Este período inclui pesquisa, criação de conceitos, revisões e ajustes até chegar à versão final aprovada.",
      ],
      [
        "Posso pedir alterações no logotipo?",
        "Sim. O processo inclui fases de revisão, onde o cliente pode solicitar ajustes no design, até que o resultado esteja alinhado com a identidade da marca.",
      ],
      [
        "Em que formatos recebo o logotipo final?",
        "Em formatos profissionais como PNG, JPG e PDF, além de versões vectoriais (AI, SVG ou EPS), permitindo utilização em redes sociais, websites, cartões de visita e materiais impressos sem perda de qualidade.",
      ],
      [
        "Criam apenas o logotipo ou também a identidade visual?",
        "Além do logótipo, também desenvolvemos identidade visual completa, incluindo paleta de cores, tipografia e elementos gráficos que mantêm consistência em todos os materiais da marca.",
      ],
      [
        "Quantas propostas de logotipo são apresentadas?",
        "Normalmente são apresentadas diferentes propostas iniciais baseadas no briefing do cliente. Após a escolha de uma direcção, são feitas melhorias até chegar à versão final.",
      ],
      [
        "O logotipo é exclusivo?",
        "Sim. Todos os logótipos são exclusivos e desenvolvidos especificamente para cada cliente, garantindo originalidade e evitando qualquer tipo de cópia ou reutilização.",
      ],
      [
        "Preciso ter uma ideia pronta para pedir um logotipo?",
        "Não. Basta fornecer informações sobre o seu negócio, público-alvo e preferências gerais. A equipa de design desenvolve o conceito criativo com base nesses dados.",
      ],
      [
        "Também fazem rebranding de logotipos antigos?",
        "Sim. O rebranding consiste em actualizar ou redesenhar logótipos existentes para os tornar mais modernos, profissionais e alinhados com o mercado actual.",
      ],
      [
        "Fazem logotipos para pequenas empresas?",
        "Sim. Um bom logótipo transmite confiança, facilita o reconhecimento da marca e ajuda a atrair clientes. Mesmo empresas em fase inicial beneficiam de um design simples, moderno e memorável.",
      ],
    ],
  },

  {
    slug: "criacao-de-lojas-online",
    nav: "Criação de Lojas Online",
    titulo: "Criação de Lojas Online",
    h1: "Criação de Lojas Online",
    metaTitulo: "Criação de Lojas Online | E-commerce Profissional em Moçambique",
    metaDesc:
      "Criação de lojas online e e-commerce em Moçambique. Plataformas seguras, rápidas e optimizadas, com gestão de produtos, encomendas e pagamentos.",
    curto:
      "Lojas online completas para vender produtos e expandir o seu negócio na internet.",
    icone: "store",
    cor: "i-purple",
    destaque: true,
    subtitulo: "E-commerce preparado para crescer",
    intro: [
      "Criação de lojas online, e-commerce, comércio electrónico, vendas pela Internet e lojas virtuais são soluções cada vez mais procuradas por empresas que desejam expandir os seus negócios. Uma loja online permite alcançar mais clientes, aumentar as vendas e disponibilizar os seus produtos 24 horas por dia, em qualquer lugar.",
      "A Agência360 desenvolve lojas online profissionais em Moçambique — seguras, rápidas e optimizadas para proporcionar a melhor experiência de compra. Criamos soluções personalizadas com gestão de produtos, categorias, encomendas e integração com métodos de pagamento.",
    ],
    porqueTitulo: "Porque investir numa loja online?",
    porque: [
      "Uma loja online é muito mais do que um catálogo digital. É uma ferramenta de vendas que permite automatizar processos, aumentar a visibilidade da sua marca e gerar receitas de forma contínua. Com uma plataforma moderna e optimizada, a sua empresa pode vender para clientes em Maputo, em todo o país e até internacionalmente.",
      "Desenvolvemos lojas online focadas em desempenho, segurança e conversão, ajudando empresas a transformar visitantes em clientes.",
    ],
    beneficiosTitulo: "Benefícios da Criação de Lojas Online",
    beneficios: [
      [
        "Vendas 24 horas por dia",
        "Uma loja online permite que o seu negócio funcione continuamente, possibilitando vendas a qualquer hora, mesmo fora do horário comercial.",
      ],
      [
        "Maior alcance de clientes",
        "A sua empresa pode alcançar clientes em diferentes cidades e regiões, aumentando significativamente o potencial de vendas.",
      ],
      [
        "Aumento das vendas e crescimento",
        "Uma loja bem estruturada facilita o processo de compra e melhora a experiência do cliente, o que contribui directamente para o aumento das vendas.",
      ],
      [
        "Gestão simples de produtos",
        "Permite adicionar produtos, actualizar preços e gerir encomendas de forma fácil e organizada, sem conhecimentos técnicos avançados.",
      ],
    ],
    faq: [
      [
        "O que é a criação de lojas online?",
        "Consiste no desenvolvimento de uma plataforma de e-commerce que permite vender produtos ou serviços pela internet. Inclui a estruturação do catálogo, sistema de pagamentos, gestão de encomendas e experiência de compra do utilizador.",
      ],
      [
        "Porque a minha empresa precisa de uma loja online?",
        "Permite vender 24 horas por dia, aumentar o alcance do negócio e reduzir a dependência de lojas físicas. Em mercados como Moçambique, ajuda empresas a expandirem para outras cidades de forma escalável.",
      ],
      [
        "Que funcionalidades pode ter?",
        "Carrinho de compras, pagamentos online, gestão de stock, categorias de produtos, filtros de pesquisa, contas de clientes e integração com métodos de pagamento locais e internacionais.",
      ],
      [
        "É possível integrar pagamentos online?",
        "Sim. É possível integrar cartões, transferências bancárias e soluções locais como e-Mola ou M-Pesa, dependendo da disponibilidade e requisitos técnicos.",
      ],
      [
        "A loja online funciona no telemóvel?",
        "Sim. Todas as lojas são responsivas, garantindo uma experiência de compra rápida e intuitiva em smartphones, tablets e computadores.",
      ],
      [
        "Quanto tempo demora para criar uma loja online?",
        "Depende da complexidade do projeto, número de produtos e funcionalidades necessárias. Em média, entre alguns dias e algumas semanas.",
      ],
      [
        "Posso gerir os produtos sozinho?",
        "Sim. As lojas são desenvolvidas com sistemas de gestão simples, permitindo adicionar, editar ou remover produtos e gerir encomendas sem conhecimentos técnicos.",
      ],
      [
        "Posso ligar a loja às redes sociais?",
        "Sim. É possível integrar com Facebook, Instagram e outras plataformas para promover produtos e direcionar tráfego para o site.",
      ],
      [
        "A loja online é segura?",
        "Sim. As lojas são desenvolvidas com protocolos de segurança, como SSL e boas práticas de protecção de dados, garantindo segurança nas transações e nos dados dos clientes.",
      ],
      [
        "A loja pode crescer com o meu negócio?",
        "Sim. A estrutura é escalável, permitindo adicionar novos produtos, categorias e funcionalidades à medida que o negócio cresce.",
      ],
    ],
  },

  {
    slug: "gestao-de-redes-sociais",
    nav: "Gestão de Redes Sociais",
    titulo: "Gestão de Redes Sociais",
    h1: "Gestão de Redes Sociais",
    metaTitulo:
      "Gestão de Redes Sociais em Moçambique | Facebook, Instagram e TikTok",
    metaDesc:
      "Serviços de gestão de redes sociais em Moçambique. Criamos conteúdos profissionais para Facebook, Instagram, TikTok e LinkedIn, ajudando empresas a atrair clientes.",
    curto:
      "Conteúdos estratégicos e criativos para aumentar o alcance e o envolvimento da sua marca.",
    icone: "share-alt",
    cor: "i-cyan",
    destaque: true,
    subtitulo: "Presença digital com estratégia, não com sorte",
    intro: [
      "Gestão de redes sociais, marketing digital, criação de conteúdos, Facebook, Instagram, TikTok e LinkedIn são algumas das ferramentas mais importantes para empresas que pretendem aumentar a sua visibilidade online e atrair novos clientes.",
      "A Agência360 disponibiliza uma equipa especializada em gestão de redes sociais em Moçambique, desenvolvendo estratégias personalizadas para aumentar o alcance, o envolvimento e a credibilidade da sua empresa. Criamos conteúdos profissionais, planeamos campanhas e acompanhamos o desempenho das suas plataformas.",
    ],
    porqueTitulo: "Porque investir na gestão profissional das redes sociais?",
    porque: [
      "As redes sociais são muito mais do que canais de comunicação. Quando geridas de forma estratégica, tornam-se uma poderosa ferramenta para atrair clientes, fortalecer a reputação da marca e aumentar as vendas.",
      "Através de conteúdos relevantes, campanhas direccionadas e acompanhamento contínuo, ajudamos a sua empresa a destacar-se da concorrência e a construir uma comunidade activa em torno da sua marca.",
    ],
    beneficiosTitulo: "Benefícios da Gestão de Redes Sociais",
    beneficios: [
      [
        "Maior visibilidade da marca",
        "A gestão profissional aumenta a presença da sua empresa nas plataformas digitais, tornando a marca mais reconhecida e acessível ao público certo.",
      ],
      [
        "Geração de novos clientes",
        "Com conteúdo estratégico e campanhas bem direcionadas, as redes sociais passam a atrair potenciais clientes interessados nos seus produtos ou serviços.",
      ],
      [
        "Fortalecimento da credibilidade",
        "Uma presença consistente e profissional transmite confiança, melhorando a imagem da empresa e a percepção do público sobre a marca.",
      ],
      [
        "Aumento de vendas e resultados",
        "Com estratégia, conteúdo e anúncios bem estruturados, as redes sociais tornam-se um canal directo para gerar oportunidades de venda.",
      ],
    ],
    faq: [
      [
        "O que inclui a gestão de redes sociais?",
        "Planeamento estratégico, criação de conteúdo, agendamento de publicações, gestão diária das contas e análise de desempenho, em plataformas como Facebook, Instagram, TikTok e LinkedIn.",
      ],
      [
        "Quais redes sociais gerem?",
        "As principais do mercado actual: Facebook, Instagram, LinkedIn e TikTok. A escolha depende do tipo de negócio, do público-alvo e dos objectivos da empresa.",
      ],
      [
        "Com que frequência são feitas as publicações?",
        "Varia de acordo com o plano contratado e a estratégia definida. Pode incluir publicações semanais ou diárias, sempre com base num calendário de conteúdo estruturado.",
      ],
      [
        "A gestão inclui criação de conteúdos visuais?",
        "Sim. Inclui designs para posts, stories e banners, além de conteúdos em vídeo simples quando necessário — sempre com base na identidade visual da marca.",
      ],
      [
        "Fazem anúncios pagos?",
        "Sim. Gerimos campanhas no Facebook Ads, Instagram Ads e outras plataformas. O investimento em anúncios é separado do valor da gestão e definido conforme os objectivos da campanha.",
      ],
      [
        "Quanto tempo demora para ver resultados?",
        "Engagement, alcance e interacção notam-se nas primeiras semanas. Vendas e geração de leads dependem da consistência da estratégia, do orçamento em anúncios e da maturidade da presença digital.",
      ],
      [
        "Preciso fornecer conteúdo?",
        "Podemos trabalhar de forma completa ou colaborativa. Em muitos casos, a equipa cria todo o conteúdo de raiz; também integramos materiais fornecidos pelo cliente.",
      ],
      [
        "Posso cancelar o serviço a qualquer momento?",
        "Depende do plano acordado no início. Normalmente trabalhamos com planos mensais ou trimestrais, permitindo flexibilidade dentro dos termos estabelecidos.",
      ],
      [
        "Fazem estratégia ou só publicações?",
        "O serviço inclui desenvolvimento de estratégia de conteúdo, análise do público-alvo e planeamento mensal. Não se trata apenas de publicar, mas de criar uma abordagem estruturada e mensurável.",
      ],
    ],
  },

  {
    slug: "criacao-de-e-mail-profissional",
    nav: "Criação de E-mail Profissional",
    titulo: "E-mail Corporativo",
    h1: "Criação de E-mail Profissional",
    metaTitulo:
      "Criação de E-mail Profissional | E-mail Corporativo para Empresas",
    metaDesc:
      "Criação e configuração de e-mail profissional com o domínio da sua empresa em Moçambique. Contas seguras, acessíveis em qualquer dispositivo.",
    curto:
      "Emails profissionais com o domínio da empresa para transmitir confiança e credibilidade.",
    icone: "envelope",
    cor: "i-yellow",
    destaque: true,
    subtitulo: "O endereço diz muito antes de a mensagem ser lida",
    intro: [
      "E-mail profissional, e-mail corporativo, correio electrónico empresarial e contas de e-mail com domínio próprio são elementos essenciais para empresas que pretendem transmitir confiança e profissionalismo. Utilizar um endereço personalizado, como nome@suaempresa.co.mz, reforça a credibilidade da sua marca.",
      "A Agência360 disponibiliza serviços de criação e configuração de e-mails profissionais para empresas em Moçambique. Configuramos contas corporativas seguras, acessíveis em computadores e dispositivos móveis.",
    ],
    porqueTitulo: "Porque investir num e-mail corporativo?",
    porque: [
      "Um e-mail corporativo transmite uma imagem mais profissional do que serviços gratuitos e aumenta a confiança dos clientes na sua empresa. Além disso, permite uma melhor organização da comunicação, maior segurança dos dados e reforço da identidade da marca em todas as interacções comerciais.",
    ],
    beneficiosTitulo: "Benefícios do E-mail Profissional",
    beneficios: [
      [
        "Mais profissionalismo",
        "Um e-mail com o domínio da sua empresa, como contacto@suaempresa.co.mz, transmite uma imagem mais profissional e aumenta a confiança de clientes e parceiros.",
      ],
      [
        "Maior credibilidade",
        "Clientes tendem a confiar mais em empresas que utilizam e-mails profissionais do que em endereços gratuitos. Isto fortalece a reputação da marca.",
      ],
      [
        "Mais segurança",
        "Os serviços de e-mail corporativo incluem protecção contra spam, phishing e acessos não autorizados.",
      ],
      [
        "Fortalecimento da marca",
        "Cada mensagem enviada com o domínio da empresa ajuda a reforçar a identidade da marca e o reconhecimento do negócio.",
      ],
    ],
    faq: [
      [
        "O que é um e-mail profissional?",
        "Um endereço personalizado com o domínio da sua empresa, como contacto@suaempresa.co.mz. Transmite mais credibilidade e confiança do que endereços gratuitos.",
      ],
      [
        "Qual a diferença para um e-mail gratuito?",
        "Os gratuitos usam domínios de terceiros, como Gmail ou Outlook. Um e-mail profissional usa o domínio da sua empresa, com aparência mais profissional e maior controlo.",
      ],
      [
        "Posso aceder no telemóvel?",
        "Sim. Podem ser configurados em smartphones, tablets e computadores, permitindo acesso às mensagens a qualquer momento.",
      ],
      [
        "Quantas contas posso criar?",
        "Depende do plano contratado. É possível criar diferentes endereços para departamentos, colaboradores ou funções específicas.",
      ],
      [
        "É seguro?",
        "Sim. Inclui recursos de segurança, protecção contra spam, autenticação e outras medidas para proteger as comunicações da empresa.",
      ],
      [
        "Posso usar o Outlook ou o Gmail?",
        "Sim. Pode ser configurado em Outlook, Gmail, Apple Mail e outros clientes compatíveis com os protocolos padrão.",
      ],
      [
        "É possível migrar e-mails de outro fornecedor?",
        "Sim. Em muitos casos é possível migrar mensagens, contactos e configurações sem perder informação.",
      ],
      [
        "Quanto tempo demora a configuração?",
        "Normalmente é rápida e pode ficar concluída em poucas horas após a activação do domínio e do serviço de alojamento.",
      ],
      [
        "Posso criar e-mails para diferentes departamentos?",
        "Sim: vendas@, suporte@, financeiro@ e outros, facilitando a organização da comunicação empresarial.",
      ],
    ],
  },

  {
    slug: "branding-e-design-grafico",
    nav: "Branding e Design Gráfico",
    titulo: "Branding e Design Gráfico",
    h1: "Branding e Design Gráfico",
    metaTitulo: "Serviços de Branding e Design Gráfico em Moçambique",
    metaDesc:
      "Branding e design gráfico para empresas em Moçambique. Identidades visuais consistentes, modernas e estratégicas, alinhadas com os objectivos do negócio.",
    curto:
      "Identidade visual e materiais gráficos para criar uma marca forte e profissional.",
    icone: "pencil-alt",
    cor: "i-teal",
    destaque: true,
    subtitulo: "Transformamos marcas em identidades fortes e memoráveis",
    intro: [
      "O branding e design gráfico é essencial para qualquer empresa que deseja destacar-se num mercado competitivo e construir uma presença profissional sólida. Mais do que apenas um logotipo, o branding define como a sua marca é percebida, comunicada e lembrada pelo público.",
      "Criamos identidades visuais consistentes, modernas e estratégicas, alinhadas com os objectivos do seu negócio e com o comportamento do seu público-alvo.",
    ],
    porqueTitulo: "O que é Branding e Design Gráfico?",
    porque: [
      "O branding é o processo de construção da identidade de uma marca, incluindo elementos visuais, comunicação e posicionamento. Já o design gráfico é a parte visual dessa identidade, responsável por transmitir a mensagem da marca de forma clara e impactante.",
      "Juntos, criam uma presença visual coerente que aumenta a credibilidade e o reconhecimento da empresa. Em mercados como Moçambique, onde muitas empresas ainda não têm identidade visual estruturada, o branding torna-se uma vantagem competitiva decisiva.",
    ],
    listaTitulo: "Porque o branding é importante para a sua empresa",
    lista: [
      "Criar uma identidade profissional e consistente",
      "Aumentar o reconhecimento da marca no mercado",
      "Gerar mais confiança junto dos clientes",
      "Diferenciar-se da concorrência",
      "Melhorar a comunicação visual em todos os canais",
    ],
    beneficiosTitulo: "O que está incluído",
    beneficiosIntro:
      "O nosso serviço é completo e adaptado às necessidades de cada empresa.",
    beneficios: [
      [
        "Criação de Logótipo",
        "Desenvolvimento de logotipos únicos e profissionais que representam a essência da sua marca.",
      ],
      [
        "Identidade Visual",
        "Definição de cores, tipografia, estilos gráficos e elementos visuais que garantem consistência em toda a comunicação.",
      ],
      [
        "Materiais de Marketing",
        "Criação de cartões de visita, apresentações, banners e conteúdos para redes sociais.",
      ],
      [
        "Design para Redes Sociais",
        "Templates e peças visuais optimizadas para Facebook e Instagram.",
      ],
      [
        "Rebranding",
        "Modernização de marcas existentes para as tornar mais actuais, profissionais e competitivas.",
      ],
      [
        "Flyers e Panfletos",
        "Design de flyers e panfletos profissionais para divulgar produtos, serviços e promoções.",
      ],
    ],
    faq: [
      [
        "O que é branding e porque é importante?",
        "Branding é o processo de construção e gestão da identidade de uma marca — elementos visuais, comunicação, posicionamento e percepção do público. Um branding forte diferencia a empresa da concorrência e aumenta a credibilidade.",
      ],
      [
        "Qual é a diferença entre branding e design gráfico?",
        "O branding define a estratégia e a identidade da marca; o design gráfico transforma essa estratégia em elementos visuais. Ambos trabalham em conjunto para criar uma imagem profissional e consistente.",
      ],
      [
        "O que inclui um projecto de branding?",
        "Pode incluir criação de logótipo, identidade visual, paleta de cores, tipografia, manual da marca, materiais de marketing e directrizes de comunicação.",
      ],
      [
        "Quanto tempo demora a desenvolver uma identidade visual?",
        "Varia com a complexidade do projeto. O processo envolve pesquisa, criação de conceitos, desenvolvimento visual, revisões e entrega dos ficheiros finais.",
      ],
      [
        "Posso solicitar alterações durante o processo?",
        "Sim. O processo inclui fases de revisão para que o cliente analise as propostas e peça ajustes até chegar ao resultado desejado.",
      ],
      [
        "O logotipo será exclusivo da minha empresa?",
        "Sim. Todos os logótipos e elementos visuais são desenvolvidos de forma personalizada, garantindo originalidade e exclusividade.",
      ],
      [
        "Fazem rebranding de marcas existentes?",
        "Sim. É ideal para empresas que desejam modernizar a identidade visual, actualizar o posicionamento ou adaptar-se a novas exigências do mercado.",
      ],
      [
        "Que materiais gráficos podem ser desenvolvidos?",
        "Cartões de visita, flyers, panfletos, brochuras, banners, apresentações corporativas, materiais para eventos e conteúdos para redes sociais.",
      ],
      [
        "O branding ajuda a aumentar as vendas?",
        "Sim. Uma marca forte influencia a percepção do público, gera mais confiança e aumenta a capacidade da empresa de atrair e converter clientes.",
      ],
    ],
  },

  {
    slug: "hospedagem-de-sites",
    nav: "Hospedagem de Sites",
    titulo: "Hospedagem de Sites",
    h1: "Hospedagem de Sites em Moçambique",
    metaTitulo: "Hospedagem de Sites em Moçambique | Rápida e Segura",
    metaDesc:
      "Hospedagem de sites em Moçambique com desempenho, segurança e suporte técnico. Planos desde 850 MT/mês, com SSL grátis e tráfego ilimitado.",
    curto:
      "Alojamento rápido e seguro, com SSL grátis, contas de e-mail ilimitadas e suporte técnico.",
    icone: "server",
    cor: "i-blue",
    subtitulo: "Hospedagem rápida, segura e fiável para o seu website",
    intro: [
      "Hospedagem de sites, alojamento web, hosting em Moçambique e serviços de servidores são fundamentais para garantir que qualquer website ou loja online funcione correctamente na internet.",
      "Disponibilizamos soluções de hospedagem desenvolvidas para empresas, empreendedores, organizações e profissionais que procuram desempenho, segurança e suporte técnico especializado.",
    ],
    porqueTitulo: "O que é hospedagem de sites?",
    porque: [
      "A hospedagem é o serviço que permite armazenar os ficheiros, bases de dados e conteúdos do seu website em servidores ligados à internet. Sem alojamento, o seu site não pode ser acedido pelos utilizadores.",
      "Uma boa hospedagem influencia directamente a velocidade, estabilidade, segurança e posicionamento do website nos motores de busca. Trabalhamos com infraestrutura moderna, suporte eficiente e uma plataforma simples de gerir.",
    ],
    precos: {
      titulo: "Preços adequados a empresas de todos os portes",
      intro:
        "Os nossos planos adaptam-se a diferentes necessidades e orçamentos, desde pequenos projectos até websites empresariais e lojas online.",
      planos: [
        {
          nome: "Básico",
          preco: "850MT",
          periodo: "Mensal",
          itens: [
            "1 Website",
            "Armazenamento: 10GB",
            "Tráfego Ilimitado",
            "Contas/E-mails Ilimitados",
            "Certificado SSL Grátis",
          ],
        },
        {
          nome: "Premium",
          preco: "1500MT",
          periodo: "Mensal",
          destaque: true,
          itens: [
            "6 Websites",
            "Armazenamento: 20GB",
            "Tráfego Ilimitado",
            "Contas/E-mails Ilimitados",
            "Certificado SSL Grátis",
          ],
        },
        {
          nome: "Enterprise",
          preco: "3000MT",
          periodo: "Mensal",
          itens: [
            "Websites Ilimitados",
            "Armazenamento: 30GB",
            "Tráfego Ilimitado",
            "Contas/E-mails Ilimitados",
            "Certificado SSL Grátis",
          ],
        },
      ],
    },
    beneficiosTitulo: "Benefícios da Nossa Hospedagem",
    beneficios: [
      [
        "Elevado desempenho",
        "Os nossos servidores são configurados para oferecer carregamentos rápidos e uma experiência de navegação fluida.",
      ],
      [
        "Segurança avançada",
        "Mecanismos de protecção contra malware, ataques e acessos não autorizados para manter os seus dados protegidos.",
      ],
      [
        "Certificado SSL gratuito",
        "Todos os planos incluem SSL, garantindo ligações seguras e aumentando a confiança dos visitantes.",
      ],
      [
        "Suporte técnico especializado",
        "A nossa equipa ajuda na configuração, migração e resolução de questões relacionadas com a sua hospedagem.",
      ],
    ],
    faq: [
      [
        "O que é hospedagem de sites?",
        "É o serviço que permite armazenar todos os ficheiros de um website em servidores online, tornando-o acessível na internet 24 horas por dia.",
      ],
      [
        "Porque é importante para o meu negócio?",
        "Uma boa hospedagem garante velocidade, estabilidade e segurança. Isto influencia directamente a experiência do utilizador e o posicionamento no Google.",
      ],
      [
        "Que tipos de websites podem ser alojados?",
        "Websites empresariais e institucionais, lojas online, blogs, portais de notícias, plataformas educativas e websites de hotéis, imobiliárias, advogados e clínicas.",
      ],
      [
        "Funciona para lojas online?",
        "Sim. A hospedagem é optimizada para suportar lojas online com alto desempenho, permitindo gerir produtos, pagamentos e tráfego sem comprometer a velocidade.",
      ],
      [
        "Posso usar esta hospedagem para sites de clientes?",
        "Sim. É ideal para agências e freelancers que gerem vários websites, com flexibilidade para diferentes projectos.",
      ],
      [
        "É possível migrar o meu site actual?",
        "Sim. É possível transferir o seu website de outro fornecedor de forma segura, sem perda de dados nem interrupções prolongadas.",
      ],
      [
        "Inclui suporte técnico?",
        "Sim. Oferecemos suporte para configuração, manutenção e resolução de problemas relacionados com o seu website.",
      ],
      [
        "Os websites ficam seguros?",
        "Sim. A infraestrutura inclui protecção contra ataques, certificados SSL e backups regulares.",
      ],
    ],
  },

  {
    slug: "producao-videos-institucionais-mocambique",
    nav: "Produção de Vídeos Institucionais",
    titulo: "Produção de Vídeos",
    h1: "Produção de Vídeos Institucionais em Moçambique",
    metaTitulo:
      "Produção de Vídeos Institucionais em Moçambique | Vídeos Corporativos",
    metaDesc:
      "Produção de vídeos institucionais em Moçambique para empresas. Vídeos corporativos, promocionais e audiovisuais profissionais que fortalecem a sua marca.",
    curto:
      "Vídeos institucionais, corporativos e promocionais que valorizam a imagem da sua organização.",
    icone: "bullhorn",
    cor: "i-slate",
    subtitulo: "A sua empresa contada em imagem e som",
    intro: [
      "Um vídeo institucional é uma das formas mais eficazes de apresentar a sua empresa, fortalecer a sua marca e transmitir credibilidade aos seus clientes, parceiros e investidores. Na Agência360 produzimos vídeos de alta qualidade que destacam a essência do seu negócio.",
      "Seja para apresentar a empresa, promover produtos ou serviços, documentar projectos ou reforçar a comunicação interna, desenvolvemos conteúdos audiovisuais personalizados que geram impacto.",
    ],
    porqueTitulo: "Porque investir num vídeo institucional?",
    porque: [
      "Hoje, a maioria dos clientes procura conhecer uma empresa antes de fazer negócio. Um vídeo profissional transmite confiança, profissionalismo e permite explicar os seus diferenciais de forma rápida e envolvente.",
    ],
    listaTitulo: "Com um vídeo institucional poderá",
    lista: [
      "Fortalecer a credibilidade da sua empresa",
      "Aumentar o reconhecimento da marca",
      "Apresentar produtos e serviços de forma profissional",
      "Apoiar apresentações comerciais e propostas empresariais",
      "Atrair novos clientes e investidores",
    ],
    beneficiosTitulo: "Os nossos serviços de produção audiovisual",
    beneficiosIntro:
      "Produzimos vídeos adaptados às necessidades de cada organização.",
    beneficios: [
      [
        "Vídeos Institucionais",
        "Apresente a história, missão, visão, equipa e valores da sua empresa através de um vídeo profissional.",
      ],
      [
        "Vídeos Corporativos",
        "Vídeos destinados à comunicação empresarial, apresentações internas, eventos corporativos e comunicação com parceiros.",
      ],
      [
        "Vídeos Promocionais",
        "Promova produtos, serviços ou campanhas com conteúdos criativos que aumentam o alcance da sua marca.",
      ],
      [
        "Cobertura de Eventos",
        "Registamos conferências, inaugurações, workshops, lançamentos de produtos, feiras e eventos empresariais.",
      ],
      [
        "Testemunhos de Clientes",
        "Transforme a satisfação dos seus clientes numa ferramenta de vendas através de testemunhos reais.",
      ],
      [
        "Conteúdo para Redes Sociais",
        "Vídeos curtos e optimizados para Facebook, Instagram, TikTok, LinkedIn e YouTube.",
      ],
      [
        "Animações Explicativas",
        "Animações personalizadas para explicar produtos, serviços ou processos do seu negócio.",
      ],
      [
        "Vídeo e Fotografia com Drone",
        "Imagens aéreas para imóveis, eventos, obras e vídeos promocionais.",
      ],
      [
        "Edição e Pós-produção",
        "Transições, correção de cor, design de som, motion graphics e animação para um resultado final impecável.",
      ],
    ],
    faq: [
      [
        "Quanto custa produzir um vídeo institucional?",
        "Depende da duração, número de dias de gravação, localização, equipamentos necessários e nível de edição. Solicite um orçamento personalizado.",
      ],
      [
        "Quanto tempo demora a produção?",
        "Normalmente entre 5 e 15 dias úteis, dependendo da complexidade do projeto.",
      ],
      [
        "O vídeo pode ser utilizado nas redes sociais?",
        "Sim. Entregamos versões optimizadas para website, Facebook, Instagram, LinkedIn, TikTok e YouTube.",
      ],
      [
        "Trabalham fora de Maputo?",
        "Sim. Prestamos serviços de produção audiovisual em todo o território de Moçambique.",
      ],
    ],
  },
];

/* --- Métodos de pagamento locais ----------------------------------------
   O site original só menciona isto enterrado numa resposta de FAQ da página
   de lojas online. Em Moçambique é um argumento de venda a sério — e é a
   primeira coisa que quem quer vender online pergunta. Fica à vista.       */
const pagamentos = ["M-Pesa", "e-Mola", "mKesh", "Cartão", "Transferência bancária"];

/* --- Artigos do blog ligados a cada serviço ------------------------------
   O blog tem 32 artigos que hoje não trazem um único contacto, porque nada
   no site aponta para eles a partir de onde a decisão é tomada. Cada serviço
   passa a ligar ao artigo que responde à dúvida daquele serviço.

   Os URLs apontam para o WordPress, que continua no ar. Se o blog for
   migrado, é aqui que se troca — num sítio só.                             */
const artigosPorServico = {
  "criacao-de-websites-mocambique": {
    titulo: "Quanto custa criar um website em Moçambique?",
    url: "https://agencia360.co.mz/websites/quanto-custa-criar-um-website-em-mocambique/",
  },
  "criacao-de-logotipos": {
    titulo: "A importância do logótipo para o sucesso da marca",
    url: "https://agencia360.co.mz/branding/importancia-do-logotipo-para-o-sucesso-da-marca/",
  },
  "criacao-de-lojas-online": {
    titulo: "Como um website pode aumentar as vendas da sua empresa",
    url: "https://agencia360.co.mz/websites/como-um-website-pode-aumentar-as-vendas-da-sua-empresa/",
  },
  "gestao-de-redes-sociais": {
    titulo: "Gestão de redes sociais para empresas",
    url: "https://agencia360.co.mz/redes-sociais/gestao-de-redes-sociais-para-empresas/",
  },
  "criacao-de-e-mail-profissional": {
    titulo: "Porquê registar um domínio .co.mz",
    url: "https://agencia360.co.mz/dominio/porque-registar-dominio-co-mz/",
  },
  "branding-e-design-grafico": {
    titulo: "Como criar uma marca forte",
    url: "https://agencia360.co.mz/google-ads/como-criar-uma-marca-forte/",
  },
  "hospedagem-de-sites": {
    titulo: "Como funciona o alojamento de websites",
    url: "https://agencia360.co.mz/hospedagem-web/como-funciona-o-alojamento-de-websites/",
  },
  // Produção de vídeo ainda não tem artigo no blog.
};

/* --- Passos partilhados pelas páginas de website ---------------------- */
const processo = [
  [
    "Consulta e Alinhamento",
    "Começamos por entender o seu negócio, objectivos, público-alvo e desafios. Isto permite-nos definir a direcção correcta do projecto.",
  ],
  [
    "Planeamento e Estratégia",
    "Desenvolvemos uma estratégia personalizada, incluindo estrutura do site, experiência do utilizador e base de SEO.",
  ],
  [
    "Design e Desenvolvimento",
    "Criamos websites modernos, responsivos e focados em conversão, adaptados a todos os dispositivos.",
  ],
  [
    "Revisão e Alterações",
    "Após o desenvolvimento, a nossa equipa partilha o website com o cliente para uma fase de revisão colaborativa.",
  ],
  [
    "Testes e Lançamento",
    "Antes do lançamento, testamos desempenho, velocidade, compatibilidade móvel e experiência do utilizador.",
  ],
  [
    "Suporte Contínuo",
    "Oferecemos suporte técnico, manutenção e orientação para garantir que o seu website se mantenha seguro.",
  ],
];

/* --- Páginas por sector (sob /servicos/criacao-de-websites-mocambique/) - */
const landers = [
  {
    slug: "websites-para-advogados",
    nav: "Websites Para Advogados",
    curto: "Destinado à apresentação de serviços jurídicos e captação de clientes.",
    h1: "Websites Profissionais para Advogados e Escritórios de Advocacia",
    kicker: "Pretende atrair mais clientes para o seu escritório de advocacia?",
    metaTitulo: "Websites Para Advogados em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para advogados, escritórios de advocacia e consultores jurídicos em Moçambique. Sites rápidos, credíveis e optimizados para o Google.",
    intro: [
      "Na Agência360 desenvolvemos websites para advogados, escritórios de advocacia, consultores jurídicos e sociedades de advogados em Moçambique.",
      "Criamos websites modernos, rápidos e optimizados para o Google, ajudando profissionais da área jurídica a fortalecer a sua credibilidade, apresentar os seus serviços e captar novos clientes online.",
    ],
    porqueTitulo: "Porque um advogado precisa de um website profissional?",
    porque: [
      "Actualmente, muitas pessoas e empresas pesquisam serviços jurídicos na internet antes de escolher um advogado.",
      "Um website profissional permite apresentar a sua experiência, áreas de actuação, equipa jurídica e informações de contacto, transmitindo confiança aos potenciais clientes desde o primeiro momento. Sem ele, poderá estar a perder oportunidades para concorrentes com uma presença digital mais forte.",
    ],
    listaTitulo: "Áreas jurídicas que podem ser promovidas no website",
    lista: [
      "Direito Civil",
      "Direito Comercial",
      "Direito Laboral",
      "Direito Empresarial",
      "Direito Imobiliário",
      "Direito Fiscal",
      "Direito da Família",
      "Direito Criminal",
      "Direito Administrativo",
      "Arbitragem e Mediação",
      "Cobrança de Dívidas",
      "Consultoria Jurídica",
    ],
    faq: [
      [
        "Quanto custa criar um website para um advogado em Moçambique?",
        "O custo varia conforme as funcionalidades, número de páginas e nível de personalização. Cada projecto é analisado individualmente para apresentar uma proposta adequada ao escritório.",
      ],
      [
        "Quanto tempo demora para desenvolver um website jurídico?",
        "O prazo médio varia entre 5 e 15 dias úteis, dependendo da complexidade do projecto e da disponibilidade dos conteúdos.",
      ],
      [
        "O website ajuda mesmo a captar clientes?",
        "Sim. Aumenta a credibilidade do advogado e permite que potenciais clientes encontrem o escritório no Google e entrem em contacto directamente.",
      ],
      [
        "O meu escritório pode aparecer no Google?",
        "Sim, o website é desenvolvido com boas práticas de SEO para facilitar a indexação e melhorar a visibilidade nos resultados de pesquisa.",
      ],
      [
        "É possível aparecer na primeira página do Google?",
        "É possível melhorar o posicionamento com SEO, mas não existe garantia de primeira posição — depende da concorrência e de vários factores externos.",
      ],
      [
        "O website é compatível com telemóveis?",
        "Sim. Todos os websites são responsivos e funcionam em telemóveis, tablets e computadores.",
      ],
      [
        "Posso incluir áreas de actuação no website?",
        "Sim. Criamos páginas para diferentes áreas como direito civil, laboral, comercial, criminal, empresarial e outras especialidades.",
      ],
      [
        "O website permite contacto directo com clientes?",
        "Sim. Integramos formulários de contacto, WhatsApp e e-mail para facilitar a comunicação.",
      ],
    ],
  },

  {
    slug: "websites-para-clinicas",
    nav: "Websites Para Clínicas",
    curto: "Destinado à gestão de consultas e promoção de serviços médicos.",
    h1: "Websites Para Clínicas, Hospitais e Consultórios Médicos",
    kicker: "Pretende atrair mais pacientes para a sua clínica?",
    metaTitulo: "Criação de Websites para Clínicas Médicas e Centros de Saúde",
    metaDesc:
      "Websites para clínicas, hospitais, consultórios e laboratórios em Moçambique. Aumente a credibilidade da sua instituição e facilite a marcação de consultas.",
    intro: [
      "Na Agência360 desenvolvemos websites para clínicas, hospitais, consultórios médicos, laboratórios, centros de fisioterapia, clínicas dentárias, oftalmologia, ginecologia, pediatria, dermatologia, psicologia, nutrição, psiquiatria, veterinária e outros prestadores de serviços de saúde em Moçambique.",
      "Criamos websites profissionais que ajudam a aumentar a credibilidade da sua instituição, melhorar a comunicação com os pacientes e fortalecer a sua presença online.",
    ],
    porqueTitulo: "Porque investir num website para a sua clínica?",
    porque: [
      "Actualmente, a maioria das pessoas procura informações sobre serviços de saúde na internet antes de marcar uma consulta. Um website profissional permite que potenciais pacientes encontrem a sua clínica no Google, conheçam os seus serviços e entrem em contacto de forma rápida.",
      "Antes de iniciarmos o desenvolvimento, analisamos o seu negócio e os seus objectivos. Estruturamos o website para destacar os serviços mais importantes, melhorar a experiência do utilizador e aumentar a probabilidade de gerar novas marcações.",
    ],
    beneficios: [
      [
        "Aumente a confiança dos seus pacientes",
        "Ao apresentar a sua experiência, equipa médica, especialidades, instalações, acordos com seguradoras e métodos de pagamento, está a criar uma relação de confiança antes mesmo do primeiro contacto.",
      ],
      [
        "Adaptado a qualquer dispositivo",
        "Os seus pacientes poderão consultar serviços, horários, contactos e localização da clínica através do telemóvel, tablet ou computador.",
      ],
    ],
    listaTitulo: "Tipos de clínicas para as quais criamos websites",
    lista: [
      "Clínicas Privadas",
      "Hospitais",
      "Consultórios Médicos",
      "Clínicas Dentárias",
      "Centros de Fisioterapia",
      "Laboratórios de Análises Clínicas",
      "Clínicas de Oftalmologia",
      "Clínicas de Ginecologia",
      "Clínicas de Pediatria",
      "Clínicas de Dermatologia",
      "Centros de Psicologia",
      "Clínicas de Nutrição",
      "Clínicas Veterinárias",
      "Centros de Diagnóstico",
    ],
    faq: [
      [
        "Quanto custa criar um website para uma clínica em Moçambique?",
        "Depende das funcionalidades necessárias, como marcação de consultas, integração com WhatsApp, perfis médicos, blog de saúde e optimização SEO.",
      ],
      [
        "Quanto tempo demora?",
        "O prazo médio varia entre 5 e 15 dias úteis, dependendo da complexidade do projecto e da disponibilidade dos conteúdos.",
      ],
      [
        "O website da minha clínica vai aparecer no Google?",
        "Sim. Todos os websites são desenvolvidos com boas práticas de SEO para facilitar a indexação e o posicionamento.",
      ],
      [
        "A minha clínica pode ficar na primeira posição do Google?",
        "Nenhuma empresa séria pode garantir a primeira posição — os resultados dependem da concorrência, qualidade do conteúdo e SEO contínuo. Implementamos estratégias para aumentar significativamente a visibilidade.",
      ],
      [
        "O que é SEO para clínicas?",
        "É o conjunto de técnicas para melhorar o posicionamento do website nos resultados do Google, ajudando potenciais pacientes a encontrar a sua clínica.",
      ],
      [
        "É possível marcar consultas através do website?",
        "Sim. Podemos integrar formulários de marcação, pedidos de contacto e ligação directa ao WhatsApp da clínica.",
      ],
      [
        "O website pode ser actualizado futuramente?",
        "Sim. Pode ser actualizado com novos conteúdos, serviços, médicos, artigos e informações da clínica.",
      ],
    ],
  },

  {
    slug: "websites-para-restaurantes",
    nav: "Websites para Restaurantes",
    curto: "Menu digital, reservas e localização para restaurantes e cafés.",
    h1: "Websites Para Restaurantes, Cafés e Serviços de Catering",
    kicker: "Quer atrair mais clientes para o seu restaurante?",
    metaTitulo: "Websites para Restaurantes em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para restaurantes, cafés, bares e catering em Moçambique. Menu digital, reservas online e integração com WhatsApp.",
    intro: [
      "Na Agência360 desenvolvemos websites para restaurantes, cafés, bares, pastelarias e serviços de catering em Moçambique.",
      "Criamos soluções digitais focadas em aumentar a visibilidade do seu negócio, facilitar pedidos e reservas e melhorar a experiência dos seus clientes online.",
    ],
    porqueTitulo: "Porque um restaurante precisa de um website profissional?",
    porque: [
      "Hoje em dia, muitos clientes pesquisam restaurantes online antes de decidir onde comer. Um website profissional ajuda o seu restaurante a aparecer nessas pesquisas e a transmitir confiança antes mesmo da visita.",
      "Permite apresentar o menu, horários, localização e ambiente de forma clara e profissional. Além disso, reduz a dependência exclusiva de redes sociais e plataformas externas.",
    ],
    listaTitulo: "O que o website pode incluir",
    lista: [
      "Apresentação do restaurante e do conceito de cozinha",
      "Menu digital actualizado com pratos e preços",
      "Galeria de imagens do ambiente e dos pratos",
      "Localização com mapa integrado",
      "Horários de funcionamento",
      "Integração com WhatsApp para pedidos ou reservas",
      "Sistema de reservas online",
      "Área de promoções ou eventos especiais",
      "Optimização para motores de busca",
    ],
    faq: [
      [
        "Quanto custa criar um website para restaurante em Moçambique?",
        "O custo varia conforme as funcionalidades, número de páginas e nível de personalização. Cada projecto é analisado individualmente.",
      ],
      [
        "Quanto tempo demora?",
        "O prazo médio varia entre 5 e 15 dias úteis, dependendo da complexidade do projecto e da disponibilidade dos conteúdos.",
      ],
      [
        "O website ajuda mesmo a atrair mais clientes?",
        "Sim. Aumenta a visibilidade do restaurante no Google, facilita a descoberta por novos clientes e melhora a taxa de reservas e visitas.",
      ],
      [
        "O meu restaurante pode aparecer no Google?",
        "Sim. O website é optimizado com boas práticas de SEO para facilitar a indexação e melhorar a visibilidade nas pesquisas relacionadas com restaurantes.",
      ],
      [
        "É possível aparecer na primeira página do Google?",
        "É possível melhorar o posicionamento com SEO, mas não existe garantia de primeira posição — depende da concorrência, localização e estratégia contínua.",
      ],
      [
        "Posso adicionar o menu e actualizá-lo depois?",
        "Sim. O website pode ser actualizado com novos pratos, preços, promoções e alterações ao menu sempre que necessário.",
      ],
      // CORRIGIDO: o original tinha aqui «Posso adicionar e gerir imóveis no
      // website?» — pergunta da página de imobiliárias, colada por engano.
      [
        "É possível integrar reservas ou pedidos online?",
        "Sim. Podemos integrar sistemas de reservas, formulários de pedidos e ligação directa ao WhatsApp para facilitar o contacto com clientes.",
      ],
    ],
  },

  {
    slug: "websites-para-hoteis",
    nav: "Websites para Hotéis",
    curto: "Reservas directas para hotéis, lodges e alojamento local.",
    h1: "Criação de Websites para Hotéis",
    kicker: "Aumente as reservas directas e destaque o seu hotel online",
    metaTitulo: "Websites para Hotéis em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para hotéis, lodges, resorts e alojamento local em Moçambique. Aumente as reservas directas e reduza comissões de plataformas externas.",
    intro: [
      "Desenvolvemos websites para hotéis e empreendimentos turísticos em Moçambique, concebidos para aumentar a visibilidade online, gerar reservas directas e transmitir confiança aos seus potenciais hóspedes.",
      "Criamos soluções digitais para hotéis, lodges, resorts, guest houses, apartamentos turísticos, alojamentos locais, operadores turísticos e empresas ligadas ao sector da hospitalidade.",
    ],
    porqueTitulo: "Porque investir num website para o seu hotel?",
    porque: [
      "Muitos proprietários dependem exclusivamente de plataformas de reservas online. Embora sejam importantes, cobram comissões elevadas e limitam o contacto directo com os clientes.",
      "Com um website próprio, o seu hotel ganha independência, aumenta a credibilidade da marca e cria um canal directo para receber reservas sem intermediários. Mesmo quando encontram um hotel no Booking, muitos viajantes procuram o website oficial para confirmar a credibilidade do estabelecimento.",
    ],
    listaTitulo: "O que o website pode incluir",
    lista: [
      "Sistema de reservas online",
      "Galeria profissional de fotografias",
      "Apresentação de quartos e acomodações",
      "Integração com WhatsApp",
      "Formulários de pedido de reserva",
      "Google Maps e localização",
      "Blog de turismo e viagens",
      "Integração com redes sociais",
      "Multi-idioma (Português, Inglês, Francês e outros)",
      "Certificado SSL de segurança",
      "Optimização SEO para o Google",
      "Integração com plataformas de reservas",
    ],
    faq: [
      [
        "Porque o meu hotel precisa de um website próprio?",
        "Aumenta a credibilidade da marca, facilita reservas directas e reduz a dependência de plataformas externas que cobram comissões.",
      ],
      [
        "O website pode receber reservas online?",
        "Sim. Podemos integrar sistemas de reserva para que os hóspedes verifiquem disponibilidade e reservem directamente.",
      ],
      [
        "O site funciona em telemóveis e tablets?",
        "Sim. Todos os websites são desenvolvidos com design responsivo para funcionar em qualquer dispositivo.",
      ],
      [
        "Posso mostrar fotos e vídeos dos quartos?",
        "Sim. O website pode incluir galerias de imagens, vídeos promocionais e tours virtuais.",
      ],
      [
        "O website pode ser optimizado para o Google?",
        "Sim. Aplicamos boas práticas de SEO para ajudar o hotel a ser encontrado por potenciais hóspedes.",
      ],
      [
        "Posso actualizar conteúdos sozinho?",
        "Sim. O sistema permite adicionar ou alterar textos, imagens e informações sem conhecimentos técnicos.",
      ],
      [
        "Quanto tempo leva para criar o website?",
        "O prazo varia conforme a complexidade, mas normalmente entre 2 e 6 semanas.",
      ],
      [
        "O website pode ser integrado às redes sociais?",
        "Sim. Podemos integrar Instagram, Facebook, WhatsApp e outras plataformas.",
      ],
    ],
  },

  {
    slug: "websites-para-imobiliarias",
    nav: "Websites para Imobiliárias",
    curto: "Listagem de imóveis, filtros de pesquisa e geração de contactos.",
    h1: "Websites Profissionais para Imobiliárias e Agentes Imobiliários",
    kicker: "Quer vender ou arrendar mais imóveis com mais rapidez?",
    metaTitulo: "Websites para Imobiliárias em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para imobiliárias e agentes imobiliários em Moçambique. Listagem de imóveis, filtros de pesquisa e integração com WhatsApp.",
    intro: [
      "Na Agência360 desenvolvemos websites para imobiliárias, agentes imobiliários e empresas de mediação imobiliária em Moçambique.",
      "Criamos soluções digitais focadas em apresentação de imóveis, geração de contactos e aumento de pedidos qualificados através do Google e outras plataformas de pesquisa.",
    ],
    porqueTitulo: "Porque uma imobiliária precisa de um website profissional?",
    // CORRIGIDO: no original, esta secção repetia o texto da página de lojas
    // online («Uma loja online é muito mais do que um catálogo digital...»).
    porque: [
      "Um website imobiliário não é apenas uma montra digital, mas uma ferramenta activa de vendas e captação de clientes. Hoje, a maioria das pessoas pesquisa imóveis online antes de contactar uma imobiliária.",
      "Um website profissional permite apresentar imóveis de forma organizada, aumentando a credibilidade da imobiliária no mercado. Facilita o contacto directo com potenciais clientes, reduz a dependência de redes sociais e melhora a geração de contactos qualificados — 24 horas por dia.",
    ],
    listaTitulo: "O que inclui o website para imobiliárias",
    lista: [
      "Listagem de imóveis para venda e arrendamento",
      "Página individual para cada imóvel com descrição detalhada",
      "Galeria de imagens profissional para cada propriedade",
      "Informação de preço, localização e características",
      "Filtros de pesquisa por tipo, preço e localização",
      "Integração directa com WhatsApp",
      "Formulários de pedido de visita ou informação",
      "Mapa de localização integrado em cada imóvel",
      "Área de destaque para imóveis premium",
      "Website responsivo adaptado a todos os dispositivos",
      "Configuração de SEO para melhorar visibilidade no Google",
      "Integração com redes sociais da imobiliária",
    ],
    faq: [
      [
        "Quanto custa criar um website para imobiliária em Moçambique?",
        "O custo varia conforme as funcionalidades, número de páginas e nível de personalização. Cada projecto é analisado individualmente.",
      ],
      [
        "Quanto tempo demora?",
        "O prazo médio varia entre 5 e 15 dias úteis, dependendo da complexidade do projecto e da disponibilidade dos conteúdos.",
      ],
      [
        "O website ajuda mesmo a vender ou arrendar imóveis?",
        "Sim. Aumenta a visibilidade dos imóveis, melhora a credibilidade da imobiliária e facilita o contacto directo com potenciais compradores ou inquilinos.",
      ],
      [
        "O website da minha imobiliária aparece no Google?",
        "Sim. É desenvolvido com boas práticas de SEO para facilitar a indexação e melhorar a visibilidade em pesquisas relacionadas com imóveis.",
      ],
      [
        "É possível aparecer na primeira página do Google?",
        "É possível melhorar significativamente o posicionamento com SEO, mas não existe garantia de primeira posição.",
      ],
      [
        "Posso adicionar e gerir imóveis no website?",
        "Sim. O website pode ser estruturado para permitir adicionar, editar e remover imóveis facilmente, sem conhecimentos técnicos.",
      ],
      [
        "É possível integrar WhatsApp e pedidos de visita?",
        "Sim. Integramos WhatsApp e formulários de contacto para facilitar pedidos de informação e marcação de visitas.",
      ],
    ],
  },

  {
    slug: "website-para-ongs",
    nav: "Websites Para ONGs",
    curto: "Divulgação de causas, projectos e captação de parceiros.",
    h1: "Websites Para ONGs e Organizações Não Governamentais",
    kicker: "Quer aumentar a visibilidade e o impacto da sua ONG?",
    metaTitulo: "Websites Para ONGs em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para ONGs, associações, fundações e projectos sociais em Moçambique. Comunique o seu impacto e atraia parceiros e financiadores.",
    intro: [
      "Na Agência360 desenvolvemos websites para ONGs, associações, fundações e projectos sociais em Moçambique.",
      "Criamos plataformas digitais que ajudam organizações a comunicar melhor o seu impacto, atrair parceiros, divulgar projectos e aumentar a transparência das suas actividades.",
    ],
    porqueTitulo: "Porque uma ONG precisa de um website profissional?",
    // CORRIGIDO: o original fechava esta secção com uma frase sobre «aumentar
    // reservas» e «divulgar promoções», copiada da página de restaurantes.
    porque: [
      "Um website é uma ferramenta essencial para qualquer organização que trabalha com impacto social. Permite comunicar de forma clara a missão, visão e projectos da ONG, além de reforçar a credibilidade perante doadores, parceiros e instituições.",
      "Sem um website, muitas ONGs acabam por depender apenas de redes sociais, o que limita o alcance e reduz a confiança de potenciais parceiros e financiadores. Centralizar a informação num único espaço digital torna mais fácil a divulgação de projectos, eventos e campanhas.",
    ],
    listaTitulo: "O que o website pode incluir",
    lista: [
      "Apresentação institucional da organização",
      "Descrição da missão e objectivos",
      "Páginas de projectos e iniciativas em curso",
      "Galeria de fotos e vídeos de actividades",
      "Formulário de contacto e captação de voluntários",
      "Área para doações ou apoio financeiro",
      "Integração com redes sociais",
      "Localização da organização",
      "Blog para relatórios, notícias e actualizações de projectos",
    ],
    faq: [
      [
        "Quanto custa criar um website para uma ONG em Moçambique?",
        "Depende da estrutura do site e de funcionalidades como área de projectos, captação de doações e blog. Cada projecto é avaliado individualmente.",
      ],
      [
        "Quanto tempo demora?",
        "O prazo médio varia entre 5 e 15 dias úteis, dependendo da complexidade do projecto e da disponibilidade dos conteúdos.",
      ],
      [
        "O website ajuda a ONG a conseguir mais apoio?",
        "Sim. Aumenta a credibilidade da organização, facilita a apresentação de projectos e melhora a comunicação com parceiros, doadores e instituições.",
      ],
      [
        "O website da ONG pode aparecer no Google?",
        "Sim. É desenvolvido com boas práticas de SEO para facilitar a indexação e melhorar a visibilidade nas pesquisas relacionadas com organizações e projectos sociais.",
      ],
      [
        "Podemos divulgar projectos e relatórios no website?",
        "Sim. Criamos páginas e secções para projectos, relatórios, notícias e actualizações das actividades.",
      ],
      [
        "O website permite receber doações?",
        "Sim. Podemos integrar sistemas de doação, formulários de apoio e ligação directa com plataformas externas de pagamento.",
      ],
      [
        "O website funciona em telemóveis?",
        "Sim. Todos os websites são responsivos e funcionam em telemóveis, tablets e computadores.",
      ],
    ],
  },

  {
    slug: "websites-para-construcao-civil",
    nav: "Websites Para Construção Civil",
    curto: "Apresentação de obras e projectos, e captação de clientes.",
    h1: "Websites Para Empresas de Construção Civil",
    kicker: "Conquiste mais obras e clientes com um website profissional",
    metaTitulo: "Websites Para Construção Civil em Moçambique | Agência360",
    metaDesc:
      "Criação de websites para construtoras, empreiteiros e empresas de engenharia em Moçambique. Apresente as suas obras e gere pedidos de orçamento.",
    intro: [
      "Desenvolvemos websites para empresas de construção civil em Moçambique, projectados para fortalecer a credibilidade da sua empresa, apresentar os seus projectos e gerar novas oportunidades de negócio.",
      "Criamos soluções digitais para construtoras, empreiteiros, empresas de engenharia, fiscalização de obras, arquitectura, consultoria técnica e prestadores de serviços ligados ao sector da construção.",
    ],
    porqueTitulo: "Porque investir num website?",
    porque: [
      "Antes de contratar uma empresa de construção, a maioria dos clientes pesquisa na internet para avaliar a sua experiência, projectos executados e credibilidade. Um website profissional funciona como uma montra digital aberta 24 horas por dia.",
      "Com um website próprio, a sua empresa pode apresentar o seu histórico, demonstrar experiência através de projectos realizados e destacar os seus diferenciais competitivos.",
    ],
    listaTitulo: "Pesquisas em que a sua empresa pode posicionar-se",
    lista: [
      "Empresa de construção civil em Maputo",
      "Construtora em Moçambique",
      "Empreiteiro de obras",
      "Empresa de engenharia civil",
      "Construção de moradias em Moçambique",
      "Fiscalização de obras",
      "Serviços de arquitectura e construção",
    ],
    faq: [
      [
        "Porque uma empresa de construção civil precisa de um website?",
        "Aumenta a credibilidade da empresa, apresenta os seus projectos e facilita a captação de novos clientes através da internet.",
      ],
      [
        "Posso apresentar obras realizadas no website?",
        "Sim. Pode incluir um portfólio completo com fotografias, vídeos, descrições e detalhes dos projectos executados.",
      ],
      [
        "O website pode gerar pedidos de orçamento?",
        "Sim. Podemos integrar formulários de contacto e pedido de orçamento para que potenciais clientes entrem em contacto directamente.",
      ],
      [
        "O website funciona em telemóveis e tablets?",
        "Sim. Todos os websites são desenvolvidos com design responsivo.",
      ],
      [
        "O website pode aparecer no Google?",
        "Sim. Aplicamos técnicas de SEO para ajudar a sua empresa a posicionar-se nos resultados de pesquisa.",
      ],
      [
        "Posso actualizar os conteúdos do website?",
        "Sim. É desenvolvido num sistema de gestão de conteúdos que permite actualizar textos, imagens e projectos sem conhecimentos técnicos.",
      ],
      [
        "Quanto tempo demora a criação do website?",
        "O prazo depende da complexidade, mas normalmente varia entre 2 e 6 semanas.",
      ],
    ],
  },
];

/* --- Estatísticas -------------------------------------------------------
   Estes são os valores REAIS do site original. Estavam nos atributos
   `data-to-value` dos contadores do Elementor — o widget é que nunca
   chegava a animar na captura, e por isso a página mostrava zeros.        */
const estatisticas = [
  { valor: "99", sufixo: "%", rotulo: "Taxa de satisfação dos clientes" },
  { valor: "700", sufixo: "", rotulo: "Projectos concluídos com sucesso" },
  // CORRIGIDO: o original dizia «Empresas atendida» (falta de concordância).
  { valor: "120", sufixo: "+", rotulo: "Empresas atendidas" },
  { valor: "4.9", sufixo: "", rotulo: "Avaliação média dos nossos clientes" },
];

/* --- Equipa -------------------------------------------------------------
   Do site original. A biografia do fundador era lorem ipsum («Commodo
   elementum, sed imperdiet nunc euismod...») e foi retirada em vez de
   traduzida — ver README.                                                  */
const equipa = [
  { nome: "Elísio Cuna", cargo: "Fundador", linkedin: "https://www.linkedin.com/in/elisiocuna" },
  { nome: "Arsénio Macamo", cargo: "Online Marketing Specialist" },
  { nome: "Elton Matsinhe", cargo: "WordPress Specialist" },
  { nome: "Arlindo M. Mandlate", cargo: "Marketing Manager" },
  { nome: "Edite N. Panguana", cargo: "IT Manager" },
];

/* --- Parceiros ----------------------------------------------------------
   ⚠️  Estes são emblemas de certificação verificáveis. Confirmar que a
   agência os detém antes de publicar — ver README. No original ligavam
   todos a «#».                                                             */
const parceiros = [
  { nome: "Google Partner", img: "parceiro-google-partner.png" },
  { nome: "Meta Business Partner", img: "parceiro-meta.webp" },
  { nome: "HubSpot Certified Partner", img: "parceiro-hubspot.webp" },
  { nome: "Google Analytics", img: "parceiro-ga4.webp" },
  { nome: "WordPress VIP", img: "parceiro-wpvip.png" },
];

/* --- FAQ da página inicial --------------------------------------------- */
const faqInicial = [
  [
    "Por que uma empresa precisa de um website profissional?",
    "Um website profissional aumenta a credibilidade da empresa, melhora a comunicação com clientes, facilita a divulgação dos serviços e ajuda a conquistar novos clientes através da internet.",
  ],
  [
    "Quanto custa criar um website em Moçambique?",
    "O custo depende do tipo de projecto, número de páginas, funcionalidades, design e necessidades específicas da empresa.",
  ],
  [
    "Quanto tempo demora para desenvolver um website?",
    "O prazo depende da complexidade. Websites institucionais podem ser concluídos em poucas semanas, enquanto plataformas maiores podem exigir mais tempo.",
  ],
  [
    "O que é SEO e por que é importante?",
    "SEO (Search Engine Optimization) é o conjunto de estratégias utilizadas para melhorar o posicionamento de um website nos motores de pesquisa como o Google, aumentando a visibilidade e atraindo visitantes qualificados.",
  ],
  [
    "Quanto tempo demora para aparecer no Google?",
    "Os resultados de SEO dependem da concorrência, autoridade do domínio, qualidade do conteúdo e optimizações realizadas. Normalmente, o crescimento acontece de forma gradual ao longo dos meses.",
  ],
  [
    "O que inclui um serviço de marketing digital?",
    "O marketing digital inclui estratégias como criação de conteúdos, gestão de redes sociais, publicidade online, SEO, email marketing e campanhas para alcançar potenciais clientes.",
  ],
  [
    "Por que uma empresa deve investir em marketing digital?",
    "Permite alcançar mais pessoas, fortalecer a marca, gerar oportunidades de negócio e criar relacionamento com clientes através dos canais online.",
  ],
  [
    "O que é uma loja online?",
    "É uma plataforma digital que permite vender produtos ou serviços pela internet, com funcionalidades como catálogo, carrinho de compras, pagamentos e gestão de pedidos.",
  ],
  [
    "Quais são as vantagens de ter uma loja online?",
    "Permite vender 24 horas por dia, alcançar clientes em diferentes regiões, reduzir limitações geográficas e criar novas oportunidades de crescimento.",
  ],
  [
    "O que é hospedagem de websites?",
    "É o serviço que permite armazenar um website em servidores conectados à internet para que possa estar disponível online.",
  ],
  [
    "Por que uma empresa precisa de email profissional?",
    "Um email profissional com o domínio da empresa transmite mais confiança, fortalece a marca e melhora a comunicação com clientes e parceiros.",
  ],
  [
    "Como escolher uma empresa de criação de websites?",
    "É importante avaliar experiência, portfólio, qualidade dos projectos, conhecimento de SEO, suporte oferecido e capacidade de criar soluções adaptadas ao negócio.",
  ],
];

/* --- Artigos em destaque na página inicial -----------------------------
   O blog completo (32 artigos) continua no WordPress — ver README.        */
const artigos = [
  {
    titulo:
      "Como Ganhar Dinheiro na Internet em Moçambique: 15 Formas Reais de Começar em 2026",
    data: "2026-07-21",
    dataLegivel: "21 de Julho de 2026",
    img: "artigo-marketing-digital.jpg",
    url: "https://agencia360.co.mz/marketing-digital/como-ganhar-dinheiro-na-internet-em-mocambique/",
  },
  {
    titulo:
      "Inteligência Artificial nas Empresas: Como Está a Transformar os Negócios",
    data: "2026-07-14",
    dataLegivel: "14 de Julho de 2026",
    img: "artigo-ia-empresas.jpeg",
    url: "https://agencia360.co.mz/tech/inteligencia-artificial-nas-empresas/",
  },
  {
    titulo: "Tendências de Web Design para Empresas em 2026",
    data: "2026-07-14",
    dataLegivel: "14 de Julho de 2026",
    img: "artigo-web-design.jpg",
    url: "https://agencia360.co.mz/tech/web-design-para-empresas/",
  },
];

/* --- Portfólio ----------------------------------------------------------
   ⚠️  MARCADORES. A página de portfólio do site original está vazia — tem
   título e chamada para acção, mas nenhum projecto. Estes seis cartões
   existem para a grelha ter forma; substituir por trabalho real.           */
const portfolio = [
  { titulo: "Projecto por publicar", categoria: "Criação de Websites" },
  { titulo: "Projecto por publicar", categoria: "Loja Online" },
  { titulo: "Projecto por publicar", categoria: "Branding" },
  { titulo: "Projecto por publicar", categoria: "Redes Sociais" },
  { titulo: "Projecto por publicar", categoria: "Criação de Logótipos" },
  { titulo: "Projecto por publicar", categoria: "Vídeo Institucional" },
];

/* --- Páginas legais ---------------------------------------------------- */
const legais = [
  {
    slug: "politicas-de-privacidade",
    titulo: "Políticas de Privacidade",
    metaDesc:
      "Política de Privacidade da Agência360: como recolhemos, utilizamos e protegemos os dados pessoais dos utilizadores do nosso website e serviços.",
    seccoes: [
      [
        "Introdução",
        "A Agência360 compromete-se a proteger a privacidade dos seus utilizadores e clientes. Esta Política de Privacidade explica como recolhemos, utilizamos e protegemos os seus dados pessoais ao utilizar o nosso website e serviços.",
      ],
      [
        "Recolha de Dados",
        "Podemos recolher informações pessoais como nome, e-mail, número de telefone e dados fornecidos através de formulários de contacto ou pedido de orçamento. Também podemos recolher dados técnicos como endereço IP, tipo de navegador e comportamento de navegação no site.",
      ],
      [
        "Utilização dos Dados",
        "Os dados recolhidos são utilizados para responder a pedidos de contacto e orçamentos, melhorar os nossos serviços e a experiência do utilizador, enviar comunicações relevantes relacionadas com os nossos serviços e cumprir obrigações legais e contratuais.",
      ],
      [
        "Protecção de Dados",
        "Implementamos medidas técnicas e organizacionais adequadas para proteger os seus dados contra acesso não autorizado, alteração, divulgação ou destruição.",
      ],
      [
        "Partilha de Dados",
        "Não vendemos nem partilhamos dados pessoais com terceiros, excepto quando necessário para a prestação dos nossos serviços ou cumprimento de obrigações legais.",
      ],
      [
        "Cookies",
        "O nosso website pode utilizar cookies para melhorar a experiência do utilizador, analisar tráfego e optimizar o desempenho do site. O utilizador pode desactivar os cookies nas definições do seu navegador.",
      ],
      [
        "Direitos do Utilizador",
        "O utilizador tem o direito de aceder, rectificar ou solicitar a eliminação dos seus dados pessoais, bem como limitar ou opor-se ao seu tratamento.",
      ],
      [
        "Contacto",
        "Para qualquer questão relacionada com esta Política de Privacidade, pode contactar-nos através dos nossos canais oficiais.",
      ],
      [
        "Actualizações",
        "A Agência360 reserva-se o direito de actualizar esta política a qualquer momento. Recomendamos a sua consulta periódica.",
      ],
    ],
  },
  {
    slug: "termos-e-condicoes",
    titulo: "Termos e Condições",
    metaDesc:
      "Termos e Condições de utilização do website e dos serviços da Agência360, incluindo orçamentos, pagamentos, propriedade intelectual e cancelamentos.",
    seccoes: [
      [
        "Introdução",
        "Estes Termos e Condições regulam a utilização do website e dos serviços da Agência360. Ao aceder ao nosso website ou contratar os nossos serviços, o utilizador concorda com estes termos.",
      ],
      [
        "Serviços",
        "A Agência360 presta serviços de desenvolvimento de websites, marketing digital, branding, gestão de redes sociais e soluções digitais para empresas. Os detalhes de cada serviço são definidos em propostas comerciais ou contratos específicos.",
      ],
      [
        "Orçamentos e Pagamentos",
        "Todos os orçamentos têm validade limitada e podem ser alterados sem aviso prévio. O início dos trabalhos está condicionado à confirmação do pagamento acordado. Os pagamentos devem ser efectuados conforme as condições definidas na proposta aprovada.",
      ],
      [
        "Propriedade Intelectual",
        "Após o pagamento total do serviço, os direitos do produto final (como websites, logótipos ou conteúdos criados) são transferidos para o cliente, salvo acordo em contrário.",
      ],
      [
        "Responsabilidades do Cliente",
        "O cliente compromete-se a fornecer informações correctas, conteúdos necessários e colaboração durante o desenvolvimento dos projectos. A Agência360 não se responsabiliza por atrasos causados pela falta de informação ou resposta do cliente.",
      ],
      [
        "Limitação de Responsabilidade",
        "A Agência360 não se responsabiliza por danos indirectos, perdas de dados ou interrupções de serviço causadas por terceiros, fornecedores ou factores externos.",
      ],
      [
        "Alterações de Serviços",
        "Reservamo-nos o direito de modificar, actualizar ou descontinuar serviços sempre que necessário, garantindo comunicação prévia ao cliente sempre que aplicável.",
      ],
      [
        "Cancelamentos",
        "Cancelamentos de projectos devem ser comunicados por escrito. Em caso de cancelamento após início do projecto, poderão ser cobrados valores proporcionais ao trabalho já realizado.",
      ],
      [
        "Legislação Aplicável",
        "Estes Termos e Condições são regidos pela legislação aplicável em Moçambique.",
      ],
      [
        "Contacto",
        "Para qualquer questão relacionada com estes Termos e Condições, o utilizador pode contactar a Agência360 através dos canais oficiais.",
      ],
    ],
  },
];

module.exports = {
  site,
  pagamentos,
  artigosPorServico,
  servicos,
  landers,
  processo,
  estatisticas,
  equipa,
  parceiros,
  faqInicial,
  artigos,
  portfolio,
  legais,
};
