/* =========================================================================
   Agência360 — the whole English site content lives in this file.
   `build.js` reads it and writes the HTML under /en/.

   It mirrors `data.js` key for key. Two differences:

   - `slug` is the English URL segment; `ref` is the Portuguese slug of the
     same page. `ref` is what pairs the two languages together, so the
     language switcher and the hreflang tags know where to point.
   - `icone`, `cor`, `destaque`, `mostrarProcesso` and `mostrarLanders` are
     structural, not editorial: keep them equal to `data.js` or the two
     languages drift apart visually.

   The texts are a translation of the Portuguese originals, including the
   fixes marked CORRIGIDO there (paragraphs pasted from the wrong page,
   lorem ipsum, a swapped FAQ question).
   ========================================================================= */

const site = {
  nome: "Agência360",
  dominio: "agencia360.co.mz",
  url: "https://agencia360.co.mz",
  descricao:
    "We specialise in website development, web design, online stores, digital marketing, social media management, branding and logo design for companies in Mozambique.",
  email: "info@agencia360.co.mz",
  telefone: "+258 86 661 0649",
  telefoneAlt: "+258 83 328 2000",
  telefoneHref: "+258866610649",
  whatsapp: "258866610649",
  morada: "Av. Kim Ill Sung, No: 520",
  cidade: "Maputo",
  pais: "Mozambique",
  instagram: "https://www.instagram.com/agencia360.mz/",
  grupo: "Part of the INterdata Group",
};

/* --- Services -----------------------------------------------------------
   `icone` names one of the SVGs defined in icones.js. `cor` is the class
   of the icon circle, keeping the per-service colours of the original.   */
const servicos = [
  {
    slug: "website-development-mozambique",
    ref: "criacao-de-websites-mocambique",
    nav: "Website Development",
    titulo: "Website Development",
    h1: "Website Development in Mozambique",
    metaTitulo: "Website Development in Mozambique | Professional Websites",
    metaDesc:
      "Website development in Mozambique for companies, professionals and small businesses. Fast, responsive, Google-ready websites. Ask for a quote.",
    curto:
      "Modern, responsive and optimised websites that strengthen your company's digital presence.",
    icone: "code",
    cor: "i-red",
    destaque: true,
    subtitulo: "Website development specialists in Mozambique",
    intro: [
      "Website development, web design, web pages, online stores, corporate portals and digital presence are some of the most searched-for terms among companies looking to stand out on the internet. Whatever the label, the goal is the same: to build a professional online presence able to attract customers and generate business opportunities.",
      "Agência360 puts a team specialised in web design, web development and digital marketing at your disposal to build modern, fast websites optimised for search engines. We develop bespoke solutions for each client, combining creativity, technology and strategy to deliver real results.",
    ],
    porqueTitulo: "Why invest in a professional website?",
    porque: [
      "A well-built website is not just an online presence — it is an active sales tool. We combine strategy, design and technology to make sure your site conveys credibility and turns visitors into customers.",
      "Having a website is no longer optional; it has become essential to doing business in Mozambique. Even if you rely on word of mouth or social media, your customers will look your company up online. If they cannot find you, they find your competitors.",
    ],
    listaTitulo: "Sectors We Serve in Mozambique",
    listaIntro:
      "We build websites for a wide range of sectors, helping companies strengthen their digital presence and attract more customers.",
    lista: [
      "Legal Services and Law Firms",
      "Medical Clinics and Healthcare",
      "Pharmacies and Laboratories",
      "Real Estate and Construction",
      "Tourism and Hospitality",
      "Restaurants and Catering",
      "Schools, Institutes and Vocational Training",
      "E-commerce and Digital Businesses",
      "Shops and Local Retail",
      "Transport and Logistics Companies",
      "NGOs and Social Projects",
    ],
    mostrarProcesso: true,
    mostrarLanders: true,
    faq: [
      [
        "How much does a website cost?",
        "The cost of a website in Mozambique depends on the type of project (corporate site, online store or landing page). On average, the price is driven by the features and the level of customisation.",
      ],
      [
        "How long does it take to develop a professional website?",
        "Usually between 5 and 15 working days. More complex projects, such as online stores or bespoke systems, can take longer.",
      ],
      [
        "Do you build websites in other provinces of Mozambique?",
        "Yes, we work with companies across the country, including Beira, Nampula and Pemba.",
      ],
      [
        "Will the website appear on Google automatically?",
        "The site is set up with basic SEO so Google can index it. Ranking well, however, depends on continuous optimisation and strategic content.",
      ],
      [
        "Do you build websites for small companies in Mozambique?",
        "Yes, we develop websites for small and medium-sized companies, adapted to the budget and objective of each business.",
      ],
      [
        "What is the difference between a simple website and an online store?",
        "A simple website presents the company and its services. An online store lets you sell products, take payments and manage orders automatically.",
      ],
      [
        "Do I need a domain and hosting before creating the site?",
        "Not necessarily. We can handle the full set-up of domain, hosting and professional e-mail.",
      ],
      [
        "Can I request changes after the website is finished?",
        "Yes, we offer support and maintenance, or access so the client can update content easily.",
      ],
    ],
  },

  {
    slug: "logo-design",
    ref: "criacao-de-logotipos",
    nav: "Logo Design",
    titulo: "Logo Design",
    h1: "Logo Design",
    metaTitulo: "Logo Design for Companies | Agência360",
    metaDesc:
      "Professional logo design and visual identity for companies in Mozambique. Exclusive logos delivered in vector files. Ask for a quote.",
    curto:
      "Unique, professional logos that represent the identity and values of your brand.",
    icone: "palette",
    cor: "i-slate",
    destaque: true,
    subtitulo: "The logo your brand deserves",
    intro: [
      "Logo design, visual identity, brand design, branding and corporate image are essential for companies that want to stand out in a competitive market. A professional logo is often the first contact between your brand and your customers, conveying credibility, trust and professionalism.",
      "Agência360 designs bespoke logos for companies in Mozambique, creating unique, memorable visual identities aligned with your business objectives. We combine creativity, strategy and design so your brand stands apart from the competition and communicates the right values to your audience.",
    ],
    porqueTitulo: "Why invest in a professional logo?",
    // CORRIGIDO (as in data.js): the original section carried text about
    // social media management, pasted from the wrong page. Rewritten.
    porque: [
      "The logo is the brand element that shows up in the most places: on the shopfront, on the invoice, on the business card, on the social media profile and in the browser tab. When it is weak or improvised, that wear shows in all of them at once.",
      "A well-drawn logo works at any scale, from a stamp to a billboard, and stays legible in black and white. That rigour is what separates a professional brand from a drawing made in a hurry.",
    ],
    beneficiosTitulo: "What's included",
    beneficiosIntro:
      "Our service is complete and adapted to the needs of each company.",
    beneficios: [
      [
        "Logo Design",
        "Development of unique, professional logos that capture the essence of your brand.",
      ],
      [
        "Visual Identity",
        "Definition of colours, typography, graphic styles and visual elements that keep all your communication consistent.",
      ],
      [
        "Marketing Materials",
        "Business cards, presentations, banners and social media content.",
      ],
      [
        "Social Media Design",
        "Templates and visual pieces optimised for Facebook and Instagram.",
      ],
      [
        "Rebranding",
        "Modernisation of existing brands to make them current, professional and competitive.",
      ],
      [
        "Flyers and Leaflets",
        "Professional flyer and leaflet design to promote products, services and special offers.",
      ],
    ],
    faq: [
      [
        "What does the logo design service include?",
        "It includes the development of a unique visual identity for your brand, based on your positioning, target audience and sector. The process covers research, creative concept, logo design and delivery of the final files in formats suited to digital use and print.",
      ],
      [
        "How long does it take to design a logo?",
        "It varies with the complexity of the project, but usually takes between a few days and a week. That period covers research, concept creation, revisions and adjustments up to the approved final version.",
      ],
      [
        "Can I request changes to the logo?",
        "Yes. The process includes revision rounds where the client can ask for adjustments to the design, until the result matches the brand's identity.",
      ],
      [
        "In which formats do I receive the final logo?",
        "In professional formats such as PNG, JPG and PDF, plus vector versions (AI, SVG or EPS), so it can be used on social media, websites, business cards and printed materials without any loss of quality.",
      ],
      [
        "Do you only design the logo, or the visual identity too?",
        "Beyond the logo, we also develop a full visual identity, including colour palette, typography and graphic elements that keep every brand material consistent.",
      ],
      [
        "How many logo proposals are presented?",
        "Different initial proposals are usually presented, based on the client's brief. Once a direction is chosen, it is refined until the final version.",
      ],
      [
        "Is the logo exclusive?",
        "Yes. Every logo is exclusive and developed specifically for each client, guaranteeing originality and ruling out any kind of copy or reuse.",
      ],
      [
        "Do I need a finished idea before asking for a logo?",
        "No. Just give us information about your business, target audience and general preferences. The design team develops the creative concept from there.",
      ],
      [
        "Do you also rebrand older logos?",
        "Yes. Rebranding means updating or redrawing existing logos to make them more modern, professional and aligned with today's market.",
      ],
      [
        "Do you design logos for small companies?",
        "Yes. A good logo builds trust, makes the brand easier to recognise and helps attract customers. Even companies at an early stage benefit from a simple, modern, memorable design.",
      ],
    ],
  },

  {
    slug: "online-stores",
    ref: "criacao-de-lojas-online",
    nav: "Online Store Development",
    titulo: "Online Store Development",
    h1: "Online Store Development",
    metaTitulo: "Online Store Development | Professional E-commerce in Mozambique",
    metaDesc:
      "Online store and e-commerce development in Mozambique. Secure, fast, optimised platforms with product, order and payment management.",
    curto:
      "Complete online stores to sell products and grow your business on the internet.",
    icone: "store",
    cor: "i-purple",
    destaque: true,
    subtitulo: "E-commerce built to grow",
    intro: [
      "Online stores, e-commerce, electronic commerce, internet sales and virtual shops are increasingly sought after by companies looking to expand their business. An online store lets you reach more customers, increase sales and keep your products available 24 hours a day, anywhere.",
      "Agência360 builds professional online stores in Mozambique — secure, fast and optimised to deliver the best possible shopping experience. We create tailored solutions with product, category and order management, plus integration with payment methods.",
    ],
    porqueTitulo: "Why invest in an online store?",
    porque: [
      "An online store is far more than a digital catalogue. It is a sales tool that automates processes, increases your brand's visibility and generates revenue continuously. With a modern, optimised platform, your company can sell to customers in Maputo, across the country and even internationally.",
      "We build online stores focused on performance, security and conversion, helping companies turn visitors into customers.",
    ],
    beneficiosTitulo: "Benefits of an Online Store",
    beneficios: [
      [
        "Sales 24 hours a day",
        "An online store keeps your business running continuously, allowing sales at any hour, even outside business hours.",
      ],
      [
        "Wider customer reach",
        "Your company can reach customers in different cities and regions, significantly increasing your sales potential.",
      ],
      [
        "More sales and growth",
        "A well-structured store simplifies the buying process and improves the customer experience, which feeds directly into higher sales.",
      ],
      [
        "Simple product management",
        "Add products, update prices and manage orders easily and in an organised way, with no advanced technical knowledge.",
      ],
    ],
    faq: [
      [
        "What does online store development involve?",
        "It means building an e-commerce platform that lets you sell products or services over the internet. It covers the catalogue structure, payment system, order management and the customer's buying experience.",
      ],
      [
        "Why does my company need an online store?",
        "It lets you sell 24 hours a day, widen the reach of your business and depend less on physical shops. In markets like Mozambique, it helps companies expand into other cities in a scalable way.",
      ],
      [
        "What features can it have?",
        "Shopping cart, online payments, stock management, product categories, search filters, customer accounts and integration with local and international payment methods.",
      ],
      [
        "Can online payments be integrated?",
        "Yes. Cards, bank transfers and local solutions such as e-Mola or M-Pesa can be integrated, depending on availability and technical requirements.",
      ],
      [
        "Does the online store work on a mobile phone?",
        "Yes. Every store is responsive, ensuring a fast, intuitive shopping experience on smartphones, tablets and computers.",
      ],
      [
        "How long does it take to build an online store?",
        "It depends on the complexity of the project, the number of products and the features required. On average, between a few days and a few weeks.",
      ],
      [
        "Can I manage the products myself?",
        "Yes. The stores are built with simple management systems, letting you add, edit or remove products and handle orders without technical knowledge.",
      ],
      [
        "Can I connect the store to social media?",
        "Yes. It can be integrated with Facebook, Instagram and other platforms to promote products and drive traffic to the site.",
      ],
      [
        "Is the online store secure?",
        "Yes. The stores are built with security protocols such as SSL and sound data-protection practices, keeping transactions and customer data safe.",
      ],
      [
        "Can the store grow with my business?",
        "Yes. The structure is scalable, so new products, categories and features can be added as the business grows.",
      ],
    ],
  },

  {
    slug: "social-media-management",
    ref: "gestao-de-redes-sociais",
    nav: "Social Media Management",
    titulo: "Social Media Management",
    h1: "Social Media Management",
    metaTitulo:
      "Social Media Management in Mozambique | Facebook, Instagram and TikTok",
    metaDesc:
      "Social media management services in Mozambique. We create professional content for Facebook, Instagram, TikTok and LinkedIn, helping companies attract customers.",
    curto:
      "Strategic, creative content to increase your brand's reach and engagement.",
    icone: "share-alt",
    cor: "i-cyan",
    destaque: true,
    subtitulo: "A digital presence built on strategy, not luck",
    intro: [
      "Social media management, digital marketing, content creation, Facebook, Instagram, TikTok and LinkedIn are among the most important tools for companies that want to increase their visibility online and attract new customers.",
      "Agência360 puts a team specialised in social media management in Mozambique at your disposal, developing tailored strategies to increase your company's reach, engagement and credibility. We create professional content, plan campaigns and track the performance of your platforms.",
    ],
    porqueTitulo: "Why invest in professional social media management?",
    porque: [
      "Social media is far more than a communication channel. Managed strategically, it becomes a powerful tool to attract customers, strengthen brand reputation and increase sales.",
      "Through relevant content, targeted campaigns and continuous monitoring, we help your company stand out from the competition and build an active community around your brand.",
    ],
    beneficiosTitulo: "Benefits of Social Media Management",
    beneficios: [
      [
        "Greater brand visibility",
        "Professional management increases your company's presence on digital platforms, making the brand better known and easier for the right audience to find.",
      ],
      [
        "New customer generation",
        "With strategic content and well-targeted campaigns, social media starts attracting potential customers genuinely interested in your products or services.",
      ],
      [
        "Stronger credibility",
        "A consistent, professional presence conveys trust, improving the company's image and how the public perceives the brand.",
      ],
      [
        "More sales and results",
        "With strategy, content and well-structured ads, social media becomes a direct channel for generating sales opportunities.",
      ],
    ],
    faq: [
      [
        "What does social media management include?",
        "Strategic planning, content creation, post scheduling, day-to-day account management and performance analysis, on platforms such as Facebook, Instagram, TikTok and LinkedIn.",
      ],
      [
        "Which social networks do you manage?",
        "The main ones in the market today: Facebook, Instagram, LinkedIn and TikTok. The choice depends on the type of business, the target audience and the company's objectives.",
      ],
      [
        "How often are posts published?",
        "It varies with the plan agreed and the strategy defined. It can mean weekly or daily posts, always based on a structured content calendar.",
      ],
      [
        "Does the service include visual content?",
        "Yes. It includes designs for posts, stories and banners, plus simple video content when needed — always based on the brand's visual identity.",
      ],
      [
        "Do you run paid ads?",
        "Yes. We manage campaigns on Facebook Ads, Instagram Ads and other platforms. The ad spend is separate from the management fee and is set according to the campaign's objectives.",
      ],
      [
        "How long does it take to see results?",
        "Engagement, reach and interaction show up in the first few weeks. Sales and lead generation depend on the consistency of the strategy, the advertising budget and the maturity of your digital presence.",
      ],
      [
        "Do I need to provide content?",
        "We can work either fully or collaboratively. In many cases the team creates all the content from scratch; we can also work material supplied by the client into the plan.",
      ],
      [
        "Can I cancel the service at any time?",
        "It depends on the plan agreed at the start. We usually work with monthly or quarterly plans, which allows flexibility within the agreed terms.",
      ],
      [
        "Do you handle strategy, or only posting?",
        "The service includes content strategy development, target-audience analysis and monthly planning. It is not just about publishing, but about building a structured, measurable approach.",
      ],
    ],
  },

  {
    slug: "professional-email",
    ref: "criacao-de-e-mail-profissional",
    nav: "Professional E-mail Setup",
    titulo: "Corporate E-mail",
    h1: "Professional E-mail Setup",
    metaTitulo: "Professional E-mail Setup | Corporate E-mail for Companies",
    metaDesc:
      "Creation and setup of professional e-mail on your company's domain in Mozambique. Secure accounts, reachable from any device.",
    curto:
      "Professional e-mail addresses on your company domain, to convey trust and credibility.",
    icone: "envelope",
    cor: "i-yellow",
    destaque: true,
    subtitulo: "The address says a lot before the message is read",
    intro: [
      "Professional e-mail, corporate e-mail, business electronic mail and e-mail accounts on your own domain are essential for companies that want to convey trust and professionalism. Using a personalised address, such as name@yourcompany.co.mz, reinforces your brand's credibility.",
      "Agência360 provides professional e-mail creation and setup for companies in Mozambique. We configure secure corporate accounts, reachable from computers and mobile devices.",
    ],
    porqueTitulo: "Why invest in corporate e-mail?",
    porque: [
      "A corporate e-mail address projects a more professional image than free services and increases customers' trust in your company. It also allows better organisation of communication, greater data security and a stronger brand identity in every business interaction.",
    ],
    beneficiosTitulo: "Benefits of Professional E-mail",
    beneficios: [
      [
        "More professionalism",
        "An e-mail address on your company's domain, such as contact@yourcompany.co.mz, projects a more professional image and increases the trust of customers and partners.",
      ],
      [
        "Greater credibility",
        "Customers tend to trust companies that use professional e-mail more than those on free addresses. This strengthens the brand's reputation.",
      ],
      [
        "More security",
        "Corporate e-mail services include protection against spam, phishing and unauthorised access.",
      ],
      [
        "A stronger brand",
        "Every message sent on the company domain helps reinforce the brand's identity and the recognition of the business.",
      ],
    ],
    faq: [
      [
        "What is a professional e-mail address?",
        "A personalised address on your company's domain, such as contact@yourcompany.co.mz. It conveys more credibility and trust than a free address.",
      ],
      [
        "How is it different from a free e-mail address?",
        "Free ones use third-party domains, such as Gmail or Outlook. A professional e-mail uses your company's domain, which looks more professional and gives you more control.",
      ],
      [
        "Can I access it on my phone?",
        "Yes. It can be set up on smartphones, tablets and computers, giving you access to your messages at any time.",
      ],
      [
        "How many accounts can I create?",
        "It depends on the plan. You can create different addresses for departments, staff or specific roles.",
      ],
      [
        "Is it secure?",
        "Yes. It includes security features, spam protection, authentication and other measures to protect the company's communications.",
      ],
      [
        "Can I use Outlook or Gmail?",
        "Yes. It can be set up in Outlook, Gmail, Apple Mail and other clients compatible with the standard protocols.",
      ],
      [
        "Can e-mails be migrated from another provider?",
        "Yes. In most cases messages, contacts and settings can be migrated without losing anything.",
      ],
      [
        "How long does the setup take?",
        "It is usually quick and can be finished within a few hours of the domain and hosting service being activated.",
      ],
      [
        "Can I create e-mail addresses for different departments?",
        "Yes: sales@, support@, finance@ and others, which makes business communication easier to organise.",
      ],
    ],
  },

  {
    slug: "branding-and-graphic-design",
    ref: "branding-e-design-grafico",
    nav: "Branding and Graphic Design",
    titulo: "Branding and Graphic Design",
    h1: "Branding and Graphic Design",
    metaTitulo: "Branding and Graphic Design Services in Mozambique",
    metaDesc:
      "Branding and graphic design for companies in Mozambique. Consistent, modern, strategic visual identities aligned with your business objectives.",
    curto:
      "Visual identity and graphic materials to build a strong, professional brand.",
    icone: "pencil-alt",
    cor: "i-teal",
    destaque: true,
    subtitulo: "We turn brands into strong, memorable identities",
    intro: [
      "Branding and graphic design are essential for any company that wants to stand out in a competitive market and build a solid professional presence. Far more than a logo, branding defines how your brand is perceived, communicated and remembered by the public.",
      "We create consistent, modern, strategic visual identities, aligned with your business objectives and with how your target audience behaves.",
    ],
    porqueTitulo: "What are Branding and Graphic Design?",
    porque: [
      "Branding is the process of building a brand's identity, including visual elements, communication and positioning. Graphic design is the visual side of that identity, responsible for conveying the brand's message clearly and with impact.",
      "Together they create a coherent visual presence that increases a company's credibility and recognition. In markets like Mozambique, where many companies still have no structured visual identity, branding becomes a decisive competitive advantage.",
    ],
    listaTitulo: "Why branding matters for your company",
    lista: [
      "Build a professional, consistent identity",
      "Increase brand recognition in the market",
      "Earn more trust from customers",
      "Stand apart from the competition",
      "Improve visual communication across every channel",
    ],
    beneficiosTitulo: "What's included",
    beneficiosIntro:
      "Our service is complete and adapted to the needs of each company.",
    beneficios: [
      [
        "Logo Design",
        "Development of unique, professional logos that capture the essence of your brand.",
      ],
      [
        "Visual Identity",
        "Definition of colours, typography, graphic styles and visual elements that keep all your communication consistent.",
      ],
      [
        "Marketing Materials",
        "Business cards, presentations, banners and social media content.",
      ],
      [
        "Social Media Design",
        "Templates and visual pieces optimised for Facebook and Instagram.",
      ],
      [
        "Rebranding",
        "Modernisation of existing brands to make them current, professional and competitive.",
      ],
      [
        "Flyers and Leaflets",
        "Professional flyer and leaflet design to promote products, services and special offers.",
      ],
    ],
    faq: [
      [
        "What is branding and why does it matter?",
        "Branding is the process of building and managing a brand's identity — visual elements, communication, positioning and public perception. Strong branding sets a company apart from its competitors and increases credibility.",
      ],
      [
        "What is the difference between branding and graphic design?",
        "Branding defines the brand's strategy and identity; graphic design turns that strategy into visual elements. The two work together to create a professional, consistent image.",
      ],
      [
        "What does a branding project include?",
        "It can include logo design, visual identity, colour palette, typography, a brand manual, marketing materials and communication guidelines.",
      ],
      [
        "How long does it take to develop a visual identity?",
        "It varies with the complexity of the project. The process covers research, concept creation, visual development, revisions and delivery of the final files.",
      ],
      [
        "Can I request changes during the process?",
        "Yes. The process includes revision rounds so the client can review the proposals and ask for adjustments until the result is right.",
      ],
      [
        "Will the logo be exclusive to my company?",
        "Yes. Every logo and visual element is developed bespoke, guaranteeing originality and exclusivity.",
      ],
      [
        "Do you rebrand existing brands?",
        "Yes. It is ideal for companies looking to modernise their visual identity, update their positioning or adapt to new market demands.",
      ],
      [
        "What graphic materials can be produced?",
        "Business cards, flyers, leaflets, brochures, banners, corporate presentations, event materials and social media content.",
      ],
      [
        "Does branding help increase sales?",
        "Yes. A strong brand shapes how the public perceives you, builds more trust and increases the company's ability to attract and convert customers.",
      ],
    ],
  },

  {
    slug: "web-hosting",
    ref: "hospedagem-de-sites",
    nav: "Web Hosting",
    titulo: "Web Hosting",
    h1: "Web Hosting in Mozambique",
    metaTitulo: "Web Hosting in Mozambique | Fast and Secure",
    metaDesc:
      "Web hosting in Mozambique with performance, security and technical support. Plans from 850 MT/month, with free SSL and unlimited traffic.",
    curto:
      "Fast, secure hosting with free SSL, unlimited e-mail accounts and technical support.",
    icone: "server",
    cor: "i-blue",
    subtitulo: "Fast, secure, reliable hosting for your website",
    intro: [
      "Web hosting, website hosting, hosting in Mozambique and server services are essential to keeping any website or online store running properly on the internet.",
      "We offer hosting solutions built for companies, entrepreneurs, organisations and professionals who need performance, security and specialist technical support.",
    ],
    porqueTitulo: "What is web hosting?",
    porque: [
      "Hosting is the service that stores your website's files, databases and content on servers connected to the internet. Without hosting, your site cannot be reached by users.",
      "Good hosting directly affects a website's speed, stability, security and search engine ranking. We work with modern infrastructure, responsive support and a control panel that is simple to manage.",
    ],
    precos: {
      titulo: "Prices to suit companies of every size",
      intro:
        "Our plans adapt to different needs and budgets, from small projects through to corporate websites and online stores.",
      planos: [
        {
          nome: "Basic",
          preco: "850MT",
          periodo: "Monthly",
          itens: [
            "1 Website",
            "Storage: 10GB",
            "Unlimited Traffic",
            "Unlimited E-mail Accounts",
            "Free SSL Certificate",
          ],
        },
        {
          nome: "Premium",
          preco: "1500MT",
          periodo: "Monthly",
          destaque: true,
          itens: [
            "6 Websites",
            "Storage: 20GB",
            "Unlimited Traffic",
            "Unlimited E-mail Accounts",
            "Free SSL Certificate",
          ],
        },
        {
          nome: "Enterprise",
          preco: "3000MT",
          periodo: "Monthly",
          itens: [
            "Unlimited Websites",
            "Storage: 30GB",
            "Unlimited Traffic",
            "Unlimited E-mail Accounts",
            "Free SSL Certificate",
          ],
        },
      ],
    },
    beneficiosTitulo: "Benefits of Our Hosting",
    beneficios: [
      [
        "High performance",
        "Our servers are configured for fast loading times and smooth browsing.",
      ],
      [
        "Advanced security",
        "Protection against malware, attacks and unauthorised access, keeping your data safe.",
      ],
      [
        "Free SSL certificate",
        "Every plan includes SSL, guaranteeing secure connections and increasing visitor trust.",
      ],
      [
        "Specialist technical support",
        "Our team helps with setup, migration and any questions relating to your hosting.",
      ],
    ],
    faq: [
      [
        "What is web hosting?",
        "It is the service that stores all of a website's files on online servers, making it reachable on the internet 24 hours a day.",
      ],
      [
        "Why does it matter for my business?",
        "Good hosting guarantees speed, stability and security. That directly affects the user experience and your ranking on Google.",
      ],
      [
        "What types of website can be hosted?",
        "Corporate and institutional websites, online stores, blogs, news portals, education platforms and websites for hotels, estate agents, lawyers and clinics.",
      ],
      [
        "Does it work for online stores?",
        "Yes. The hosting is optimised to support high-performance online stores, letting you manage products, payments and traffic without compromising speed.",
      ],
      [
        "Can I use this hosting for client websites?",
        "Yes. It is ideal for agencies and freelancers managing several websites, with the flexibility to handle different projects.",
      ],
      [
        "Can I migrate my current site?",
        "Yes. Your website can be transferred from another provider safely, without data loss or prolonged downtime.",
      ],
      [
        "Is technical support included?",
        "Yes. We provide support for setup, maintenance and troubleshooting related to your website.",
      ],
      [
        "Are the websites secure?",
        "Yes. The infrastructure includes attack protection, SSL certificates and regular backups.",
      ],
    ],
  },

  {
    slug: "corporate-video-production",
    ref: "producao-videos-institucionais-mocambique",
    nav: "Corporate Video Production",
    titulo: "Video Production",
    h1: "Corporate Video Production in Mozambique",
    metaTitulo: "Corporate Video Production in Mozambique | Company Videos",
    metaDesc:
      "Corporate video production in Mozambique for companies. Institutional, promotional and professional audiovisual content that strengthens your brand.",
    curto:
      "Institutional, corporate and promotional videos that raise your organisation's profile.",
    icone: "bullhorn",
    cor: "i-slate",
    subtitulo: "Your company told in picture and sound",
    intro: [
      "A corporate video is one of the most effective ways to present your company, strengthen your brand and convey credibility to customers, partners and investors. At Agência360 we produce high-quality videos that bring out the essence of your business.",
      "Whether to introduce the company, promote products or services, document projects or reinforce internal communication, we develop bespoke audiovisual content that makes an impact.",
    ],
    porqueTitulo: "Why invest in a corporate video?",
    porque: [
      "Today, most customers want to get to know a company before doing business with it. A professional video conveys trust and professionalism, and lets you explain what sets you apart quickly and engagingly.",
    ],
    listaTitulo: "With a corporate video you can",
    lista: [
      "Strengthen your company's credibility",
      "Increase brand recognition",
      "Present products and services professionally",
      "Support sales pitches and business proposals",
      "Attract new customers and investors",
    ],
    beneficiosTitulo: "Our audiovisual production services",
    beneficiosIntro:
      "We produce videos adapted to the needs of each organisation.",
    beneficios: [
      [
        "Institutional Videos",
        "Present your company's history, mission, vision, team and values through a professional video.",
      ],
      [
        "Corporate Videos",
        "Videos for business communication, internal presentations, corporate events and partner communication.",
      ],
      [
        "Promotional Videos",
        "Promote products, services or campaigns with creative content that widens your brand's reach.",
      ],
      [
        "Event Coverage",
        "We film conferences, openings, workshops, product launches, trade fairs and corporate events.",
      ],
      [
        "Customer Testimonials",
        "Turn your customers' satisfaction into a sales tool through real testimonials.",
      ],
      [
        "Social Media Content",
        "Short videos optimised for Facebook, Instagram, TikTok, LinkedIn and YouTube.",
      ],
      [
        "Explainer Animations",
        "Bespoke animations to explain your products, services or processes.",
      ],
      [
        "Drone Video and Photography",
        "Aerial footage for properties, events, construction sites and promotional videos.",
      ],
      [
        "Editing and Post-production",
        "Transitions, colour grading, sound design, motion graphics and animation for a flawless final result.",
      ],
    ],
    faq: [
      [
        "How much does a corporate video cost?",
        "It depends on the length, number of filming days, location, equipment needed and level of editing. Ask us for a tailored quote.",
      ],
      [
        "How long does production take?",
        "Usually between 5 and 15 working days, depending on the complexity of the project.",
      ],
      [
        "Can the video be used on social media?",
        "Yes. We deliver versions optimised for websites, Facebook, Instagram, LinkedIn, TikTok and YouTube.",
      ],
      [
        "Do you work outside Maputo?",
        "Yes. We provide audiovisual production services across the whole of Mozambique.",
      ],
    ],
  },
];

/* --- Local payment methods ----------------------------------------------
   The original site only mentions this buried in an FAQ answer on the
   online store page. In Mozambique it is a serious selling point — and the
   first thing anyone selling online asks about. So it stays in plain view. */
const pagamentos = ["M-Pesa", "e-Mola", "mKesh", "Card", "Bank transfer"];

/* --- Blog articles linked from each service ------------------------------
   Keyed by the ENGLISH slug, because build.js looks the service up by the
   slug of the language it is generating.

   The blog itself is still on WordPress and still in Portuguese — the
   "Related reading" label in `textos.en.js` says so, so nobody clicks
   through expecting English.                                              */
const artigosPorServico = {
  "website-development-mozambique": {
    titulo: "How much does a website cost in Mozambique?",
    url: "https://agencia360.co.mz/websites/quanto-custa-criar-um-website-em-mocambique/",
  },
  "logo-design": {
    titulo: "Why the logo matters for a brand's success",
    url: "https://agencia360.co.mz/branding/importancia-do-logotipo-para-o-sucesso-da-marca/",
  },
  "online-stores": {
    titulo: "How a website can increase your company's sales",
    url: "https://agencia360.co.mz/websites/como-um-website-pode-aumentar-as-vendas-da-sua-empresa/",
  },
  "social-media-management": {
    titulo: "Social media management for companies",
    url: "https://agencia360.co.mz/redes-sociais/gestao-de-redes-sociais-para-empresas/",
  },
  "professional-email": {
    titulo: "Why register a .co.mz domain",
    url: "https://agencia360.co.mz/dominio/porque-registar-dominio-co-mz/",
  },
  "branding-and-graphic-design": {
    titulo: "How to build a strong brand",
    url: "https://agencia360.co.mz/google-ads/como-criar-uma-marca-forte/",
  },
  "web-hosting": {
    titulo: "How website hosting works",
    url: "https://agencia360.co.mz/hospedagem-web/como-funciona-o-alojamento-de-websites/",
  },
  // Video production does not have a blog article yet.
};

/* --- Steps shared by the website pages --------------------------------- */
const processo = [
  [
    "Consultation and Alignment",
    "We start by understanding your business, objectives, target audience and challenges. That lets us set the right direction for the project.",
  ],
  [
    "Planning and Strategy",
    "We develop a tailored strategy, covering site structure, user experience and the SEO groundwork.",
  ],
  [
    "Design and Development",
    "We build modern, responsive, conversion-focused websites, adapted to every device.",
  ],
  [
    "Review and Changes",
    "Once development is done, our team shares the website with the client for a collaborative review stage.",
  ],
  [
    "Testing and Launch",
    "Before launch, we test performance, speed, mobile compatibility and the user experience.",
  ],
  [
    "Ongoing Support",
    "We provide technical support, maintenance and guidance to keep your website secure.",
  ],
];

/* --- Sector pages (under /en/services/website-development-mozambique/) -- */
const landers = [
  {
    slug: "websites-for-lawyers",
    ref: "websites-para-advogados",
    nav: "Websites For Lawyers",
    curto: "Built to present legal services and win new clients.",
    h1: "Professional Websites for Lawyers and Law Firms",
    kicker: "Looking to attract more clients to your law firm?",
    metaTitulo: "Websites For Lawyers in Mozambique | Agência360",
    metaDesc:
      "Websites for lawyers, law firms and legal consultants in Mozambique. Fast, credible sites optimised for Google.",
    intro: [
      "At Agência360 we build websites for lawyers, law firms, legal consultants and partnerships in Mozambique.",
      "We create modern, fast websites optimised for Google, helping legal professionals strengthen their credibility, present their services and win new clients online.",
    ],
    porqueTitulo: "Why does a lawyer need a professional website?",
    porque: [
      "These days, many individuals and companies search for legal services online before choosing a lawyer.",
      "A professional website lets you present your experience, practice areas, legal team and contact details, conveying trust to potential clients from the very first moment. Without one, you may be losing opportunities to competitors with a stronger digital presence.",
    ],
    listaTitulo: "Practice areas the website can promote",
    lista: [
      "Civil Law",
      "Commercial Law",
      "Employment Law",
      "Corporate Law",
      "Property Law",
      "Tax Law",
      "Family Law",
      "Criminal Law",
      "Administrative Law",
      "Arbitration and Mediation",
      "Debt Recovery",
      "Legal Consultancy",
    ],
    faq: [
      [
        "How much does a website for a lawyer cost in Mozambique?",
        "The cost varies with the features, the number of pages and the level of customisation. Each project is assessed individually so we can put forward a proposal that suits the firm.",
      ],
      [
        "How long does it take to develop a legal website?",
        "The average is between 5 and 15 working days, depending on the complexity of the project and how quickly the content is available.",
      ],
      [
        "Does a website really help win clients?",
        "Yes. It increases the lawyer's credibility and lets potential clients find the firm on Google and get in touch directly.",
      ],
      [
        "Can my firm appear on Google?",
        "Yes, the website is built with sound SEO practices to help indexing and improve visibility in search results.",
      ],
      [
        "Is it possible to reach the first page of Google?",
        "Ranking can be improved with SEO, but no first position can be guaranteed — it depends on the competition and on several external factors.",
      ],
      [
        "Is the website compatible with mobile phones?",
        "Yes. Every website is responsive and works on phones, tablets and computers.",
      ],
      [
        "Can I include practice areas on the website?",
        "Yes. We create pages for different areas such as civil, employment, commercial, criminal and corporate law, among other specialities.",
      ],
      [
        "Does the website allow direct contact with clients?",
        "Yes. We integrate contact forms, WhatsApp and e-mail to make getting in touch easy.",
      ],
    ],
  },

  {
    slug: "websites-for-clinics",
    ref: "websites-para-clinicas",
    nav: "Websites For Clinics",
    curto: "Built for appointment handling and promoting medical services.",
    h1: "Websites For Clinics, Hospitals and Medical Practices",
    kicker: "Looking to attract more patients to your clinic?",
    metaTitulo: "Websites for Medical Clinics and Health Centres",
    metaDesc:
      "Websites for clinics, hospitals, practices and laboratories in Mozambique. Increase your institution's credibility and make booking appointments easier.",
    intro: [
      "At Agência360 we build websites for clinics, hospitals, medical practices, laboratories, physiotherapy centres, dental clinics, ophthalmology, gynaecology, paediatrics, dermatology, psychology, nutrition, psychiatry, veterinary practices and other healthcare providers in Mozambique.",
      "We create professional websites that help increase your institution's credibility, improve communication with patients and strengthen your presence online.",
    ],
    porqueTitulo: "Why invest in a website for your clinic?",
    porque: [
      "Today, most people look for information about healthcare services online before booking an appointment. A professional website lets potential patients find your clinic on Google, learn about your services and get in touch quickly.",
      "Before development starts, we analyse your business and your objectives. We structure the website to highlight the most important services, improve the user experience and increase the likelihood of new bookings.",
    ],
    beneficios: [
      [
        "Build your patients' trust",
        "By presenting your experience, medical team, specialities, facilities, insurance agreements and payment methods, you are building trust before the first contact even happens.",
      ],
      [
        "Adapted to any device",
        "Your patients can check services, opening hours, contacts and the clinic's location on a phone, tablet or computer.",
      ],
    ],
    listaTitulo: "Types of clinic we build websites for",
    lista: [
      "Private Clinics",
      "Hospitals",
      "Medical Practices",
      "Dental Clinics",
      "Physiotherapy Centres",
      "Clinical Analysis Laboratories",
      "Ophthalmology Clinics",
      "Gynaecology Clinics",
      "Paediatric Clinics",
      "Dermatology Clinics",
      "Psychology Centres",
      "Nutrition Clinics",
      "Veterinary Clinics",
      "Diagnostic Centres",
    ],
    faq: [
      [
        "How much does a website for a clinic cost in Mozambique?",
        "It depends on the features needed, such as appointment booking, WhatsApp integration, doctor profiles, a health blog and SEO optimisation.",
      ],
      [
        "How long does it take?",
        "The average is between 5 and 15 working days, depending on the complexity of the project and how quickly the content is available.",
      ],
      [
        "Will my clinic's website appear on Google?",
        "Yes. Every website is built with sound SEO practices to help indexing and ranking.",
      ],
      [
        "Can my clinic reach the first position on Google?",
        "No serious company can guarantee the first position — results depend on the competition, the quality of the content and continuous SEO. We put strategies in place to increase visibility significantly.",
      ],
      [
        "What is SEO for clinics?",
        "It is the set of techniques used to improve a website's ranking in Google's results, helping potential patients find your clinic.",
      ],
      [
        "Can appointments be booked through the website?",
        "Yes. We can integrate booking forms, contact requests and a direct link to the clinic's WhatsApp.",
      ],
      [
        "Can the website be updated later?",
        "Yes. It can be updated with new content, services, doctors, articles and clinic information.",
      ],
    ],
  },

  {
    slug: "websites-for-restaurants",
    ref: "websites-para-restaurantes",
    nav: "Websites for Restaurants",
    curto: "Digital menu, bookings and location for restaurants and cafés.",
    h1: "Websites For Restaurants, Cafés and Catering Services",
    kicker: "Want to attract more customers to your restaurant?",
    metaTitulo: "Websites for Restaurants in Mozambique | Agência360",
    metaDesc:
      "Websites for restaurants, cafés, bars and catering in Mozambique. Digital menu, online bookings and WhatsApp integration.",
    intro: [
      "At Agência360 we build websites for restaurants, cafés, bars, patisseries and catering services in Mozambique.",
      "We create digital solutions focused on increasing your business's visibility, making orders and bookings easier and improving your customers' experience online.",
    ],
    porqueTitulo: "Why does a restaurant need a professional website?",
    porque: [
      "These days, many customers look restaurants up online before deciding where to eat. A professional website helps your restaurant show up in those searches and convey trust before the visit even happens.",
      "It lets you present the menu, opening hours, location and atmosphere clearly and professionally. It also reduces your reliance on social media and third-party platforms alone.",
    ],
    listaTitulo: "What the website can include",
    lista: [
      "Presentation of the restaurant and its style of cooking",
      "An up-to-date digital menu with dishes and prices",
      "Image gallery of the space and the dishes",
      "Location with an embedded map",
      "Opening hours",
      "WhatsApp integration for orders or bookings",
      "Online booking system",
      "A section for special offers or events",
      "Search engine optimisation",
    ],
    faq: [
      [
        "How much does a restaurant website cost in Mozambique?",
        "The cost varies with the features, the number of pages and the level of customisation. Each project is assessed individually.",
      ],
      [
        "How long does it take?",
        "The average is between 5 and 15 working days, depending on the complexity of the project and how quickly the content is available.",
      ],
      [
        "Does a website really help attract more customers?",
        "Yes. It increases the restaurant's visibility on Google, makes it easier for new customers to find you and improves bookings and visits.",
      ],
      [
        "Can my restaurant appear on Google?",
        "Yes. The website is optimised with sound SEO practices to help indexing and improve visibility in restaurant-related searches.",
      ],
      [
        "Is it possible to reach the first page of Google?",
        "Ranking can be improved with SEO, but no first position can be guaranteed — it depends on the competition, the location and a continuous strategy.",
      ],
      [
        "Can I add the menu and update it later?",
        "Yes. The website can be updated with new dishes, prices, special offers and menu changes whenever needed.",
      ],
      // CORRIGIDO (as in data.js): the original had "Can I add and manage
      // properties on the website?" here — an estate agency question,
      // pasted in by mistake.
      [
        "Can online bookings or orders be integrated?",
        "Yes. We can integrate booking systems, order forms and a direct WhatsApp link to make contact with customers easier.",
      ],
    ],
  },

  {
    slug: "websites-for-hotels",
    ref: "websites-para-hoteis",
    nav: "Websites for Hotels",
    curto: "Direct bookings for hotels, lodges and guest accommodation.",
    h1: "Website Development for Hotels",
    kicker: "Increase direct bookings and put your hotel in front of guests",
    metaTitulo: "Websites for Hotels in Mozambique | Agência360",
    metaDesc:
      "Websites for hotels, lodges, resorts and guest accommodation in Mozambique. Increase direct bookings and cut third-party platform commissions.",
    intro: [
      "We build websites for hotels and tourism businesses in Mozambique, designed to increase visibility online, generate direct bookings and convey trust to potential guests.",
      "We create digital solutions for hotels, lodges, resorts, guest houses, tourist apartments, local accommodation, tour operators and businesses across the hospitality sector.",
    ],
    porqueTitulo: "Why invest in a website for your hotel?",
    porque: [
      "Many owners rely exclusively on online booking platforms. Important as those are, they charge high commissions and limit direct contact with guests.",
      "With a website of your own, your hotel gains independence, increases brand credibility and creates a direct channel for bookings with no intermediary. Even when they find a hotel on Booking, many travellers look up the official website to confirm the property is credible.",
    ],
    listaTitulo: "What the website can include",
    lista: [
      "Online booking system",
      "Professional photo gallery",
      "Presentation of rooms and accommodation",
      "WhatsApp integration",
      "Booking request forms",
      "Google Maps and location",
      "Travel and tourism blog",
      "Social media integration",
      "Multi-language (Portuguese, English, French and others)",
      "SSL security certificate",
      "SEO optimisation for Google",
      "Integration with booking platforms",
    ],
    faq: [
      [
        "Why does my hotel need its own website?",
        "It increases brand credibility, makes direct bookings easier and reduces dependence on third-party platforms that charge commissions.",
      ],
      [
        "Can the website take online bookings?",
        "Yes. We can integrate booking systems so guests can check availability and book directly.",
      ],
      [
        "Does the site work on phones and tablets?",
        "Yes. Every website is built with responsive design so it works on any device.",
      ],
      [
        "Can I show photos and videos of the rooms?",
        "Yes. The website can include image galleries, promotional videos and virtual tours.",
      ],
      [
        "Can the website be optimised for Google?",
        "Yes. We apply sound SEO practices to help the hotel be found by potential guests.",
      ],
      [
        "Can I update the content myself?",
        "Yes. The system lets you add or change text, images and information without technical knowledge.",
      ],
      [
        "How long does it take to build the website?",
        "The timeline varies with the complexity, but is usually between 2 and 6 weeks.",
      ],
      [
        "Can the website be connected to social media?",
        "Yes. We can integrate Instagram, Facebook, WhatsApp and other platforms.",
      ],
    ],
  },

  {
    slug: "websites-for-real-estate",
    ref: "websites-para-imobiliarias",
    nav: "Websites for Estate Agents",
    curto: "Property listings, search filters and lead generation.",
    h1: "Professional Websites for Estate Agencies and Agents",
    kicker: "Want to sell or let more properties, faster?",
    metaTitulo: "Websites for Estate Agents in Mozambique | Agência360",
    metaDesc:
      "Websites for estate agencies and property agents in Mozambique. Property listings, search filters and WhatsApp integration.",
    intro: [
      "At Agência360 we build websites for estate agencies, property agents and brokerage firms in Mozambique.",
      "We create digital solutions focused on presenting properties, generating leads and increasing qualified enquiries through Google and other search platforms.",
    ],
    porqueTitulo: "Why does an estate agency need a professional website?",
    // CORRIGIDO (as in data.js): the original repeated the online store
    // page's text here ("An online store is far more than a digital
    // catalogue...").
    porque: [
      "A property website is not just a digital shop window, but an active sales and client-acquisition tool. Today, most people search for property online before contacting an agency.",
      "A professional website lets you present properties in an organised way, increasing the agency's credibility in the market. It makes direct contact with potential clients easier, reduces dependence on social media and improves qualified lead generation — 24 hours a day.",
    ],
    listaTitulo: "What the estate agency website includes",
    lista: [
      "Listings of properties for sale and to let",
      "An individual page for each property with a detailed description",
      "A professional image gallery for each property",
      "Price, location and specification details",
      "Search filters by type, price and location",
      "Direct WhatsApp integration",
      "Viewing request and enquiry forms",
      "An embedded location map on every property",
      "A featured area for premium properties",
      "A responsive website adapted to every device",
      "SEO configuration to improve visibility on Google",
      "Integration with the agency's social media",
    ],
    faq: [
      [
        "How much does an estate agency website cost in Mozambique?",
        "The cost varies with the features, the number of pages and the level of customisation. Each project is assessed individually.",
      ],
      [
        "How long does it take?",
        "The average is between 5 and 15 working days, depending on the complexity of the project and how quickly the content is available.",
      ],
      [
        "Does a website really help sell or let properties?",
        "Yes. It increases the visibility of the properties, improves the agency's credibility and makes direct contact with potential buyers or tenants easier.",
      ],
      [
        "Will my agency's website appear on Google?",
        "Yes. It is built with sound SEO practices to help indexing and improve visibility in property-related searches.",
      ],
      [
        "Is it possible to reach the first page of Google?",
        "Ranking can be improved significantly with SEO, but no first position can be guaranteed.",
      ],
      [
        "Can I add and manage properties on the website?",
        "Yes. The website can be structured so properties can be added, edited and removed easily, without technical knowledge.",
      ],
      [
        "Can WhatsApp and viewing requests be integrated?",
        "Yes. We integrate WhatsApp and contact forms to make enquiries and viewing bookings easier.",
      ],
    ],
  },

  {
    slug: "websites-for-ngos",
    ref: "website-para-ongs",
    nav: "Websites For NGOs",
    curto: "Communicating causes and projects, and finding partners.",
    h1: "Websites For NGOs and Non-Governmental Organisations",
    kicker: "Want to increase your NGO's visibility and impact?",
    metaTitulo: "Websites For NGOs in Mozambique | Agência360",
    metaDesc:
      "Websites for NGOs, associations, foundations and social projects in Mozambique. Communicate your impact and attract partners and funders.",
    intro: [
      "At Agência360 we build websites for NGOs, associations, foundations and social projects in Mozambique.",
      "We create digital platforms that help organisations communicate their impact better, attract partners, publicise projects and increase the transparency of their work.",
    ],
    porqueTitulo: "Why does an NGO need a professional website?",
    // CORRIGIDO (as in data.js): the original closed this section with a
    // sentence about "increasing bookings" and "promoting special offers",
    // copied from the restaurants page.
    porque: [
      "A website is an essential tool for any organisation working on social impact. It lets you communicate the NGO's mission, vision and projects clearly, and reinforces credibility with donors, partners and institutions.",
      "Without a website, many NGOs end up relying on social media alone, which limits reach and reduces the confidence of potential partners and funders. Centralising the information in a single digital space makes it far easier to publicise projects, events and campaigns.",
    ],
    listaTitulo: "What the website can include",
    lista: [
      "Institutional presentation of the organisation",
      "A description of the mission and objectives",
      "Pages for ongoing projects and initiatives",
      "Photo and video gallery of activities",
      "Contact form and volunteer recruitment",
      "An area for donations or financial support",
      "Social media integration",
      "The organisation's location",
      "A blog for reports, news and project updates",
    ],
    faq: [
      [
        "How much does a website for an NGO cost in Mozambique?",
        "It depends on the structure of the site and on features such as a projects area, donation collection and a blog. Each project is assessed individually.",
      ],
      [
        "How long does it take?",
        "The average is between 5 and 15 working days, depending on the complexity of the project and how quickly the content is available.",
      ],
      [
        "Does a website help the NGO attract more support?",
        "Yes. It increases the organisation's credibility, makes it easier to present projects and improves communication with partners, donors and institutions.",
      ],
      [
        "Can the NGO's website appear on Google?",
        "Yes. It is built with sound SEO practices to help indexing and improve visibility in searches related to organisations and social projects.",
      ],
      [
        "Can we publish projects and reports on the website?",
        "Yes. We create pages and sections for projects, reports, news and activity updates.",
      ],
      [
        "Can the website receive donations?",
        "Yes. We can integrate donation systems, support forms and direct links to external payment platforms.",
      ],
      [
        "Does the website work on mobile phones?",
        "Yes. Every website is responsive and works on phones, tablets and computers.",
      ],
    ],
  },

  {
    slug: "websites-for-construction-companies",
    ref: "websites-para-construcao-civil",
    nav: "Websites For Construction",
    curto: "Showcasing completed works and projects, and winning clients.",
    h1: "Websites For Construction Companies",
    kicker: "Win more contracts and clients with a professional website",
    metaTitulo: "Websites For Construction Companies in Mozambique | Agência360",
    metaDesc:
      "Websites for builders, contractors and engineering firms in Mozambique. Show your completed works and generate quote requests.",
    intro: [
      "We build websites for construction companies in Mozambique, designed to strengthen your company's credibility, present your projects and generate new business opportunities.",
      "We create digital solutions for builders, contractors, engineering firms, site supervision, architecture, technical consultancy and service providers across the construction sector.",
    ],
    porqueTitulo: "Why invest in a website?",
    porque: [
      "Before hiring a construction company, most clients search online to assess its experience, completed projects and credibility. A professional website works as a digital shop window, open 24 hours a day.",
      "With a website of your own, your company can present its track record, demonstrate experience through completed projects and highlight what sets it apart from the competition.",
    ],
    listaTitulo: "Searches your company can rank for",
    lista: [
      "Construction company in Maputo",
      "Builder in Mozambique",
      "Building contractor",
      "Civil engineering firm",
      "House building in Mozambique",
      "Site supervision",
      "Architecture and construction services",
    ],
    faq: [
      [
        "Why does a construction company need a website?",
        "It increases the company's credibility, presents its projects and makes it easier to win new clients over the internet.",
      ],
      [
        "Can I show completed works on the website?",
        "Yes. You can include a full portfolio with photographs, videos, descriptions and details of the projects completed.",
      ],
      [
        "Can the website generate quote requests?",
        "Yes. We can integrate contact and quote request forms so potential clients get in touch directly.",
      ],
      [
        "Does the website work on phones and tablets?",
        "Yes. Every website is built with responsive design.",
      ],
      [
        "Can the website appear on Google?",
        "Yes. We apply SEO techniques to help your company rank in search results.",
      ],
      [
        "Can I update the website content?",
        "Yes. It is built on a content management system that lets you update text, images and projects without technical knowledge.",
      ],
      [
        "How long does it take to build the website?",
        "The timeline depends on the complexity, but is usually between 2 and 6 weeks.",
      ],
    ],
  },
];

/* --- Statistics ---------------------------------------------------------
   These are the REAL figures from the original site. They were sitting in
   the `data-to-value` attributes of the Elementor counters — the widget
   simply never animated, which is why the page showed zeros.              */
const estatisticas = [
  { valor: "99", sufixo: "%", rotulo: "Client satisfaction rate" },
  { valor: "700", sufixo: "", rotulo: "Projects successfully delivered" },
  // CORRIGIDO (as in data.js): the original read "Empresas atendida",
  // missing the plural agreement.
  { valor: "120", sufixo: "+", rotulo: "Companies served" },
  { valor: "4.9", sufixo: "", rotulo: "Average client rating" },
];

/* --- Team ---------------------------------------------------------------
   From the original site. The founder's biography was lorem ipsum
   ("Commodo elementum, sed imperdiet nunc euismod...") and was removed
   rather than translated — see the README.                                */
const equipa = [
  { nome: "Elísio Cuna", cargo: "Founder", linkedin: "https://www.linkedin.com/in/elisiocuna" },
  { nome: "Arsénio Macamo", cargo: "Online Marketing Specialist" },
  { nome: "Elton Matsinhe", cargo: "WordPress Specialist" },
  { nome: "Arlindo M. Mandlate", cargo: "Marketing Manager" },
  { nome: "Edite N. Panguana", cargo: "IT Manager" },
];

/* --- Partners -----------------------------------------------------------
   ⚠️  These are verifiable certification badges. Confirm the agency holds
   them before publishing — see the README. On the original they all linked
   to "#".                                                                 */
const parceiros = [
  { nome: "Google Partner", img: "parceiro-google-partner.png" },
  { nome: "Meta Business Partner", img: "parceiro-meta.webp" },
  { nome: "HubSpot Certified Partner", img: "parceiro-hubspot.webp" },
  { nome: "Google Analytics", img: "parceiro-ga4.webp" },
  { nome: "WordPress VIP", img: "parceiro-wpvip.png" },
];

/* --- Home page FAQ ------------------------------------------------------ */
const faqInicial = [
  [
    "Why does a company need a professional website?",
    "A professional website increases a company's credibility, improves communication with customers, makes it easier to publicise services and helps win new customers over the internet.",
  ],
  [
    "How much does a website cost in Mozambique?",
    "The cost depends on the type of project, the number of pages, the features, the design and the company's specific needs.",
  ],
  [
    "How long does it take to develop a website?",
    "The timeline depends on the complexity. Corporate websites can be finished in a few weeks, while larger platforms may need longer.",
  ],
  [
    "What is SEO and why does it matter?",
    "SEO (Search Engine Optimization) is the set of strategies used to improve a website's ranking in search engines such as Google, increasing visibility and attracting qualified visitors.",
  ],
  [
    "How long does it take to appear on Google?",
    "SEO results depend on the competition, domain authority, content quality and the optimisation carried out. Growth normally happens gradually over the months.",
  ],
  [
    "What does a digital marketing service include?",
    "Digital marketing covers strategies such as content creation, social media management, online advertising, SEO, e-mail marketing and campaigns to reach potential customers.",
  ],
  [
    "Why should a company invest in digital marketing?",
    "It lets you reach more people, strengthen the brand, generate business opportunities and build relationships with customers through online channels.",
  ],
  [
    "What is an online store?",
    "It is a digital platform that lets you sell products or services over the internet, with features such as a catalogue, shopping cart, payments and order management.",
  ],
  [
    "What are the advantages of having an online store?",
    "It lets you sell 24 hours a day, reach customers in different regions, reduce geographic limits and create new growth opportunities.",
  ],
  [
    "What is web hosting?",
    "It is the service that stores a website on servers connected to the internet so it can be available online.",
  ],
  [
    "Why does a company need professional e-mail?",
    "A professional e-mail address on the company domain conveys more trust, strengthens the brand and improves communication with customers and partners.",
  ],
  [
    "How do I choose a website development company?",
    "It is worth assessing experience, portfolio, project quality, SEO knowledge, the support offered and the ability to build solutions suited to the business.",
  ],
];

/* --- Featured articles on the home page --------------------------------
   The full blog (32 articles) is still on WordPress, in Portuguese — see
   the README.                                                             */
const artigos = [
  {
    titulo:
      "How to Make Money Online in Mozambique: 15 Real Ways to Start in 2026",
    data: "2026-07-21",
    dataLegivel: "21 July 2026",
    img: "artigo-marketing-digital.jpg",
    url: "https://agencia360.co.mz/marketing-digital/como-ganhar-dinheiro-na-internet-em-mocambique/",
  },
  {
    titulo:
      "Artificial Intelligence in Business: How It Is Transforming Companies",
    data: "2026-07-14",
    dataLegivel: "14 July 2026",
    img: "artigo-ia-empresas.jpeg",
    url: "https://agencia360.co.mz/tech/inteligencia-artificial-nas-empresas/",
  },
  {
    titulo: "Web Design Trends for Companies in 2026",
    data: "2026-07-14",
    dataLegivel: "14 July 2026",
    img: "artigo-web-design.jpg",
    url: "https://agencia360.co.mz/tech/web-design-para-empresas/",
  },
];

/* --- Portfolio ----------------------------------------------------------
   ⚠️  PLACEHOLDERS. The portfolio page on the original site is empty — it
   has a title and a call to action, but no projects. These six cards exist
   to give the grid its shape; replace them with real work.                */
const portfolio = [
  { titulo: "Project to be published", categoria: "Website Development" },
  { titulo: "Project to be published", categoria: "Online Store" },
  { titulo: "Project to be published", categoria: "Branding" },
  { titulo: "Project to be published", categoria: "Social Media" },
  { titulo: "Project to be published", categoria: "Logo Design" },
  { titulo: "Project to be published", categoria: "Corporate Video" },
];

/* --- Legal pages -------------------------------------------------------- */
const legais = [
  {
    slug: "privacy-policy",
    ref: "politicas-de-privacidade",
    titulo: "Privacy Policy",
    metaDesc:
      "Agência360's Privacy Policy: how we collect, use and protect the personal data of users of our website and services.",
    seccoes: [
      [
        "Introduction",
        "Agência360 is committed to protecting the privacy of its users and clients. This Privacy Policy explains how we collect, use and protect your personal data when you use our website and services.",
      ],
      [
        "Data Collection",
        "We may collect personal information such as name, e-mail address, telephone number and data supplied through contact or quote request forms. We may also collect technical data such as IP address, browser type and browsing behaviour on the site.",
      ],
      [
        "Use of Data",
        "The data collected is used to respond to contact and quote requests, improve our services and the user experience, send relevant communications about our services, and comply with legal and contractual obligations.",
      ],
      [
        "Data Protection",
        "We implement appropriate technical and organisational measures to protect your data against unauthorised access, alteration, disclosure or destruction.",
      ],
      [
        "Data Sharing",
        "We do not sell or share personal data with third parties, except where necessary to provide our services or to comply with legal obligations.",
      ],
      [
        "Cookies",
        "Our website may use cookies to improve the user experience, analyse traffic and optimise site performance. Users can disable cookies in their browser settings.",
      ],
      [
        "User Rights",
        "Users have the right to access, correct or request the deletion of their personal data, as well as to restrict or object to its processing.",
      ],
      [
        "Contact",
        "For any question relating to this Privacy Policy, you can contact us through our official channels.",
      ],
      [
        "Updates",
        "Agência360 reserves the right to update this policy at any time. We recommend reviewing it periodically.",
      ],
    ],
  },
  {
    slug: "terms-and-conditions",
    ref: "termos-e-condicoes",
    titulo: "Terms and Conditions",
    metaDesc:
      "Terms and Conditions for the use of Agência360's website and services, covering quotes, payments, intellectual property and cancellations.",
    seccoes: [
      [
        "Introduction",
        "These Terms and Conditions govern the use of Agência360's website and services. By accessing our website or engaging our services, the user agrees to these terms.",
      ],
      [
        "Services",
        "Agência360 provides website development, digital marketing, branding, social media management and digital business solutions. The details of each service are set out in commercial proposals or specific contracts.",
      ],
      [
        "Quotes and Payments",
        "All quotes have a limited validity and may be changed without prior notice. Work begins only once the agreed payment is confirmed. Payments must be made in line with the conditions set out in the approved proposal.",
      ],
      [
        "Intellectual Property",
        "Once the service has been paid for in full, the rights to the final product (such as websites, logos or content created) transfer to the client, unless otherwise agreed.",
      ],
      [
        "Client Responsibilities",
        "The client undertakes to provide accurate information, the content required and cooperation throughout the development of the project. Agência360 is not responsible for delays caused by a lack of information or response from the client.",
      ],
      [
        "Limitation of Liability",
        "Agência360 is not liable for indirect damages, data loss or service interruptions caused by third parties, suppliers or external factors.",
      ],
      [
        "Changes to Services",
        "We reserve the right to modify, update or discontinue services whenever necessary, giving the client prior notice wherever applicable.",
      ],
      [
        "Cancellations",
        "Project cancellations must be communicated in writing. Where a project is cancelled after it has started, charges may apply in proportion to the work already carried out.",
      ],
      [
        "Governing Law",
        "These Terms and Conditions are governed by the law applicable in Mozambique.",
      ],
      [
        "Contact",
        "For any question relating to these Terms and Conditions, users may contact Agência360 through the official channels.",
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
