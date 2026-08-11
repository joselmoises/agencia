/* =========================================================================
   Agência360 — interface and page copy, in English.

   Mirror of `textos.pt.js`: same keys, same shapes. If a key is added
   there, add it here too — the build reads both and a missing key shows
   up as `undefined` in the page.

   The catalogue itself — services, sectors, FAQ, prices, team — lives in
   `data.en.js`.
   ========================================================================= */

module.exports = {
  /* --- Language identity ------------------------------------------------- */
  codigo: "en",
  lang: "en",
  hreflang: "en",
  ogLocale: "en_GB",
  rotulo: "English",
  rotuloCurto: "EN",
  omissao: false,

  /* --- Path segments -----------------------------------------------------
     English lives under /en/. Service and sector slugs come from
     `data.en.js`.                                                          */
  caminhos: {
    base: "en",
    sobre: "about-us",
    servicos: "services",
    portfolio: "portfolio",
    contacto: "contact",
  },

  /* --- Chrome ------------------------------------------------------------ */
  saltar: "Skip to content",
  horario: "Monday to Friday, 8am–5pm",
  idioma: "Language",
  verEmIngles: "View this page in English",
  verEmPortugues: "View this page in Portuguese",

  nav: {
    home: "Home",
    sobre: "About Us",
    servicos: "Services",
    portfolio: "Portfolio",
    contacto: "Contact",
    todosServicos: "All services",
    menuPrincipal: "Main menu",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
  },

  aria: {
    inicial: (n) => `${n} — home page`,
    instagram: (n) => `${n} on Instagram`,
    whatsapp: (n) => `${n} on WhatsApp`,
    falarWhatsapp: "Talk to us on WhatsApp",
    voltarTopo: "Back to top",
  },

  botoes: {
    cotacao: "Request a Quote",
    solicitarCotacao: "Request a Quote",
    verServicos: "See Services",
    contacto: "Get in Touch",
    whatsapp: "WhatsApp",
    falarWhatsapp: "Chat on WhatsApp",
    contactarAgora: "Contact Us Now",
    saberMais: "Learn more",
    lerArtigo: "Read article",
    verMais: "Read More",
  },

  waMensagem:
    "Hello, I found you through your website and would like more information or a quote.",

  /* --- Footer ------------------------------------------------------------ */
  rodape: {
    contactos: "Contacts",
    informacoes: "Information",
    servicos: "Services",
    websites: "Website Development",
    blog: "Blog",
    direitos: "All rights reserved.",
  },

  /* --- Shared blocks ------------------------------------------------------ */
  paystrip: "Payments accepted",

  processo: {
    eyebrow: "Our Process",
    titulo: "How We Work",
    intro:
      "A well-built website is not just an online presence — it is an active sales tool. We combine strategy, design and technology to make sure your site conveys credibility and turns visitors into customers.",
  },

  sectores: {
    eyebrow: "Tailored Websites",
    titulo: "Explore Our Templates by Sector",
    intro:
      "Pick a segment and see examples of websites built for different lines of business.",
  },

  beneficios: {
    eyebrow: "Benefits",
    tituloPadrao: "What's included",
    porqueConnosco: "Why work with us",
  },

  precos: {
    eyebrow: "Plans",
    nota: (lista, ultimo) => `Payment by ${lista} or ${ultimo}.`,
  },

  faq: {
    eyebrow: "FAQ",
    tituloPadrao: "Frequently Asked Questions",
  },

  cta: {
    eyebrow: "Request a Quote",
    tituloPadrao: "Let's Work Together!",
    textoPadrao:
      "Tell us what you need. We reply within the same working day, with a clear proposal and no commitment.",
  },

  parceiros: {
    titulo: "Our Partners and Platforms",
    intro:
      "We work on the platforms your campaigns and your website already use.",
  },

  /* Os artigos do blog estão publicados em português — dizê-lo é mais
     honesto do que deixar o leitor descobri-lo depois do clique. */
  artigos: {
    eyebrow: "Blog",
    titulo: "Articles &amp; Tips",
    intro:
      "We write about what we are asked most often — prices, timelines and what actually moves the numbers. Our articles are published in Portuguese.",
    relacionado: "Related reading (in Portuguese)",
  },

  sidebar: {
    titulo: "All services",
    ctaTitulo: "Need a quote?",
    ctaTexto: "Tell us what you need and we reply within the same working day.",
  },

  visaoGeral: "Overview",

  /* --- Home page ---------------------------------------------------------- */
  home: {
    metaTitulo:
      "Agência360 — Website Development and Digital Marketing in Mozambique",
    metaDesc:
      "Website development in Mozambique, web design and online stores. Agência360 delivers digital marketing, social media management, branding and logo design for businesses.",
    badge: "Digital agency in Maputo",
    /* The middle part goes inside <em>. */
    h1: ["Mozambique's Most ", "Awarded", " Digital Agency"],
    sub: "As one of Mozambique's leading digital marketing agencies, we launch your company's presence into the stratosphere.",
    cartaoTitulo: "What we do",
    cartaoEstado: "Available",
    sobreAlt: "The Agência360 team working on a digital project",
    sobreBadgeValor: "360°",
    sobreBadgeTexto: "Full service",
    sobreEyebrow: "About Us",
    sobreTitulo: "We Drive Your Digital Growth",
    sobreParagrafos: [
      "We help companies grow through results-driven digital strategies. We combine creativity, technology and marketing to build websites, brands and campaigns that increase visibility, attract customers and drive business growth.",
      "We work side by side with companies of every size, delivering tailored solutions in web development, digital marketing, SEO, branding and social media management.",
    ],
    sobreChecklist: [
      "Websites delivered in 5 to 15 working days",
      "Domain, hosting and e-mail set up by us",
      "Payment by M-Pesa, e-Mola, mKesh or bank transfer",
    ],
    servicosEyebrow: "Services",
    servicosTitulo: "Our Services",
    servicosIntro:
      "Digital marketing deserves to be treated as an essential growth tool for companies of every size — it lets any business reach a global audience with a single click.",
    faqTitulo: "Frequently Asked Questions (FAQ)",
  },

  /* --- About Us ----------------------------------------------------------- */
  sobre: {
    metaTitulo: "About Us | Agência360",
    metaDesc:
      "Meet Agência360: a team of professionals dedicated to building effective digital solutions for companies in Mozambique.",
    h1: "We Drive Your Digital Growth",
    eyebrow: "About Us",
    intro:
      "We help companies grow through results-driven digital strategies.",
    imagemAlt: "The Agência360 team",
    ideiasEyebrow: "Ideas",
    ideiasTitulo: "We bring your ideas to life",
    ideiasParagrafos: [
      "We turn ideas into real digital solutions, combining creativity, strategy and technology. Every project is built with a focus on results, innovation and quality, with careful execution at each stage.",
      "Our goal is to help your company grow, improve its digital presence and achieve better results through efficient, well-structured solutions.",
    ],
    valoresTitulo: "Our Values",
    valoresIntro:
      "Our approach rests on solid principles of quality, transparency and commitment to results. We believe in relationships of trust with our clients, built on clear communication, accountability and the consistent delivery of effective solutions.",
    valores: [
      [
        "Quality",
        "Every project is built with rigour and attention to detail, from the first sketch through to launch.",
      ],
      [
        "Transparency",
        "Timelines, prices and scope are agreed in writing before we start. No surprises halfway through.",
      ],
      [
        "Commitment",
        "We stay with the project after delivery. A website nobody maintains stops producing results.",
      ],
      [
        "Innovation",
        "Continuous improvement: we revisit how we work as tools and the market change.",
      ],
    ],
    equipaEyebrow: "Team",
    equipaTitulo: "Meet Our Team",
    equipaIntro:
      "Our team is made up of dedicated, creative professionals focused on results. We work collaboratively to build effective digital solutions, ensuring quality, innovation and attention to detail in every project.",
    servicosEyebrow: "Services",
    servicosTitulo: "What we do",
    servicosIntro:
      "Complete digital solutions for companies of every size.",
  },

  /* --- Services (hub) ------------------------------------------------------ */
  servicosHub: {
    metaTitulo: "Services | Agência360",
    metaDesc:
      "Complete digital solutions to help companies grow, strengthen brands and reach more customers online. Websites, online stores, branding, social media and more.",
    h1: "Complete Digital Solutions",
    eyebrow: "Our Services",
    intro:
      "Complete digital solutions to help companies grow, strengthen brands and reach more customers online.",
    blocoEyebrow: "Services",
    blocoTitulo: "What we do",
    blocoIntro:
      "Digital marketing deserves to be treated as an essential growth tool for companies of every size — it lets any business reach a global audience with a single click.",
  },

  /* --- Portfolio ----------------------------------------------------------- */
  portfolio: {
    metaTitulo: "Portfolio | Agência360",
    metaDesc:
      "Every project brings together strategy, creativity and technology to answer the unique needs of each of our clients.",
    h1: "Solutions We Have Built",
    eyebrow: "Our Work",
    intro:
      "Every project brings together strategy, creativity and technology to answer the unique needs of each of our clients.",
    aviso:
      "<strong>Placeholders to be replaced.</strong> The portfolio page on the original site is empty — no work is published there. These six cards exist only to give the grid its shape. Replace them with the real projects in <code>build/data.js</code> and <code>build/data.en.js</code> (the <code>portfolio</code> array) and build the site again.",
    imagemPorColocar: "Image to be added",
    ctaTexto: "Your project could be the next one on this list.",
  },

  /* --- Contact -------------------------------------------------------------- */
  contacto: {
    metaTitulo: "Contact | Agência360",
    metaDesc:
      "Have a project in mind? Talk to us and find out how we can help your company with tailored digital solutions.",
    h1: "Get in Touch With Us",
    eyebrow: "Contact",
    intro:
      "Have a project in mind? Talk to us and find out how we can help your company with tailored digital solutions.",
    conversaEyebrow: "Let's talk",
    conversaTitulo: "Tell us what you need",
    conversaTexto:
      "We are ready to hear your ideas and turn your project into real results. We focus on efficient digital solutions, clear communication and close follow-up at every stage of the process.",
    cartao: {
      email: "E-mail",
      telefone: "Phone",
      escritorio: "Office",
      horario: "Opening hours",
    },
    form: {
      nome: "Name *",
      nomePh: "Your name",
      empresa: "Company",
      empresaPh: "Company name",
      email: "E-mail *",
      emailPh: "name@company.co.mz",
      telefone: "Phone",
      telefonePh: "+258 ...",
      servico: "Service",
      seleccionar: "Select…",
      outro: "Other",
      mensagem: "Message *",
      mensagemPh: "Tell us the essentials: goal, deadline and expected budget.",
      enviar: "Send Message",
      nota: "The form opens WhatsApp with your request already written — no server in between, so no enquiry gets lost.",
    },
  },

  /* --- Legal pages ---------------------------------------------------------- */
  legalMetaTitulo: (titulo, nome) => `${titulo} | ${nome}`,
};
