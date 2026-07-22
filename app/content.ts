export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const contactEmail = "hola@ai.torrenegra.com";

const shared = {
  linkedinReach: [
    { name: "Torrenegra & Co", value: 1_465_994, display: "1.47M" },
    { name: "Alex Torrenegra", value: 1_291_538, display: "1.29M" },
    { name: "Alan Arguello", value: 841_166, display: "841K" },
  ],
  ownedAudience: [
    { name: "Instagram", value: 319_966, display: "319,966" },
    { name: "LinkedIn", value: 190_304, display: "190,304" },
    { name: "Newsletter", value: 4_697, display: "4,697" },
  ],
};

export const contentByLocale = {
  en: {
    locale: "en" as const,
    languageName: "Español",
    languageHref: "/es",
    meta: {
      title: "Partner with Back to the Future Summit 2026",
      description:
        "Partner brief for a private AI summit bringing together selected founders and business leaders during SF Tech Week in Napa, California.",
      socialTitle: "Back to the Future Summit 2026 | Partner brief",
      socialDescription:
        "A carefully selected room in Napa, backed by an organic distribution engine across Latin America and the United States.",
    },
    brand: "Partner brief",
    nav: {
      room: "The room",
      team: "The team",
      reach: "Reach",
      proof: "Track record",
      partnerships: "Partnerships",
      contact: "Start a conversation",
      menu: "Open menu",
      home: "Back to top",
    },
    hero: {
      date: "October 8, 2026",
      location: "Napa, California",
      title: "A hard room to assemble. A reach difficult to replicate.",
      description:
        "During SF Tech Week, we will bring together up to 70 selected founders and business leaders at the Torrenegra residence in Napa. We are inviting a small group of partners to help make the Summit possible and extend its impact beyond the room.",
      primaryCta: "Explore partnerships",
      footLeft: "During SF Tech Week",
      footRight: "Private Summit · Curated access",
      imageAlt: "San Francisco rendered as a digital data pattern",
    },
    room: {
      index: "01 · The room",
      title: "Up to 70 selected people, gathered in one private setting in Napa.",
      description:
        "This is not a convention floor. The Summit is designed for useful conversations among people making real decisions about growth, technology and artificial intelligence.",
      imageAlt: "A private conversation among business leaders",
      capacity: "maximum seats",
      profiles: [
        {
          number: "01",
          title: "Scaleup founders",
          detail: "Companies that have raised at least USD 3M.",
        },
        {
          number: "02",
          title: "SME leaders",
          detail: "Businesses with at least USD 3M in annual revenue.",
        },
        {
          number: "03",
          title: "Corporate and public leaders",
          detail: "People directly responsible for business, technology or transformation.",
        },
      ],
      note:
        "Attendance is by invitation or application. Selection protects the quality of the room and the relevance of every conversation.",
    },
    team: {
      index: "02 · The team behind the room",
      title: "Company building, community and distribution under one roof.",
      description:
        "The Summit combines Alex's track record building global technology companies with Alan's experience creating programs, communities and organic distribution across the Americas.",
      people: [
        {
          name: "Alex Torrenegra",
          role: "Technology founder and investor",
          image: "/images/alexander-torrenegra.webp",
          imageAlt: "Alex Torrenegra",
          bio:
            "Founder of Torre, Voice123 and Bunny Studio; investor on Shark Tank Colombia and Mexico; angel investor and venture fund LP. He built Voice123 into a global marketplace and sold it to private equity in 2021.",
          credentials: [
            "MIT Innovator Under 35",
            "WEF Young Global Leader",
            "Endeavor Entrepreneur",
          ],
          logoLabel: "Companies and platforms",
          logos: [
            { name: "Torre.ai", src: "/images/brand/torre-ai.png" },
            { name: "Bunny Inc.", src: "/images/brand/bunnyinc.svg" },
            { name: "Shark Tank", src: "/images/brand/shark-tank.png" },
            { name: "Endeavor", src: "/images/brand/endeavor.svg" },
          ],
          href: "https://torre.ai/torrenegra",
          linkLabel: "View profile",
        },
        {
          name: "Alan Arguello",
          role: "Founder, operator and software engineer",
          image: "/images/alan-arguello.webp",
          imageAlt: "Alan Arguello in San Francisco",
          bio:
            "Software engineer and founder. Alan co-founded Trendi, backed by Platanus Ventures, and worked at Beek, National Western Life and Citi. He later helped build Makers Fellowship and Torrenegra Organization, supporting founders across Latin America.",
          credentials: [
            "Cofounder · Platanus Ventures-backed",
            "Software engineer · Beek, Citi and NWL",
            "400+ founders and fellows supported",
          ],
          logoLabel: "Ecosystem collaborations",
          logos: [
            { name: "OpenAI", src: "/images/openai-wordmark.png" },
            { name: "Anthropic", src: "/images/brand/anthropic.png", invert: true },
            { name: "BBVA Spark", src: "/images/brand/bbva-spark.png", invert: true },
          ],
          href: "https://www.alanarguello.me/about",
          linkLabel: "View profile",
        },
      ],
      brandEquity: {
        label: "Torrenegra brand equity",
        title: "The name carries more than reach.",
        description:
          "The Torrenegra name brings together Alex's visibility as a Shark Tank investor, his track record building and exiting global technology companies, his work as an angel investor and venture fund LP, and a founder network built across the Americas. A partner gains credibility, distribution and access that extend far beyond a one-day event.",
        signals: [
          "Shark Tank visibility and public credibility",
          "Angel investing and venture fund relationships",
          "Founder and technology network across the Americas",
        ],
      },
    },
    reach: {
      index: "03 · Distribution",
      title: "The room lasts one day. Its ideas can travel for months.",
      description:
        "We turn conversations into long-form and short-form content for LinkedIn, Instagram, YouTube and the newsletter. A partner participates in both the Summit and the editorial distribution built around it.",
      metrics: [
        {
          value: "3.6M",
          label: "organic LinkedIn impressions captured across current account analytics",
        },
        {
          value: "56.7K",
          label: "newsletter views since its 2026 launch",
        },
        {
          value: "114K+",
          label: "organic YouTube views across three founder-led conversations",
        },
        {
          value: "515K",
          label: "audience connections across our owned channels",
        },
      ],
      insightTitle: "Organic LinkedIn reach is the scarce asset.",
      insight:
        "It cannot be guaranteed or recreated simply by buying media. It comes from useful ideas, founder-led accounts and sustained publishing. Our advantage is not one viral post, but three active publishing surfaces with demonstrated distribution.",
      chart: {
        label: "Explore audience data",
        tabs: {
          linkedin: "LinkedIn reach",
          audience: "Owned audience",
        },
        linkedinTitle: "Organic impressions captured in active analytics snapshots",
        linkedinDescription:
          "All three publishing surfaces generated meaningful organic distribution, with the strongest acceleration occurring during 2026.",
        audienceTitle: "Direct audience by channel",
        audienceDescription:
          "Follower and subscriber counts across our publishing accounts. The same person may follow more than one channel.",
        linkedinItems: shared.linkedinReach,
        audienceItems: shared.ownedAudience,
      },
      geographyTitle: "A Latin American audience connected to the United States.",
      geographyDescription:
        "The strongest concentration is in Latin America's principal business centers, with meaningful reach into San Francisco, New York and Madrid.",
      geographyChart: {
        label: "Explore audience geography",
        tabs: [
          {
            id: "torrenegra-reach",
            label: "Torrenegra & Co reach",
            title: "Torrenegra & Co content audience",
            description: "Selected cities from the latest LinkedIn content-demographics snapshot.",
            items: [
              { name: "Bogotá", value: 13 },
              { name: "Mexico City", value: 10 },
              { name: "San Francisco Bay Area", value: 6 },
              { name: "Buenos Aires", value: 4 },
              { name: "Santiago", value: 3 },
              { name: "Lima", value: 3 },
              { name: "Medellín", value: 3 },
              { name: "New York", value: 2 },
            ],
          },
          {
            id: "alex-reach",
            label: "Alex Torrenegra reach",
            title: "Alex Torrenegra content audience",
            description: "Selected cities from the latest LinkedIn content-demographics snapshot.",
            items: [
              { name: "Bogotá", value: 40 },
              { name: "Medellín", value: 7 },
              { name: "Cali", value: 4 },
              { name: "Barranquilla", value: 2 },
              { name: "Mexico City", value: 2 },
              { name: "Bucaramanga", value: 1 },
              { name: "Buenos Aires", value: 1 },
              { name: "Madrid", value: 1 },
              { name: "New York", value: 1 },
            ],
          },
          {
            id: "torrenegra-followers",
            label: "Torrenegra & Co followers",
            title: "Torrenegra & Co follower base",
            description: "Selected cities from the latest LinkedIn follower-demographics snapshot.",
            items: [
              { name: "Bogotá", value: 38.5 },
              { name: "Medellín", value: 6.8 },
              { name: "Cali", value: 3.2 },
              { name: "Buenos Aires", value: 2.2 },
              { name: "Mexico City", value: 2 },
              { name: "Barranquilla", value: 1.6 },
              { name: "Lima", value: 1.3 },
              { name: "Madrid", value: 1 },
            ],
          },
        ],
      },
      note:
        "Figures come from organizer-provided platform snapshots available in July 2026. Accounts and channels may overlap. Historical performance is evidence of distribution capability, not a guarantee of future impressions or leads.",
    },
    proof: {
      index: "04 · Track record",
      title: "The Summit is new. The ability to convene and distribute is not.",
      description:
        "Across Torrenegra Organization, Torrenegra Accelerator, Torrenegra Consulting and Torrenegra & Co, we have produced formats ranging from private founder sessions to online conversations with more than one thousand participants.",
      events: [
        {
          title: "Builders' Night",
          context: "With support from OpenAI · Consulate General of Colombia · San Francisco",
          image: "/images/events/builders-night.webp",
          imageAlt: "Builders' Night at the Consulate General of Colombia in San Francisco",
        },
        {
          title: "AI Native Fireside Chat",
          context: "Consulate General of Colombia · San Francisco",
          image: "/images/events/ai-native-consulate.webp",
          imageAlt: "Organizers and guests at the AI Native fireside chat in San Francisco",
        },
        {
          title: "Founder Olympics",
          context: "Colombia Tech Week · Bogotá",
          image: "/images/events/founder-olympics.webp",
          imageAlt: "Founder Olympics community in Bogotá",
        },
        {
          title: "Founders Night",
          context: "With BBVA Spark · Mexico City",
          image: "/images/events/founders-night.webp",
          imageAlt: "Panel at Founders Night with BBVA Spark in Mexico City",
        },
        {
          title: "Tactical Conversation",
          context: "Private founder community session",
          image: "/images/events/tactical-conversation.webp",
          imageAlt: "Private conversation with founders and business operators",
        },
        {
          title: "Builder House",
          context: "Private gathering for builders and operators",
          image: "/images/events/builder-house.webp",
          imageAlt: "Builders gathered at a private residence",
        },
        {
          title: "Torrenegra Community Gathering",
          context: "Founders and operators across the Americas",
          image: "/images/events/community-summit.webp",
          imageAlt: "Torrenegra founder and operator community gathering",
        },
      ],
      carousel: {
        previous: "Previous event",
        next: "Next event",
        label: "Selected events produced by the Torrenegra community",
      },
      videosTitle: "Recent conversations continue to travel organically.",
      videosDescription:
        "Three long-form conversations from our broader event ecosystem have accumulated more than 114,000 organic views.",
      videos: [
        {
          title: "AI will change everything",
          context: "Alex Torrenegra and Freddy Vega",
          metric: "13.5K organic views",
          image: "/images/fireside-ai.jpg",
          href: "https://youtu.be/FxzBBJ7Llqs",
          action: "Watch on YouTube",
        },
        {
          title: "How to build an AI-native company",
          context: "Conversation from the Consulate General of Colombia",
          metric: "17.9K organic views",
          image: "/images/fireside-ai-native.jpg",
          href: "https://youtu.be/7o-HosLvLr8",
          action: "Watch on YouTube",
        },
        {
          title: "10 business lessons from a Shark Tank investor",
          context: "Alex Torrenegra at a previous summit",
          metric: "83K organic views",
          embedUrl: "https://www.youtube-nocookie.com/embed/Y1C-jNZt9nI?start=122",
          href: "https://www.youtube.com/watch?v=Y1C-jNZt9nI&t=122s",
          action: "Watch on YouTube",
        },
      ],
      featureKicker: "Builders' Night · San Francisco",
      featureTitle: "Built with institutions and technology companies.",
      featureDescription:
        "We co-hosted events with the Consulate General of Colombia and produced a Builders' Night with support from OpenAI. Napa carries that execution into a more intimate, carefully selected Summit.",
      featureAlt: "Builders' Night with support from OpenAI at the Consulate General of Colombia",
    },
    value: {
      index: "05 · Partner value",
      title: "Presence before, relevance in the room and distribution after.",
      stages: [
        {
          timing: "Before",
          title: "Build anticipation",
          description: "Brand association, editorial announcements and content ahead of the Summit.",
        },
        {
          timing: "During",
          title: "Join the conversation",
          description: "Access and thoughtful brand integration without turning the room into a trade show.",
        },
        {
          timing: "After",
          title: "Extend the useful life",
          description: "Content and distribution that keep the conversation moving after Napa.",
        },
      ],
    },
    partnerships: {
      index: "06 · Partnership options",
      title: "Four levels of participation, each with a clear job to do.",
      description:
        "Every level increases the depth of participation before, during and after the Summit. The same rule applies throughout: contribute to the experience, never interrupt it.",
      featured: "Recommended",
      important: "Important",
      note:
        "The attendee directory includes only people who explicitly opt in to share their information with partners. Editorial content follows agreed guidelines and does not promise a specific volume of impressions or leads.",
      packages: [
        {
          id: "starter",
          name: "Starter",
          role: "Community partner",
          price: "No fee",
          description: "For organizations contributing distribution, community access or in-kind support.",
          benefits: [
            "Logo on the Summit website",
            "Acknowledgment during the Summit",
            "1 Summit pass",
          ],
        },
        {
          id: "bronze",
          name: "Bronze",
          role: "Distribution partner",
          price: "USD 2,500",
          description: "Brand presence, distribution and access to begin relevant relationships in the room.",
          benefits: [
            "Everything in Starter",
            "Mention in the newsletter",
            "1 Torrenegra & Co post on LinkedIn and Instagram",
            "2 Summit passes",
          ],
        },
        {
          id: "platinum",
          name: "Platinum",
          role: "Editorial partner",
          price: "USD 4,500",
          description: "Turn the partnership into content that continues to travel after the Summit.",
          featured: true,
          benefits: [
            "Everything in Bronze",
            "Brand presence in one Summit piece published and promoted on YouTube",
            "Priority brand placement on the website and event materials",
            "Opt-in attendee directory",
            "2 Summit passes",
          ],
        },
        {
          id: "diamond",
          name: "Diamond",
          role: "Lead partner",
          price: "USD 9,500",
          description: "The most visible integration before, during and after the Summit.",
          benefits: [
            "Everything in Platinum",
            "1 collaborative Instagram post and 1 story with Alex Torrenegra",
            "1 LinkedIn post from Alan Arguello",
            "Category exclusivity, subject to availability",
            "Working session to design the brand integration",
            "3 Summit passes",
          ],
        },
      ],
      action: "Explore",
      mailBody: "I would like to explore the {package} partnership.",
    },
    faq: {
      index: "07 · Questions",
      title: "What partners usually need to know.",
      items: [
        {
          question: "Does a partnership include a sales presentation?",
          answer:
            "No. Partner presence is integrated without turning the Summit into a sequence of pitches. Any editorial participation is defined in advance and must be useful to the audience.",
        },
        {
          question: "What does access to the attendee directory mean?",
          answer:
            "We share only the information of people who explicitly authorize receiving information from partners. A complete attendee database is never provided without consent.",
        },
        {
          question: "Are the reach figures guaranteed?",
          answer:
            "No. They are historical platform figures that demonstrate existing distribution. No organic publication can responsibly guarantee a specific number of impressions or leads.",
        },
        {
          question: "Can more than one company from the same category participate?",
          answer:
            "Yes, unless category exclusivity is agreed under a Diamond partnership. Availability is confirmed before the partnership is signed.",
        },
        {
          question: "Can we design a different integration?",
          answer:
            "Yes, when it improves the attendee experience. We can evaluate content, subtle demonstrations, hospitality or other formats without turning the Summit into a commercial expo.",
        },
      ],
    },
    closing: {
      kicker: "Back to the Future Summit · Napa · October 8, 2026",
      title: "Build a partnership people will remember for the right reason.",
      action: "Write to",
      imageAlt: "Abstract digital composition",
    },
    footer: "Partner brief · 2026",
  },
  es: {
    locale: "es" as const,
    languageName: "English",
    languageHref: "/en",
    meta: {
      title: "Alianzas para Back to the Future Summit 2026",
      description:
        "Media kit para marcas interesadas en un Summit privado de IA con founders y líderes empresariales durante SF Tech Week en Napa, California.",
      socialTitle: "Back to the Future Summit 2026 | Media kit",
      socialDescription:
        "Una sala cuidadosamente seleccionada en Napa, respaldada por una plataforma de distribución orgánica en Latinoamérica y Estados Unidos.",
    },
    brand: "Media kit",
    nav: {
      room: "La sala",
      team: "El equipo",
      reach: "Alcance",
      proof: "Trayectoria",
      partnerships: "Alianzas",
      contact: "Conversar",
      menu: "Abrir menú",
      home: "Volver al inicio",
    },
    hero: {
      date: "8 de octubre de 2026",
      location: "Napa, California",
      title: "Una sala difícil de reunir. Un alcance difícil de replicar.",
      description:
        "Durante SF Tech Week reuniremos hasta 70 founders y líderes empresariales en la residencia Torrenegra en Napa. Invitaremos a pocas marcas a hacer posible el Summit y extender su impacto más allá de la sala.",
      primaryCta: "Explorar alianzas",
      footLeft: "Durante SF Tech Week",
      footRight: "Summit privado · Acceso curado",
      imageAlt: "San Francisco representado con un patrón digital de datos",
    },
    room: {
      index: "01 · La sala",
      title: "Hasta 70 personas seleccionadas, reunidas en un entorno privado en Napa.",
      description:
        "Esto no es una feria. El Summit está diseñado para crear conversaciones útiles entre personas que toman decisiones reales sobre crecimiento, tecnología e inteligencia artificial.",
      imageAlt: "Conversación privada entre líderes empresariales",
      capacity: "lugares como máximo",
      profiles: [
        {
          number: "01",
          title: "Founders de scaleups",
          detail: "Compañías con al menos USD 3M de capital levantado.",
        },
        {
          number: "02",
          title: "Líderes de PyMEs",
          detail: "Empresas con al menos USD 3M de facturación anual.",
        },
        {
          number: "03",
          title: "Líderes corporativos y públicos",
          detail: "Personas responsables de negocio, tecnología o transformación.",
        },
      ],
      note:
        "El acceso será por invitación o solicitud. La selección protege la calidad de la sala y la relevancia de cada conversación.",
    },
    team: {
      index: "02 · El equipo detrás de la sala",
      title: "Construcción de compañías, comunidad y distribución bajo un mismo techo.",
      description:
        "El Summit combina la trayectoria de Alex construyendo compañías tecnológicas globales con la experiencia de Alan creando programas, comunidades y distribución orgánica en el continente.",
      people: [
        {
          name: "Alex Torrenegra",
          role: "Fundador tecnológico e inversionista",
          image: "/images/alexander-torrenegra.webp",
          imageAlt: "Alex Torrenegra",
          bio:
            "Fundador de Torre, Voice123 y Bunny Studio; inversionista en Shark Tank Colombia y México; inversionista ángel y LP en fondos de venture capital. Construyó Voice123 como un marketplace global y la vendió a un fondo de private equity en 2021.",
          credentials: [
            "MIT Innovator Under 35",
            "WEF Young Global Leader",
            "Emprendedor Endeavor",
          ],
          logoLabel: "Compañías y plataformas",
          logos: [
            { name: "Torre.ai", src: "/images/brand/torre-ai.png" },
            { name: "Bunny Inc.", src: "/images/brand/bunnyinc.svg" },
            { name: "Shark Tank", src: "/images/brand/shark-tank.png" },
            { name: "Endeavor", src: "/images/brand/endeavor.svg" },
          ],
          href: "https://torre.ai/torrenegra",
          linkLabel: "Ver perfil",
        },
        {
          name: "Alan Arguello",
          role: "Fundador, operador e ingeniero de software",
          image: "/images/alan-arguello.webp",
          imageAlt: "Alan Arguello en San Francisco",
          bio:
            "Fundador e ingeniero de software. Alan cofundó Trendi, respaldada por Platanus Ventures, y trabajó en Beek, National Western Life y Citi. Después ayudó a construir Makers Fellowship y Torrenegra Organization, apoyando a fundadores en Latinoamérica.",
          credentials: [
            "Cofundador · respaldado por Platanus Ventures",
            "Software engineer · Beek, Citi y NWL",
            "Más de 400 fundadores y fellows",
          ],
          logoLabel: "Colaboraciones de ecosistema",
          logos: [
            { name: "OpenAI", src: "/images/openai-wordmark.png" },
            { name: "Anthropic", src: "/images/brand/anthropic.png", invert: true },
            { name: "BBVA Spark", src: "/images/brand/bbva-spark.png", invert: true },
          ],
          href: "https://www.alanarguello.me/about",
          linkLabel: "Ver perfil",
        },
      ],
      brandEquity: {
        label: "Brand equity de Torrenegra",
        title: "La marca aporta mucho más que alcance.",
        description:
          "La marca Torrenegra reúne la visibilidad de Alex como inversionista en Shark Tank, su trayectoria construyendo y vendiendo compañías tecnológicas globales, su actividad como inversionista ángel y LP en fondos de venture capital, y la red de fundadores que ha construido en las Américas. Una marca aliada obtiene credibilidad, distribución y acceso que trascienden un evento de un solo día.",
        signals: [
          "Visibilidad en Shark Tank y credibilidad pública",
          "Inversión ángel y relaciones con fondos de venture capital",
          "Red de fundadores y tecnología en las Américas",
        ],
      },
    },
    reach: {
      index: "03 · Distribución",
      title: "La sala dura un día. Sus ideas pueden viajar durante meses.",
      description:
        "Convertimos conversaciones en contenido largo y corto para LinkedIn, Instagram, YouTube y el newsletter. Una marca participa tanto en el Summit como en la distribución editorial que construimos alrededor.",
      metrics: [
        {
          value: "3.6M",
          label: "impresiones orgánicas en LinkedIn capturadas en las analíticas actuales",
        },
        {
          value: "56.7K",
          label: "vistas del newsletter desde su lanzamiento en 2026",
        },
        {
          value: "114K+",
          label: "vistas orgánicas en YouTube en tres conversaciones lideradas por founders",
        },
        {
          value: "515K",
          label: "conexiones de audiencia entre nuestros canales propios",
        },
      ],
      insightTitle: "El alcance orgánico en LinkedIn es el activo escaso.",
      insight:
        "No se garantiza ni se replica simplemente comprando pauta. Se construye con ideas útiles, cuentas lideradas por founders y disciplina editorial. Nuestra ventaja no es una publicación viral, sino tres superficies activas con distribución demostrada.",
      chart: {
        label: "Explorar datos de audiencia",
        tabs: {
          linkedin: "Alcance en LinkedIn",
          audience: "Audiencia propia",
        },
        linkedinTitle: "Impresiones orgánicas capturadas en analíticas activas",
        linkedinDescription:
          "Las tres superficies editoriales generaron una distribución orgánica relevante, con la mayor aceleración durante 2026.",
        audienceTitle: "Audiencia directa por canal",
        audienceDescription:
          "Seguidores y suscriptores entre nuestras cuentas editoriales. Una misma persona puede seguir más de un canal.",
        linkedinItems: shared.linkedinReach,
        audienceItems: shared.ownedAudience,
      },
      geographyTitle: "Una audiencia latinoamericana conectada con Estados Unidos.",
      geographyDescription:
        "La mayor concentración está en los principales centros de negocio de Latinoamérica, con alcance relevante en San Francisco, Nueva York y Madrid.",
      geographyChart: {
        label: "Explorar geografía de la audiencia",
        tabs: [
          {
            id: "torrenegra-reach",
            label: "Alcance de Torrenegra & Co",
            title: "Audiencia del contenido de Torrenegra & Co",
            description: "Ciudades seleccionadas de la captura más reciente de demografía de contenido en LinkedIn.",
            items: [
              { name: "Bogotá", value: 13 },
              { name: "Ciudad de México", value: 10 },
              { name: "San Francisco Bay Area", value: 6 },
              { name: "Buenos Aires", value: 4 },
              { name: "Santiago", value: 3 },
              { name: "Lima", value: 3 },
              { name: "Medellín", value: 3 },
              { name: "Nueva York", value: 2 },
            ],
          },
          {
            id: "alex-reach",
            label: "Alcance de Alex Torrenegra",
            title: "Audiencia del contenido de Alex Torrenegra",
            description: "Ciudades seleccionadas de la captura más reciente de demografía de contenido en LinkedIn.",
            items: [
              { name: "Bogotá", value: 40 },
              { name: "Medellín", value: 7 },
              { name: "Cali", value: 4 },
              { name: "Barranquilla", value: 2 },
              { name: "Ciudad de México", value: 2 },
              { name: "Bucaramanga", value: 1 },
              { name: "Buenos Aires", value: 1 },
              { name: "Madrid", value: 1 },
              { name: "Nueva York", value: 1 },
            ],
          },
          {
            id: "torrenegra-followers",
            label: "Seguidores de Torrenegra & Co",
            title: "Base de seguidores de Torrenegra & Co",
            description: "Ciudades seleccionadas de la captura más reciente de demografía de seguidores en LinkedIn.",
            items: [
              { name: "Bogotá", value: 38.5 },
              { name: "Medellín", value: 6.8 },
              { name: "Cali", value: 3.2 },
              { name: "Buenos Aires", value: 2.2 },
              { name: "Ciudad de México", value: 2 },
              { name: "Barranquilla", value: 1.6 },
              { name: "Lima", value: 1.3 },
              { name: "Madrid", value: 1 },
            ],
          },
        ],
      },
      note:
        "Las cifras provienen de capturas de plataforma entregadas por los organizadores y disponibles en julio de 2026. Las cuentas y los canales pueden superponerse. El desempeño histórico demuestra capacidad de distribución, pero no garantiza impresiones o leads futuros.",
    },
    proof: {
      index: "04 · Trayectoria",
      title: "El Summit es nuevo. La capacidad de convocar y distribuir no lo es.",
      description:
        "A través de Torrenegra Organization, Torrenegra Accelerator, Torrenegra Consulting y Torrenegra & Co hemos producido formatos que van desde sesiones privadas para founders hasta conversaciones virtuales con más de mil participantes.",
      events: [
        {
          title: "Builders' Night",
          context: "Con apoyo de OpenAI · Consulado General de Colombia · San Francisco",
          image: "/images/events/builders-night.webp",
          imageAlt: "Builders' Night en el Consulado General de Colombia en San Francisco",
        },
        {
          title: "Fireside Chat: Cómo volverse AI Native",
          context: "Consulado General de Colombia · San Francisco",
          image: "/images/events/ai-native-consulate.webp",
          imageAlt: "Organizadores e invitados del fireside chat sobre IA en San Francisco",
        },
        {
          title: "Founder Olympics",
          context: "Colombia Tech Week · Bogotá",
          image: "/images/events/founder-olympics.webp",
          imageAlt: "Comunidad de Founder Olympics en Bogotá",
        },
        {
          title: "Founders Night",
          context: "Con BBVA Spark · Ciudad de México",
          image: "/images/events/founders-night.webp",
          imageAlt: "Panel en Founders Night con BBVA Spark en Ciudad de México",
        },
        {
          title: "Conversación Táctica",
          context: "Sesión privada con comunidad de founders",
          image: "/images/events/tactical-conversation.webp",
          imageAlt: "Conversación privada con founders y operadores",
        },
        {
          title: "Builder House",
          context: "Encuentro privado para builders y operadores",
          image: "/images/events/builder-house.webp",
          imageAlt: "Builders reunidos en una residencia privada",
        },
        {
          title: "Encuentro de la comunidad Torrenegra",
          context: "Founders y operadores de todo el continente",
          image: "/images/events/community-summit.webp",
          imageAlt: "Encuentro de la comunidad de founders y operadores de Torrenegra",
        },
      ],
      carousel: {
        previous: "Evento anterior",
        next: "Siguiente evento",
        label: "Eventos seleccionados producidos por la comunidad Torrenegra",
      },
      videosTitle: "Las conversaciones recientes siguen viajando de forma orgánica.",
      videosDescription:
        "Tres conversaciones largas de nuestro ecosistema de eventos acumulan más de 114,000 vistas orgánicas.",
      videos: [
        {
          title: "La IA cambiará todo",
          context: "Alex Torrenegra y Freddy Vega",
          metric: "13.5K vistas orgánicas",
          image: "/images/fireside-ai.jpg",
          href: "https://youtu.be/FxzBBJ7Llqs",
          action: "Ver en YouTube",
        },
        {
          title: "Cómo construir una empresa AI Native",
          context: "Conversación desde el Consulado General de Colombia",
          metric: "17.9K vistas orgánicas",
          image: "/images/fireside-ai-native.jpg",
          href: "https://youtu.be/7o-HosLvLr8",
          action: "Ver en YouTube",
        },
        {
          title: "10 lecciones de negocios de un inversionista de Shark Tank",
          context: "Alex Torrenegra en un summit anterior",
          metric: "83K vistas orgánicas",
          embedUrl: "https://www.youtube-nocookie.com/embed/Y1C-jNZt9nI?start=122",
          href: "https://www.youtube.com/watch?v=Y1C-jNZt9nI&t=122s",
          action: "Ver en YouTube",
        },
      ],
      featureKicker: "Builders' Night · San Francisco",
      featureTitle: "Un formato construido con instituciones y compañías tecnológicas.",
      featureDescription:
        "Coorganizamos eventos con el Consulado General de Colombia y realizamos una Builders' Night con el apoyo de OpenAI. Napa lleva esa ejecución a un Summit más íntimo y cuidadosamente seleccionado.",
      featureAlt: "Builders' Night con apoyo de OpenAI en el Consulado General de Colombia",
    },
    value: {
      index: "05 · Valor para la marca",
      title: "Presencia antes, relevancia en la sala y distribución después.",
      stages: [
        {
          timing: "Antes",
          title: "Construir expectativa",
          description: "Asociación de marca, anuncios editoriales y contenido previo al Summit.",
        },
        {
          timing: "Durante",
          title: "Entrar a la conversación",
          description: "Acceso e integración cuidadosa sin convertir la sala en una feria comercial.",
        },
        {
          timing: "Después",
          title: "Extender la vida útil",
          description: "Contenido y distribución que mantienen la conversación activa después de Napa.",
        },
      ],
    },
    partnerships: {
      index: "06 · Opciones de alianza",
      title: "Cuatro niveles de participación, cada uno con un propósito claro.",
      description:
        "Cada nivel aumenta la profundidad de la participación antes, durante y después del Summit. La misma regla se mantiene: aportar a la experiencia, nunca interrumpirla.",
      featured: "Recomendado",
      important: "Importante",
      note:
        "El directorio incluye únicamente a quienes acepten compartir sus datos con partners. El contenido sigue lineamientos editoriales acordados y no promete un volumen específico de impresiones o leads.",
      packages: [
        {
          id: "starter",
          name: "Starter",
          role: "Partner de comunidad",
          price: "Sin fee",
          description: "Para organizaciones que aportan distribución, comunidad o apoyo en especie.",
          benefits: [
            "Logo en la página del Summit",
            "Mención de agradecimiento durante el Summit",
            "1 acceso al Summit",
          ],
        },
        {
          id: "bronze",
          name: "Bronze",
          role: "Partner de distribución",
          price: "USD 2,500",
          description: "Presencia de marca, distribución y acceso para iniciar relaciones relevantes en la sala.",
          benefits: [
            "Todo lo incluido en Starter",
            "Mención en el newsletter",
            "1 publicación de Torrenegra & Co en LinkedIn e Instagram",
            "2 accesos al Summit",
          ],
        },
        {
          id: "platinum",
          name: "Platinum",
          role: "Partner editorial",
          price: "USD 4,500",
          description: "Convierte la alianza en contenido que sigue viajando después del Summit.",
          featured: true,
          benefits: [
            "Todo lo incluido en Bronze",
            "Presencia de marca en una pieza del Summit publicada y promovida en YouTube",
            "Presencia prioritaria en la página y los materiales",
            "Directorio de asistentes que acepten compartir sus datos",
            "2 accesos al Summit",
          ],
        },
        {
          id: "diamond",
          name: "Diamond",
          role: "Partner principal",
          price: "USD 9,500",
          description: "La integración más visible antes, durante y después del Summit.",
          benefits: [
            "Todo lo incluido en Platinum",
            "1 publicación colaborativa y 1 historia con Alex Torrenegra en Instagram",
            "1 publicación desde el LinkedIn de Alan Arguello",
            "Exclusividad por categoría, sujeta a disponibilidad",
            "Sesión de trabajo para diseñar la integración de marca",
            "3 accesos al Summit",
          ],
        },
      ],
      action: "Explorar",
      mailBody: "Me interesa explorar el nivel {package}.",
    },
    faq: {
      index: "07 · Preguntas",
      title: "Lo que un partner suele necesitar saber.",
      items: [
        {
          question: "¿La alianza incluye una presentación comercial?",
          answer:
            "No. La presencia se integra sin convertir el Summit en una sucesión de pitches. Cualquier participación editorial se define con anticipación y debe ser útil para la audiencia.",
        },
        {
          question: "¿Qué significa recibir el directorio de asistentes?",
          answer:
            "Compartimos únicamente los datos de las personas que autoricen expresamente recibir información de partners. Nunca se entrega una base completa sin consentimiento.",
        },
        {
          question: "¿Las cifras de alcance están garantizadas?",
          answer:
            "No. Son cifras históricas de plataforma que demuestran una distribución existente. Ninguna publicación orgánica puede garantizar responsablemente un número específico de impresiones o leads.",
        },
        {
          question: "¿Puede participar más de una compañía por categoría?",
          answer:
            "Sí, excepto cuando se acuerde exclusividad por categoría dentro de una alianza Diamond. La disponibilidad se confirma antes de firmar.",
        },
        {
          question: "¿Podemos diseñar una integración diferente?",
          answer:
            "Sí, cuando mejora la experiencia. Podemos evaluar contenido, demostraciones discretas, hospitalidad u otros formatos sin convertir el Summit en una feria comercial.",
        },
      ],
    },
    closing: {
      kicker: "Back to the Future Summit · Napa · 8 de octubre de 2026",
      title: "Construyamos una alianza que la gente recuerde por la razón correcta.",
      action: "Escribir a",
      imageAlt: "Composición digital abstracta",
    },
    footer: "Media kit · 2026",
  },
};

export type PartnerPageContent = (typeof contentByLocale)[Locale];
