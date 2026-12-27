// Archivo central de proyectos de Gianluca Gallerani (22 casos consolidados por cliente).
// Soporta `chapters` (subdivisiones por campaña/capítulo) y `media` (imágenes y videos embebidos).

export const PROJECTS = [
  // =========================================================================
  // TOP 6 DESTACADOS EN HOME (MATE BIKE · ESCORIHUELA · ESTANCIA VIGIL · ARDA · CHIPIRÓN · PARLEY)
  // =========================================================================
  {
    id: "mate-bike",
    index: "01",
    featured: true,
    layout: "hero-wide",
    title: "MATE BIKE",
    client: "MATE Bike",
    location: "Copenhagen → Mendoza",
    year: "2024—2025",
    category: "campaigns",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Campaña Audiovisual & Identidad SS25 · 2 Capítulos", en: "Audiovisual Campaign & SS25 Identity · 2 Chapters" },
    tagline: {
      es: "Dos campañas integrales para traer el diseño eléctrico danés al pulso de la cordillera argentina.",
      en: "Two integrated campaigns translating Danish electric design into the pulse of the Argentine Andes."
    },
    unfilteredTagline: {
      es: "Una bici eléctrica danesa en plena montaña mendocina: dos campañas distintas para que ese choque cultural hable solo.",
      en: "A Danish e-bike in the Mendoza Andes: two campaigns letting that cultural contrast do the talking."
    },
    description: {
      es: "Dirección creativa integral para el desembarco y consolidación de MATE Bike en Argentina. El proyecto se divide en dos grandes campañas complementarias: primero, el lanzamiento documental en cuatro capítulos audiovisuales ('From Copenhagen to Argentina'); luego, la campaña de temporada SS25 ('Chase the Sun'), construida alrededor de geometría de alto impacto, velocidad y movimiento constante.",
      en: "End-to-end creative direction for MATE Bike's arrival and consolidation in Argentina. The work unfolds across two major chapters: first, the four-part audiovisual launch ('From Copenhagen to Argentina'); second, the SS25 seasonal campaign ('Chase the Sun'), built on high-impact geometry, velocity, and constant motion."
    },
    unfilteredDescription: {
      es: "Con MATE hicimos el recorrido completo: primero los cuatro capítulos audiovisuales para presentar la marca en Argentina cruzando su ADN danés con la cordillera; después la campaña de temporada Chase the Sun, donde bajamos todo a movimiento, geometría y fotos con ritmo real.",
      en: "With MATE we did the full arc: first four short films introducing the brand in Argentina by crossing its Danish DNA with the Andes; then the Chase the Sun seasonal campaign built around real motion, geometry, and punchy photography."
    },
    directorsNote: {
      es: "El cruce entre diseño nórdico y montaña mendocina era el corazón de la campaña. La clave fue no disfrazarlo y dejar que contraste solo.",
      en: "The contrast between Nordic design and the Mendoza Andes was the whole point — we just let it breathe."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Producción General", name: "Agostina Savina, Claudia La Fata" },
      { role: "Diseño Gráfico", name: "Emiliana López" },
      { role: "Redacción", name: "Bernarda Bastías" },
      { role: "Dirección de Fotografía", name: "Martina Capalbo, Luciana Perviú" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/58907ab2-6394-4b81-880c-5fdcc95f3093_rwc_0x0x3832x2160x3832.jpg?h=8716645b8babebad0c9f17f06c77aa78",
    chapters: [
      {
        id: "mate-copenhagen",
        num: "01",
        title: { es: "From Copenhagen to Argentina", en: "From Copenhagen to Argentina" },
        desc: {
          es: "Campaña de lanzamiento en Mendoza narrada en cuatro capítulos audiovisuales: el viaje, el territorio, el artwork y la historia detrás de la marca.",
          en: "Launch campaign in Mendoza told across four audiovisual chapters: the journey, the territory, the artwork, and the story behind the brand."
        },
        media: [
          { type: "video", src: "https://www-ccv.adobe.io/v1/player/ccv/N2HcoDjKEpu/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 01 — THE JOURNEY" },
          { type: "video", src: "https://www-ccv.adobe.io/v1/player/ccv/AJzcn3exI9z/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 02 — THE TERRITORY" },
          { type: "video", src: "https://www-ccv.adobe.io/v1/player/ccv/5Y59N3qNFn-/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 03 — THE ARTWORK" },
          { type: "video", src: "https://www-ccv.adobe.io/v1/player/ccv/PywF2IdXGnT/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 04 — THE STORY" }
        ]
      },
      {
        id: "mate-chase-the-sun",
        num: "02",
        title: { es: "Chase the Sun — SS25", en: "Chase the Sun — SS25" },
        desc: {
          es: "Identidad en movimiento constante: el manifiesto SS25 de una generación que no espera que el día pase, sino que sale a perseguirlo.",
          en: "Identity in constant motion: the SS25 manifesto of a generation that refuses to wait for the day to pass."
        },
        media: [
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ac4042c6-992c-47e5-9002-07416a67d966.jpg?h=5c614e5b30189e75ff5c2ab3ca0c55de" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c4795e3d-6b0f-428e-a6ee-0c75f42ce99d.jpg?h=492bbf065c7a7968dd4ccc06012df283" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/24870f68-57f5-46e9-82ee-b279b948b956.jpg?h=9bf0fc3b9cecb3c0036c467b5d8feef7" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f7df5e37-e5a5-4ac4-9a9c-64f64e419a08.jpg?h=37ba662a004508e048beab7be20fed24" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/fdd94715-ad00-41ca-bee6-33222d960314.jpg?h=51c746f5e534b1dfba04ea52ad5fc25d" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c0e316a7-85a7-43f4-825d-4bd10b53ee5d.jpg?h=1ad3e96b26eca820d34ef8986a9af2cf" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c08f79a2-7c43-4461-89ad-ca1e239f1a1a.jpg?h=6d2835f9e1b22cc77ad47d07a9d0b7a6" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/27d1f679-6bf3-490a-9559-f7c28eb8a5c6.jpg?h=5a07fd716fcfe92dd613c35e6d95dc8f" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/8a669cb3-b38a-4ea7-9d02-6c76b3903c1e.jpg?h=7d33546ab0c7c5f6265aa94b828f48b5" },
          { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f4af7e97-bb1c-4f7c-8ffa-6a519f93c6ba.jpg?h=a336b2282e5a4557df45e9ff030939bb" }
        ]
      }
    ]
  },
  {
    id: "escorihuela-gascon",
    index: "02",
    featured: true,
    layout: "split-left",
    title: "ESCORIHUELA GASCÓN",
    client: "Bodega Escorihuela Gascón (1884)",
    location: "Mendoza · Global",
    year: "2025—2026",
    category: "campaigns",
    role: { es: "Dirección Creativa & Estrategia", en: "Creative Direction & Strategy" },
    discipline: { es: "Estrategia · Brandbook · Lanzamientos · Producciones", en: "Strategy · Brandbook · Launches · Productions" },
    tagline: {
      es: "Estrategia y dirección creativa integral para una bodega histórica de 1884: arquitectura de líneas, manual fotográfico, lanzamientos y producciones a gran escala.",
      en: "Strategy and full creative direction for a historic 1884 winery: portfolio architecture, photography manual, launches, and large-scale productions."
    },
    unfilteredTagline: {
      es: "Un laburo enorme de estrategia y dirección creativa para ordenar cómo se ve y habla una bodega de 1884 en todas sus líneas, desde megaproducciones de fotos hasta lanzamientos enteros.",
      en: "A huge strategy and creative direction process aligning how an 1884 winery looks and speaks across every line — from major shoots to full launch events."
    },
    description: {
      es: "Un proceso integral de estrategia y dirección creativa para redefinir cómo se ve, habla y se posiciona Escorihuela Gascón en todo su portfolio. Abarcó Brandbook, Manual Fotográfico, guidelines visuales por línea, una gran producción fotográfica integral multi-línea, el lanzamiento completo de Colección Rosaura (partiendo estratégicamente del efecto Lindy, con evento de lanzamiento y dos producciones fotográficas), Pequeñas Producciones, pauta en medios, videos educativos y ecosistema digital.",
      en: "An end-to-end strategy and creative direction process redefining how Escorihuela Gascón looks, speaks, and positions its entire portfolio. It spanned Brandbook, Photography Manual, line-by-line visual guidelines, a major cross-line photography production, the full Colección Rosaura launch (anchored in the Lindy effect with a launch event and two photo productions), Pequeñas Producciones, media, educational films, and digital."
    },
    unfilteredDescription: {
      es: "Acá metimos mucha cabeza estratégica antes de prender una cámara. Ordenamos el universo visual de toda la bodega, hicimos una producción fotográfica gigante que abarcó varias líneas (no solo una botella puntual) y para Colección Rosaura tomamos el efecto Lindy como punto de partida —lo que resiste el paso del tiempo— para armar la campaña, el evento de lanzamiento y dos producciones de fotos completas.",
      en: "We put a lot of strategic thinking into this before touching a camera. We aligned the winery's visual system across lines, ran a massive multi-line photo production, and for Colección Rosaura we used the Lindy effect as our conceptual starting point to shape the campaign, launch event, and two full photo shoots."
    },
    directorsNote: {
      es: "Actualizar una bodega con más de 140 años de historia sin perder su peso ni volverla un museo: ese fue el verdadero desafío estratégico.",
      en: "Updating a 140-year-old winery without losing its gravity or freezing it in a museum — that was the real strategic challenge."
    },
    credits: [
      { role: "Dirección Creativa & Estrategia", name: "Gianluca Gallerani" },
      { role: "Alcance", name: "Estrategia · Brandbook · Lanzamientos · Producciones" }
    ],
    cover: "./assets/escorihuela/rosaura-lanz-01.jpg",
    chapters: [
      {
        id: "eg-rosaura",
        num: "01",
        title: { es: "Colección Rosaura — Estrategia (Efecto Lindy) & Lanzamiento", en: "Colección Rosaura — Strategy (Lindy Effect) & Launch" },
        desc: {
          es: "Tomando el efecto Lindy como punto de partida —lo que perdura en el tiempo gana valor—, acompañamos la dirección estratégica y el evento de lanzamiento, realizamos dos producciones fotográficas completas para presentar los nuevos varietales de Rosaura.",
          en: "Using the Lindy effect as a strategic starting point — what endures gains value — we accompanied the strategic direction and launch event, and produced two full photo shoots to introduce Rosaura's new varietals."
        },
        media: [
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-01.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-02.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-05.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-06.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-03.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-04.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-07.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-lanz-08.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-01.jpg" },
          { type: "image", src: "./assets/escorihuela/rosaura-02.jpg" }
        ]
      },
      {
        id: "eg-produccion",
        num: "02",
        title: { es: "Producción Fotográfica Integral & Nuevo Lenguaje Visual", en: "Cross-Line Photography Production & Visual Language" },
        desc: {
          es: "Parte de una producción fotográfica a gran escala que abarcó múltiples líneas de la bodega (incluyendo Miguel Escorihuela Gascón), sentando las bases del Manual Fotográfico y los guidelines visuales.",
          en: "Part of a large-scale photography production spanning multiple winery lines (including Miguel Escorihuela Gascón), establishing the Photography Manual and visual guidelines."
        },
        media: [
          { type: "image", src: "./assets/escorihuela/foto2026-01.jpg" },
          { type: "image", src: "./assets/escorihuela/foto2026-02.jpg" },
          { type: "image", src: "./assets/escorihuela/foto2026-03.jpg" },
          { type: "image", src: "./assets/escorihuela/foto2026-04.jpg" },
          { type: "image", src: "./assets/escorihuela/foto2026-05.jpg" },
          { type: "image", src: "./assets/escorihuela/foto2026-06.jpg" }
        ]
      },
      {
        id: "eg-pp",
        num: "03",
        title: { es: "Pequeñas Producciones — Arte & Maridaje", en: "Pequeñas Producciones — Art & Pairing" },
        desc: {
          es: "Bodegones contemporáneos, textura gastronómica y dirección de arte táctil para la línea Pequeñas Producciones.",
          en: "Contemporary still-lifes, gastronomic texture, and tactile art direction for Pequeñas Producciones."
        },
        media: [
          { type: "image", src: "./assets/escorihuela/pp-04.jpg" },
          { type: "image", src: "./assets/escorihuela/pp-05.jpg" },
          { type: "image", src: "./assets/escorihuela/pp-06.jpg" },
          { type: "image", src: "./assets/escorihuela/pp-07.jpg" }
        ]
      }
    ]
  },
  {
    id: "estancia-vigil",
    index: "03",
    featured: true,
    layout: "split-right",
    livingCaseUrl: "./cases/estancia-vigil/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "ESTANCIA VIGIL",
    client: "Universo Vigil",
    location: "Los Cardales · Buenos Aires",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Universo de Marca · Identidad · Ilustración", en: "Brand Universe · Identity · Illustration" },
    tagline: {
      es: "Alta cocina de autor y vino donde el tiempo se detiene y manda la calma natural.",
      en: "High-end signature cuisine and wine where time stands still and natural calm rules."
    },
    unfilteredTagline: {
      es: "Armamos toda la identidad de Estancia Vigil pensando en esa calma de campo que te hace bajar un cambio apenas llegás.",
      en: "We built Estancia Vigil's entire identity around that countryside calm that slows your pulse the second you arrive."
    },
    description: {
      es: "Dirección creativa integral para Estancia Vigil en Los Cardales: desde la narrativa de marca hasta el sistema gráfico, la ilustración botánica y la experiencia visual de un espacio donde la gastronomía de autor dialoga con la quietud del campo bonaerense.",
      en: "End-to-end creative direction for Estancia Vigil in Los Cardales: from brand storytelling to graphic system, botanical illustration, and the visual atmosphere of a space where signature cuisine meets countryside stillness."
    },
    unfilteredDescription: {
      es: "Para Estancia Vigil en Los Cardales nos propusimos acompañar la experiencia real del lugar sin competirle: un logo limpio, ilustraciones botánicas con mucho oficio y piezas pensadas para que todo se sienta cálido, tranquilo y atemporal.",
      en: "For Estancia Vigil in Los Cardales we wanted the brand to accompany the place rather than compete with it: a clean mark, crafted botanical illustrations, and touchpoints that feel warm, calm, and timeless."
    },
    directorsNote: {
      es: "Si el lugar te baja las pulsaciones apenas entrás, la marca no puede gritarte como un cartel de liquidación.",
      en: "If the place slows your pulse the second you arrive, the brand can't yell like a clearance sign."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico & Ilustración", name: "Luciana Piazzoli" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0a576026-e38c-47a3-afd7-fab9c255c164_rwc_0x0x3832x2160x3832.jpg?h=3caa015be45d1e2214030e9dca1a4624",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d097fcf0-34ed-4827-a04d-de07ada1a843.jpg?h=35a1b38be47fb4803a7a053195e21ee3" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2ae774fc-2a3c-4e0d-a186-2583532504b2.gif?h=a15245f2c62c6a1e585d91de6e9179e8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/35076622-37d7-4c46-b595-344c366ef70d.jpg?h=29fc6c98afed723f205ac20ca9e8323f" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/da4e5c1e-40cf-4318-ac7d-fa6ee208e665.jpg?h=a8868730a0369a8842328c1be4ae394a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d09f4566-bdf7-468c-b64d-82aab3687089.jpg?h=6609e0db936cbf20da7e3385e9485b76" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/9e7f9e57-3edd-40bb-a4d4-52cd76f0ade5_rw_3840.jpg?h=a994fd7190ca184c37c5ff220125336d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ab66c908-c16d-465b-86d5-0da186fa2a85_rw_3840.jpg?h=bd7e77b000762e2b9a2c1476608cf697" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/07d3e81c-ff20-4e41-b08c-79506cbe8243_rw_3840.jpg?h=2ad8d583ff752790c88bb8b5a9498636" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/1ba00b70-05d5-4048-b465-23d6dfad1aa2.jpg?h=8c7501f8b37ce4d88fff48902d782995" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ea6c7289-6a45-48cd-824d-c7d9340fb1c3.jpg?h=aec711a62bec9eefa5a52746108c5caf" }
    ]
  },
  {
    id: "arda-bodegon",
    index: "04",
    featured: true,
    layout: "hero-wide",
    livingCaseUrl: "./cases/arda/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "ARDA — BODEGÓN DE FUEGO",
    client: "ARDA",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Branding · Gráfica Vernácula · Dirección de Arte", en: "Branding · Vernacular Graphics · Art Direction" },
    tagline: {
      es: "Bodegón contemporáneo: cocina casera cruzada con humor popular, ilustración expresiva y códigos pop.",
      en: "Contemporary bodegón: homemade tradition colliding with vernacular humor, expressive illustration, and pop cues."
    },
    unfilteredTagline: {
      es: "Un bodegón moderno con onda popular, humor y mucha calle: cocina rica sin caretearla.",
      en: "A modern bodegón with street humor and warmth — great food with zero pretense."
    },
    description: {
      es: "Dirección creativa integral para ARDA. Construimos un sistema visual descarado que mezcla la gráfica popular argentina, personajes ilustrados y guiños de cultura fast-food para reinterpretar el bodegón clásico con pulso contemporáneo y cero protocolo.",
      en: "End-to-end creative direction for ARDA. We built an irreverent visual system blending Argentine vernacular graphics, expressive characters, and fast-food visual cues to reimagine the classic bodegón with modern pulse and zero formality."
    },
    unfilteredDescription: {
      es: "Con ARDA nos divertimos muchísimo: mezclamos la gráfica de bodegón clásico con ilustraciones expresivas y guiños pop para armar una marca cercana, con humor y que te da ganas de sentarte a comer apenas la ves.",
      en: "ARDA was a blast: we mixed classic bodegón graphics with expressive illustration and pop cues to build a warm, witty brand that makes you want to pull up a chair right away."
    },
    directorsNote: {
      es: "Dirección creativa aplicada a comer rico sin ponerse corbata ni hacerse el chef parisino.",
      en: "Creative direction applied to eating well without wearing a tie or pretending to be in Paris."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" },
      { role: "Dirección de Arte Foto", name: "Martina Capalbo" },
      { role: "Fotografía", name: "Santiago Mañanet" },
      { role: "Copywriting", name: "Bernarda Bastías" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/e8932974-ce53-4fb4-87a8-c83956b50411_car_16x9.jpg?h=19521f64d9392ad04b251c3d62892cf4",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/13260141-d353-43f8-8027-e7ac0b0868c8.jpg?h=47d3e03eb6904184ec90bf1c220e2871" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d08ce467-e705-4db8-8433-efbf6cd17ea0.jpg?h=7ae5ecfe5674561b07809ca7bda817e8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b9ce45ed-23c2-4fd7-812f-ff9c54ef84fc.jpg?h=f10f9543c884603e10231ec3113263cf" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/fdd1692f-a1ca-48b5-b76d-18c8232b1eb3.jpg?h=f67fd8fab72e58f3f125b4ec3168b4c6" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/58b057ff-921b-4056-9925-db1883252288.jpg?h=674955ea84e3756e6dab8d0a18938fa0" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/04836ab7-c3bb-432d-ac7b-52e90765f5f4.jpg?h=82a249fe47a674d67bdbef09f01d0953" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5c5e126b-bf3c-49fc-8a53-611727e2b59e.jpg?h=d749d936defe770f6ec6e883fdb338de" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/877661d3-4704-4e4a-a11e-51c5db8d9e5d.jpg?h=5294467bcd0f1f82997ccbe8e0233ca8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d06db981-f653-4d3b-862e-0287fbae86c5.jpg?h=708720f17ab658d82639cb15f835d667" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/67661dca-a1f8-496a-8ad4-097cd4133a78.jpg?h=17d658d6420a664dc0bba1e009adbcc2" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ae08966d-8542-4d6b-af47-1212a563d0ec.jpg?h=568a0ee0c6e7293728fa91c293f8ee5a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ecf76544-2f94-457d-92a8-38e67435662b.jpg?h=929380a843c566c31e7ce32e3844d9a8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d364e980-fc00-439a-b694-6b20ca92fd21.jpg?h=6a03f08b871266d355b47d5f5004e0a4" }
    ]
  },
  {
    id: "chipiron",
    index: "05",
    featured: true,
    layout: "split-left",
    livingCaseUrl: "./cases/chipiron/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "CHIPIRÓN",
    client: "Francisco Rosat & Ale Vigil",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad de Marca · Dirección de Arte · Fotografía", en: "Brand Identity · Art Direction · Photography" },
    tagline: {
      es: "Cocina de mar atlántica aterrizada en plena tierra de vinos mendocina.",
      en: "Atlantic seafood cuisine landing right in the heart of Mendoza wine country."
    },
    unfilteredTagline: {
      es: "Cocina de mar en plena tierra de vinos: armamos una identidad fresca, luminosa y sin caer en el cliché del ancla.",
      en: "Atlantic seafood in the middle of wine country: a fresh, bright identity without a single nautical cliché."
    },
    description: {
      es: "Dirección creativa, universo gráfico y fotografía para el proyecto gastronómico de Francisco Rosat y Alejandro Vigil. Tradujimos la frescura salina del Atlántico y el desenfado marino en un sistema editorial limpio, vibrante y memorable.",
      en: "Creative direction, graphic universe, and photography for the seafood dining concept by Francisco Rosat and Alejandro Vigil. We translated Atlantic salinity and maritime ease into a crisp, memorable editorial identity."
    },
    unfilteredDescription: {
      es: "Un proyecto de Francisco Rosat y Ale Vigil para traer el mar a Mendoza. En vez de irnos a lo obvio, trabajamos una estética súper limpia, con fotos frescas y un sistema gráfico que respira aire de costa con naturalidad.",
      en: "A project by Francisco Rosat and Ale Vigil bringing the ocean to Mendoza. Instead of going obvious, we built a super clean look with crisp photography that breathes coastal ease naturally."
    },
    directorsNote: {
      es: "Traer cocina de mar a una provincia sin mar podía salir muy mal. La clave fue cero anclas de cotillón y mucho criterio.",
      en: "Bringing seafood to a landlocked province could have gone sideways. Zero nautical clichés did the trick."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte", name: "Luciana Piazzoli" },
      { role: "Diseño Gráfico", name: "Luciana Piazzoli, Facundo Alario" },
      { role: "Dirección de Arte Foto", name: "Luciana Perviú, Martina Capalbo" },
      { role: "Fotografía", name: "Florencia Groppa" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/92ae872f-1969-411a-984c-ccbd82d6a87e_rwc_0x0x3832x2160x3832.jpg?h=994c44730d798e94cced9fa233cfd4a6",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/38b5da6e-846f-41f8-b5fb-1c2dcf1c626d.jpg?h=9f6254e27741ae57b0a3df662d63e157" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a08051b4-0fe5-43ac-8cb6-fb43f1d0164d.gif?h=039a39adedec67786762fad91a294b58" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5e8ad5f9-a8c9-409b-b9b7-a22e553a8af2.jpg?h=064da90288519f61b9c2a310cc716393" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/322c0ca4-86ed-48d9-99d7-bc0634897a44.jpg?h=f2af4755cc2f30c7c8fa2bcf5e9045e3" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/05b47bc3-f78b-4eee-9927-16a5158164f0.jpg?h=5c496e7a141416aed230078099e29493" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b74b3100-d1ae-48f9-b9f2-a1af71146c22.jpg?h=efc8551df511af09b03f95ae9240880d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/569221da-732c-46cc-b650-fd061669ac7d.jpg?h=09193fc0cd1b8cd43eff0f76b4afab49" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/853b02ab-a38b-41b4-97d2-7d740666b1fc.jpg?h=fe715aab7c826dd47224c006115ce2ff" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/059cc0fa-0d13-48fc-9176-62ecd5d03721.jpg?h=45a17d7f1f646276606529fdfe520237" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/dfe770bd-a8a5-43a3-8208-33f543fa409f.jpg?h=ee7ad37559b532bc085b90dbb5697b4f" }
    ]
  },
  {
    id: "parley",
    index: "06",
    featured: true,
    layout: "split-right",
    liveIsoStage: true,
    livingCaseUrl: "./cases/parley/index.html",
    livingCaseBadge: { es: "CASO VIVO · 8 SECCIONES", en: "LIVING CASE · 8 SECTIONS" },
    title: "PARLEY — ALTA COCTELERÍA",
    client: "Parley",
    location: "Mendoza · Argentina",
    year: "2025—2026",
    category: "branding",
    role: { es: "Dirección Creativa & Estrategia", en: "Creative Direction & Strategy" },
    discipline: { es: "Identidad · Estrategia · Sistema Gráfico · Aplicaciones", en: "Identity · Strategy · Graphic System · Applications" },
    tagline: {
      es: "Alta coctelería [Sin derecho de admisión]: identidad nocturna, roja y filosa bajada a cada objeto de barra y a un caso interactivo vivo.",
      en: "High-end mixology [No admission rules]: sharp crimson nocturnal identity built into every bar touchpoint and a live interactive case."
    },
    unfilteredTagline: {
      es: "Un bar en la Arístides que se plantó contra los clones nocturnos: tinta roja, tipografía con filo y cero pose.",
      en: "An Arístides bar that refused the nightlife clone template: crimson ink, sharp type, zero pretense."
    },
    description: {
      es: "Dirección creativa integral, posicionamiento y manual vivo para Parley. Desarrollamos una identidad provocadora en rojo carmesí (#A52D2E), crema y negro que vive en el monograma doble P, sellos, gráfica de ficción distópica, posavasos, cartas texturadas, fósforos, tote bags, uniformes y activaciones de lanzamiento.",
      en: "End-to-end creative direction, positioning, and living brand book for Parley. We crafted a provocative crimson (#A52D2E), cream, and black identity across a double-P monogram, seals, dystopian-fiction art direction, coasters, textured menus, matchboxes, tote bags, uniforms, and launch activations."
    },
    unfilteredDescription: {
      es: "La noche mendocina estaba llena de bares copiándose el mismo molde industrial tibio. Con Parley quemamos ese manual: tinta roja, tipografía con filo y una regla clara — venís a tomar en serio y conversar, o te vas a otro lado.",
      en: "Mendoza nightlife was full of bars copying the exact same warm-industrial template. With Parley we burned that playbook: crimson ink, sharp typography, and a clear rule — come for a real drink and conversation, or go somewhere else."
    },
    directorsNote: {
      es: "La tregua es obligatoria, la decisión es ¿con qué? Un bar con postura real no necesita pedir permiso.",
      en: "The truce is mandatory, the choice is with what? A bar with a real stance doesn't ask for permission."
    },
    credits: [
      { role: "Dirección Creativa & Estrategia", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" }
    ],
    cover: "./assets/parley/iso-animado.svg",
    media: [
      { type: "image", src: "./assets/parley/iso-animado.svg" },
      { type: "image", src: "./assets/parley/01.jpg" },
      { type: "image", src: "./assets/parley/02.png" }
    ]
  },

  // =========================================================================
  // ARCHIVO INTEGRAL (AGRUPADO POR CLIENTE + MOCKUPS EDITORIALES + CATEGORÍAS CLARAS)
  // =========================================================================
  {
    id: "burgerhood",
    index: "07",
    featured: false,
    title: "BURGERHOOD — CAMPAÑAS",
    client: "Burgerhood",
    location: "Mendoza · Argentina",
    year: "2024—2025",
    category: "campaigns",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "4 Campañas · Dirección de Arte & Fotografía", en: "4 Campaigns · Art & Photo Direction" },
    tagline: {
      es: "Dirección creativa de cuatro universos visuales para la misma marca: Foodporn, Club House, Halloween y College.",
      en: "Creative direction across four distinct visual worlds for one brand: Foodporn, Club House, Halloween, and College."
    },
    unfilteredTagline: {
      es: "Cuatro campañas distintas para Burgerhood jugando a cambiar de estética en cada lanzamiento sin perder la esencia de la marca.",
      en: "Four different campaigns for Burgerhood, shifting worlds on every launch without losing the brand's soul."
    },
    description: {
      es: "Dirección creativa continua para Burgerhood. En lugar de repetir la misma fórmula publicitaria, cada lanzamiento construye su propio imaginario cultural — del deseo crudo de Foodporn al club privado, el terror pop de Halloween y la estética varsity de College — manteniendo intacta la actitud callejera de la marca.",
      en: "Ongoing creative direction for Burgerhood. Instead of repeating one safe formula, each launch builds its own cultural world — from raw Foodporn desire to private Club House, pop-horror Halloween, and varsity College — while keeping the brand's unmistakable street attitude."
    },
    unfilteredDescription: {
      es: "Con Burgerhood venimos armando campañas distintas para cada momento del año: desde fotos bien cercanas y tentadoras en Foodporn hasta universos temáticos enteros como Club House, Halloween y College. La idea siempre fue no aburrir ni repetir la misma receta.",
      en: "With Burgerhood we've built a fresh campaign world for every moment of the year — from close-up Foodporn shots to full themed worlds like Club House, Halloween, and College. The goal was simple: never repeat the same tired recipe."
    },
    directorsNote: {
      es: "Si una foto de hamburguesa no te da hambre al instante, probablemente la produjeron demasiado fría.",
      en: "If a burger shot doesn't make you hungry immediately, it was probably over-staged."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Fotografía (Foodporn)", name: "@road.films" }
    ],
    cover: "./assets/burgerhood-foodporn/01.jpg",
    chapters: [
      {
        id: "bh-foodporn",
        num: "01",
        title: { es: "Foodporn (2025)", en: "Foodporn (2025)" },
        desc: {
          es: "Planos cerrados, brillo real, cero comida de plástico y deseo sin culpa.",
          en: "Tight macro framing, real shine, zero plastic food styling, pure appetite."
        },
        media: [
          { type: "image", src: "./assets/burgerhood-foodporn/01.jpg" },
          { type: "image", src: "./assets/burgerhood-foodporn/02.jpg" },
          { type: "image", src: "./assets/burgerhood-foodporn/03.jpg" },
          { type: "image", src: "./assets/burgerhood-foodporn/04.jpg" },
          { type: "image", src: "./assets/burgerhood-foodporn/05.jpg" },
          { type: "image", src: "./assets/burgerhood-foodporn/06.jpg" }
        ]
      },
      {
        id: "bh-clubhouse",
        num: "02",
        title: { es: "Club House", en: "Club House" },
        desc: {
          es: "Estética de club privado cruzada con cultura burger y dirección de casting editorial.",
          en: "Private clubhouse aesthetic colliding with burger culture and editorial casting."
        },
        media: [
          { type: "image", src: "./assets/burgerhood-clubhouse/01.jpg" },
          { type: "image", src: "./assets/burgerhood-clubhouse/02.jpg" },
          { type: "image", src: "./assets/burgerhood-clubhouse/03.jpg" },
          { type: "image", src: "./assets/burgerhood-clubhouse/04.jpg" },
          { type: "image", src: "./assets/burgerhood-clubhouse/05.jpg" },
          { type: "image", src: "./assets/burgerhood-clubhouse/06.jpg" }
        ]
      },
      {
        id: "bh-halloween",
        num: "03",
        title: { es: "Halloween — Smokey Secret", en: "Halloween — Smokey Secret" },
        desc: {
          es: "Terror pop, humor negro y edición limitada Smokey Secret con iluminación cinematográfica.",
          en: "Pop horror, dark humor, and the Smokey Secret limited edition shot with cinematic lighting."
        },
        media: [
          { type: "image", src: "./assets/burgerhood-halloween/01.jpg" },
          { type: "image", src: "./assets/burgerhood-halloween/02.jpg" },
          { type: "image", src: "./assets/burgerhood-halloween/03.jpg" },
          { type: "image", src: "./assets/burgerhood-halloween/04.jpg" },
          { type: "image", src: "./assets/burgerhood-halloween/05.jpg" },
          { type: "image", src: "./assets/burgerhood-halloween/06.jpg" }
        ]
      },
      {
        id: "bh-college",
        num: "04",
        title: { es: "College", en: "College" },
        desc: {
          es: "Códigos varsity y nostalgia universitaria pasados por el filtro irreverente de Burgerhood.",
          en: "Varsity codes and campus nostalgia run through Burgerhood's irreverent filter."
        },
        media: [
          { type: "image", src: "./assets/burgerhood-college/01.jpg" },
          { type: "image", src: "./assets/burgerhood-college/02.jpg" },
          { type: "image", src: "./assets/burgerhood-college/03.jpg" },
          { type: "image", src: "./assets/burgerhood-college/04.jpg" },
          { type: "image", src: "./assets/burgerhood-college/05.jpg" },
          { type: "image", src: "./assets/burgerhood-college/06.jpg" }
        ]
      }
    ]
  },
  {
    id: "steel-design",
    index: "08",
    featured: false,
    title: "STEEL DESIGN",
    client: "Steel Design — Estructuras Inteligentes",
    location: "Mendoza · Argentina",
    year: "2025",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Manual de Fotografía · Voz y Tono", en: "Identity · Photography Guide · Voice & Tone" },
    tagline: {
      es: "Precisión arquitectónica y sistema de marca contundente para construcción inteligente en acero.",
      en: "Architectural precision and bold brand architecture for intelligent steel-frame construction."
    },
    description: {
      es: "Dirección creativa integral para Steel Design — Estructuras Inteligentes. Elevamos una marca del rubro constructivo al nivel de un estudio de arquitectura contemporánea a través de su Manual de Marca, Manual de Fotografía, Manual de Voz y Tono, presencia en obra y campaña de vía pública.",
      en: "End-to-end creative direction for Steel Design — Intelligent Structures. We elevated a construction brand to contemporary architecture standards across its Brand Manual, Photography Guide, Voice & Tone Manual, on-site signage, and OOH campaign."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "./assets/steel-design/mockup-01.jpg",
    media: [
      { type: "image", src: "./assets/steel-design/mockup-01.jpg" },
      { type: "image", src: "./assets/steel-design/mockup-02.jpg" },
      { type: "image", src: "./assets/steel-design/mockup-03.jpg" }
    ]
  },
  {
    id: "chapas",
    index: "09",
    featured: false,
    livingCaseUrl: "./cases/chapas/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "CHAPAS — COCINA & BAR",
    client: "Chapas MDZ",
    location: "Mendoza · Argentina",
    year: "2025",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Branding · Arquitectura · Fachada · Carta", en: "Branding · Architecture · Facade · Menu" },
    tagline: {
      es: "Identidad gastronómica y dirección espacial pensada desde la esquina nocturna hasta la carta de vinos.",
      en: "Gastronomic identity and spatial direction crafted from the twilight corner facade to the wine list."
    },
    description: {
      es: "Dirección creativa integral para Chapas Cocina & Bar en Mendoza: brandbook, arquitectura e interiorismo, cartelería de fachada, cartas de comida y vinos, ilustraciones propias y manual de comunicación en redes sociales.",
      en: "Comprehensive creative direction for Chapas Cocina & Bar in Mendoza: brandbook, architecture & interiors, facade signage, food & wine menus, bespoke illustration, and social media playbook."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "./assets/chapas/mockup-01.jpg",
    media: [
      { type: "image", src: "./assets/chapas/mockup-01.jpg" },
      { type: "image", src: "./assets/chapas/mockup-02.jpg" },
      { type: "image", src: "./assets/chapas/01.jpg" },
      { type: "image", src: "./assets/chapas/02.jpg" },
      { type: "image", src: "./assets/chapas/03.jpg" }
    ]
  },
  {
    id: "socrates",
    index: "10",
    featured: false,
    livingCaseUrl: "./cases/socrates/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "SÓCRATES",
    client: "Sócrates",
    location: "Mendoza · Argentina",
    year: "2025",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Arquigrafía · Packaging · RRSS", en: "Identity · Wayfinding · Packaging · Social" },
    tagline: {
      es: "Sistema de marca integral: arquigrafía, vidrieras, vajilla, uniformes, packaging kraft y comunicación digital.",
      en: "Complete brand system spanning architectural signage, storefronts, tableware, uniforms, kraft packaging, and social."
    },
    description: {
      es: "Dirección creativa, manual de marca y ecosistema visual completo para Sócrates. Un sistema gráfico versátil que convive con la misma fuerza en la arquitectura del local, los uniformes, el packaging de papel kraft y la grilla de redes sociales.",
      en: "Creative direction, brand manual, and complete visual ecosystem for Sócrates — built to perform seamlessly across interior signage, staff uniforms, kraft packaging, and social media."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "./assets/socrates/rrss-02.jpg",
    media: [
      { type: "image", src: "./assets/socrates/rrss-02.jpg" },
      { type: "image", src: "./assets/socrates/rrss-03.jpg" },
      { type: "image", src: "./assets/socrates/rrss-04.jpg" },
      { type: "image", src: "./assets/socrates/rrss-05.jpg" },
      { type: "image", src: "./assets/socrates/01.jpg" }
    ]
  },
  {
    id: "chama-santuario",
    index: "11",
    featured: false,
    livingCaseUrl: "./cases/chama/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "CHAMA — SANTUARIO",
    client: "CHAMA Santuario de Fuego",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Diseño Espacial · Film", en: "Identity · Spatial Direction · Film" },
    tagline: {
      es: "Un santuario gastronómico construido alrededor de la leyenda del monstruo de fuego.",
      en: "A fire-focused gastronomic sanctuary built around the legend of a fire monster."
    },
    description: {
      es: "Dirección creativa, identidad y bajada espacial para CHAMA en Mendoza. Texturas orgánicas, materiales nobles, piezas audiovisuales y un imaginario mítico alrededor del fuego como ritual de encuentro.",
      en: "Creative direction, brand identity, and spatial design for CHAMA in Mendoza. Organic textures, warm raw materials, film, and a mythic fire-centered narrative."
    },
    directorsNote: {
      es: "Restaurantes con fuego en Mendoza hay uno por cuadra. La única salida digna era inventarle su propia mitología.",
      en: "Fire restaurants in Mendoza are on every corner. The only dignified move was inventing its own mythology."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" },
      { role: "Comunicación", name: "Bernarda Bastías" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0b5a858c-5037-437b-b317-7aafb5cc811d_rwc_0x0x1916x1080x1916.png?h=82ddf0bec1fb1e497039376f77be9a38",
    media: [
      { type: "video", src: "https://player.vimeo.com/video/1047242842?background=1&muted=1&autoplay=1&quality=1080p&loop=1&autopause=0", caption: "FILM — SANTUARIO DE FUEGO" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2cc984eb-986d-4ae6-8016-82dc473e71c6.png?h=7b1e9b50df3d4b8a5c05483c2d060794" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/e4b6edcd-401b-49ea-b7de-ef7cfea74f7d.gif?h=7f9dbbfa8a60dfcaf9cdd982f189cd27" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6d296833-15ad-4d7c-9923-ad87b6372665.jpg?h=57db004d423d93a4e4e922e687115940" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/65e94950-4da9-4e6e-b471-e631362d6c7f.jpg?h=e62b8072fa37a4af22180405ae835953" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f7a98e34-fae6-458e-8e41-3f58284db334.jpg?h=78664855089e64ba308dc4929515ac66" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/dc05c7de-adb8-4b6c-8aa0-de60cf924677.jpg?h=7bb10def9e4f5cfce48d7ec9a108ad02" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6cc06f66-1f42-4bb6-83dc-dddc4545f479.jpg?h=51948667be575921a24cd7efb68ed25d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/8987e7d4-67a4-4f9b-9c72-0093031272e0.jpg?h=0cb732d1d27b37975cf06befd3aaf0d3" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/9985745a-36fa-421d-8283-6cd581abf21e_rw_1200.gif?h=e4e66a80766e9d483bff4912bb71204d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d6a934a0-5879-4b8b-a77e-7aedede09663_rw_1920.jpg?h=413af8fb1e82e3a34588eae6f78f08de" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2379ac0e-b485-4104-9f87-abd2cab2fa82.jpg?h=5360e2ccb36043c991aecbfa8285b1c0" }
    ]
  },
  {
    id: "el-vaqueano",
    index: "12",
    featured: false,
    livingCaseUrl: "./cases/el-vaqueano/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "EL VAQUEANO",
    client: "El Vaqueano Carnes Premium",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad Visual · Tono de Marca · Packaging", en: "Visual Identity · Brand Voice · Packaging" },
    tagline: {
      es: "Estética cruda y frontal para una casa de carnes premium sin adornos innecesarios.",
      en: "Raw, frontal aesthetic for a premium meat house with zero unnecessary ornament."
    },
    description: {
      es: "Rojo sangre profundo, negro y hueso. Un símbolo bovino frontal, tipografía contundente y un copy directo que devuelve carácter y respeto al oficio carnicero.",
      en: "Deep meat red, black, and bone. A frontal bovine emblem, bold typography, and direct copy that brings character back to the butcher's craft."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/39372d9d-f6fe-4848-8069-57f7f99674e4_rwc_0x0x3832x2160x3832.jpg?h=876f813238b30bc33a173fc901a17f64",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5054161d-809c-4d7e-ac59-81b1b7a2a101.gif?h=d0b5b02d31d75ab0ba8da9f326c8a29b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/08fa11c3-f3f9-4e23-8d56-95a2328568ad.jpg?h=116c178bbcfd6b81df7c3aed0ebbc1ad" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/3cb9a7ed-020d-4a19-83d0-6a88781690b3.jpg?h=d0b462b9f742bc32fad1af841037da13" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a0357a49-9107-4ab5-ad9d-ccb95b87fd54.jpg?h=467248af33cf411722a2b6d6af589670" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/06f3141c-55ab-4384-9766-0c65a1d42a8a.jpg?h=a2de2ab7d561b042ca9e16cd9568f83b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/68f9c336-4bb5-41f9-883e-23d6e2991af5.jpg?h=18c83f7ac3de3b2093d2db9c4e4f0c1f" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5a872567-c57a-4473-8bbe-2d4d3cbec0ab.jpg?h=97ae6eaf987410ad4b4d0f46df78e70a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2dc1e1fc-7d38-4fee-bd23-7f3b7f117bf7.jpg?h=5dc1805606d38e45052d709a6a5a7fca" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/949c036e-7a1f-40ae-98ce-1338087da3d3.jpg?h=e1b3a56573e804f60009a83e0da05ee8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b257cbf1-4048-43a7-94af-29f685483ac3.jpg?h=3e327643dbe1e87e74925fef1b36bee9" }
    ]
  },
  {
    id: "box-arquitectura",
    index: "13",
    featured: false,
    livingCaseUrl: "./cases/box/index.html",
    livingCaseBadge: { es: "CASO VIVO · 8 SECCIONES", en: "LIVING CASE · 8 SECTIONS" },
    title: "BOX — ARQUITECTURA",
    client: "BOX Arquitectura",
    location: "Mendoza · Argentina",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Creativa & Estrategia", en: "Creative Direction & Strategy" },
    discipline: { es: "Branding · Arquitectura · Sistema Gráfico · Aplicaciones", en: "Branding · Architecture · Visual System · Applications" },
    tagline: {
      es: "Arquitectura comercial e institucional: precisión técnica, retícula viva y un sistema gráfico sin adornos.",
      en: "Commercial and institutional architecture: technical precision, live grid, and an unadorned visual system."
    },
    unfilteredTagline: {
      es: "Un estudio de arquitectura ordenado desde el oficio y la obra real, sin humo ni renders genéricos.",
      en: "An architecture studio anchored in craft and real construction, zero fluff or generic renders."
    },
    description: {
      es: "Dirección creativa integral e identidad visual para BOX Arquitectura. Construimos un sistema sobrio en blanco, negro, azul técnico (#144391) y rojo (#AD1A18) aplicado a planos, papelería, carpetas institucionales, señalética y presencia digital.",
      en: "End-to-end creative direction and visual identity for BOX Arquitectura. A crisp system in white, black, technical blue (#144391), and red (#AD1A18) applied across blueprints, stationery, institutional folders, signage, and digital."
    },
    directorsNote: {
      es: "Cuando un estudio proyecta espacios reales para marcas exigentes, su identidad tiene que respirar la misma precisión estructural.",
      en: "When a studio designs real spaces for demanding brands, its identity must carry the same structural precision."
    },
    credits: [
      { role: "Dirección Creativa & Estrategia", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" }
    ],
    cover: "./cases/box/assets/foto-espacio-havanna.jpg",
    media: [
      { type: "image", src: "./cases/box/assets/foto-espacio-havanna.jpg" },
      { type: "image", src: "./cases/box/assets/app-papeleria-planos.jpg" },
      { type: "image", src: "./cases/box/assets/app-carpetas-institucionales.jpg" }
    ]
  },
  {
    id: "mr-pedro",
    index: "14",
    featured: false,
    livingCaseUrl: "./cases/mr-pedro/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "MR. PEDRO — COCINA ARGENTINA",
    client: "Mr. Pedro",
    location: "Mendoza · Argentina",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Creativa & Estrategia", en: "Creative Direction & Strategy" },
    discipline: { es: "Branding · Ilustración · Packaging · Indumentaria", en: "Branding · Illustration · Packaging · Apparel" },
    tagline: {
      es: "La buena vida sucede acá. Todos los días. Identidad cálida, criolla y gráfica modular para cocina argentina.",
      en: "The good life happens here. Every day. Warm Argentine identity with modular tile graphics and craft."
    },
    unfilteredTagline: {
      es: "Cocina argentina de todos los días sin solemnidad ni poses: verde profundo, crema, ocre y humor bien nuestro.",
      en: "Everyday Argentine food without stiffness: deep green, cream, ochre, and local wit."
    },
    description: {
      es: "Dirección creativa e identidad visual para Mr. Pedro. Desarrollamos un universo gráfico en verde (#3A5635), crema (#F4E2D0), ocre (#D57B0E) y rojo (#870E08) con azulejos modulares, ilustraciones propias, fajas de packaging, uniformes y piezas de salón.",
      en: "Creative direction and visual identity for Mr. Pedro. A graphic universe in green (#3A5635), cream (#F4E2D0), ochre (#D57B0E), and red (#870E08) spanning modular tiles, custom illustration, packaging bands, uniforms, and floor pieces."
    },
    directorsNote: {
      es: "La buena vida no necesita manteles almidonados. Necesita carácter, oficio y calidez real.",
      en: "The good life doesn't need starched tablecloths. It needs character, craft, and real warmth."
    },
    credits: [
      { role: "Dirección Creativa & Estrategia", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "PAGE." }
    ],
    cover: "./cases/mr-pedro/assets/app-clasicos-sello.jpg",
    media: [
      { type: "image", src: "./cases/mr-pedro/assets/app-clasicos-sello.jpg" },
      { type: "image", src: "./cases/mr-pedro/assets/app-packaging-faja.jpg" },
      { type: "image", src: "./cases/mr-pedro/assets/app-uniformes.jpg" }
    ]
  },
  {
    id: "kuro-fuego",
    index: "15",
    featured: false,
    title: "KURO — RESTAURANT DE FUEGO",
    client: "KURO",
    location: "Cuyo · Mendoza",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Ilustración al Carbón · Dirección Foto", en: "Identity · Charcoal Illustration · Photo Direction" },
    tagline: {
      es: "Vino, brasas y encuentro: trazos al carbón y texturas terrosas con calma ceremonial.",
      en: "Wine, embers, and gathering: hand-drawn charcoal strokes and earthy textures with quiet ceremony."
    },
    description: {
      es: "Dirección creativa integral para KURO. Una identidad táctil y sobria que une la gastronomía de fuego con la cultura vitivinícola cuyana a través de ilustración manual y fotografía atmosférica.",
      en: "Comprehensive creative direction for KURO. A tactile, understated identity uniting fire gastronomy and Mendoza wine culture through charcoal illustration and atmospheric photography."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" },
      { role: "Dirección de Arte Foto", name: "Martina Capalbo, Luciana Perviú" },
      { role: "Fotografía", name: "Florencia Groppa, Maira García" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/15b11970-6567-4f06-9b43-159cfa79ee21_rwc_0x0x3832x2160x3832.jpg?h=9f4aeb96daa16aa418057461d3f5a3b0",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0530b2c0-651c-454e-a46b-78b6555c01b5.jpg?h=e06f11841a797ba0026de61dee2214ca" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b3ad42e9-3ec1-4846-a123-b7a48d8e8af2.jpg?h=c382f1123bf2a31dca9d4408d8aad7d8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d1d1c4b7-5ee3-4a8d-8f97-7711985263da.jpg?h=0856af7cb073995812d521592bc2a354" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5c8cb620-ef58-47b8-887a-53eb530f199f.jpg?h=ec4284741e7ae993978eab034e966905" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0f2186b4-c616-4c42-b906-4ad5fb666dc8.jpg?h=f3352fcd42d43bc1d39fabf15177dc8b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/144a5375-a15e-4862-803b-685c077d932e.jpg?h=0170bf661539f0e2e7038804924db18d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/30ea6d24-820c-40b7-be88-f476fa16bb8d.jpg?h=305cf6d401decf4a18ff6f9aa526e049" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2760453f-bf3d-41a2-b263-674351e62174.jpg?h=8deb57e8f2ccf0d874a6260f770d2398" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/1c444220-dd6e-4509-9db4-8f5eead67f43.jpg?h=45d2aea21d6b7eaf41ddbe07b0e8131f" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/40216031-277b-4c45-b560-cf851e2f383a.jpg?h=0de9ef13a4f4eb1988a670349faa22b6" }
    ]
  },
  {
    id: "manga-club",
    index: "14",
    featured: false,
    title: "MANGA — CAKE & PANCITO CLUB",
    client: "Manga",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Ilustración · Tono de Voz", en: "Identity · Illustration · Brand Voice" },
    tagline: {
      es: "Identidad fresca, amarilla y urbana con humor ilustrado a mano que rompe la pastelería de vitrina.",
      en: "Fresh, vibrant yellow urban identity with hand-drawn humorous illustrations breaking display-case pastry clichés."
    },
    description: {
      es: "Dirección creativa e identidad visual para un club de delivery de tortas y panificados. Paleta vibrante, ilustraciones irreverentes y un tono de voz cercano pensado para destacar en la calle y en el feed.",
      en: "Creative direction and visual identity for a cake and baked-goods delivery club — vibrant palette, irreverent illustration, and witty voice built to stand out on the street and the feed."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" },
      { role: "Comunicación", name: "Bernarda Bastías" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b6d2b977-1fff-406b-914b-96b3e6668146_rwc_0x0x3834x2161x3834.jpg?h=90e0e7a7dfe227f5cbf923efef4eba2b",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/91c8cf33-1023-475f-a5b6-88cbdec0a1f8.jpg?h=99400df3e525f9f12e9246a5c36c3da5" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c1314633-66f4-4d06-b339-c56c06c77655.gif?h=d74412c0f952ff572b700d28a293a352" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2de97c10-c13b-421c-81ec-478408d3ccbf.jpg?h=96a04353e767a6c5ad6a4fc3403e13e6" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/13d587b3-1ce4-4b99-8236-f37543fe6ea9.jpg?h=6850c6414f4b32b8462c1731ff8a104d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/9e1364f3-db88-4675-8ef8-cae6cb023738.jpg?h=d1b587f0ac8495461f79c0c171d736da" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/30955025-baab-403d-9084-1fee72571e39.gif?h=8b208c721291fe64646fcdee38ce1e91" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a088e4b1-16d4-4592-b117-3edc721af37f.jpg?h=3b0321e3ff619ad7eae1663d2e4f5088" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6d5e63da-765c-4548-ad4a-8fec5f01190e.jpg?h=cee5035225adeff8eafe64b8dfc5c2ae" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/4e4be9ed-875b-4d95-ba65-b49cbb27854c.jpg?h=5946789a55d37a0fd173999be011a1c5" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/cb4d49e6-8e07-4791-8c22-b6f1d554bb61.jpg?h=d4266ba0bf5a40725b94448a7766d639" }
    ]
  },
  {
    id: "torito-steak-house",
    index: "15",
    featured: false,
    title: "TORITO STEAK HOUSE",
    client: "Torito Steak House",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Rediseño de Marca · Film · Fotografía", en: "Brand Redesign · Film · Photography" },
    tagline: {
      es: "Parrilla argentina contemporánea con identidad renovada, piezas audiovisuales y narrativa inclusiva.",
      en: "Contemporary Argentine grill with refreshed identity, films, and inclusive culinary storytelling."
    },
    description: {
      es: "Rediseño integral de logotipo, branding, storytelling, dirección de arte, videos y fotografía para Torito Steak House.",
      en: "Comprehensive logo redesign, branding, storytelling, art direction, films, and photography for Torito Steak House."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Guillermo Reale" },
      { role: "Dirección de Arte Foto", name: "Luciana Perviú, Martina Capalbo" },
      { role: "Fotografía", name: "Florencia Groppa" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/30f2ec2c-1baa-4512-baed-24b3871d6073_rwc_0x0x3832x2160x3832.jpg?h=312f73a282c66e0bb5f201cb3ea6892f",
    media: [
      { type: "video", src: "https://player.vimeo.com/video/950745141?h=5b573e21a2&autoplay=1&loop=1&title=0&byline=0&portrait=0&muted=1", caption: "FILM 01 — TORITO STEAK HOUSE" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/db324214-3b6d-439a-ab54-92904640c030.jpg?h=7d7ea1cd87d2213ddeb7a23a3e8224c2" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/8af83a08-e085-414c-b972-6ec1e31b9f47.jpg?h=29ec6669f2f29c2ddb21343ea72b2b19" },
      { type: "video", src: "https://player.vimeo.com/video/950751424?h=401b44a10d&autoplay=1&loop=1&title=0&byline=0&portrait=0&muted=1", caption: "FILM 02 — IDENTIDAD EN MOVIMIENTO" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5018d67d-7fb6-4aff-8372-77f0cca764ec.jpg?h=fd6aa088387a50ceae69df4c74fc3682" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/4812325c-e8cb-4a0b-a2ab-d9201916d07a.jpg?h=1aea8a3ad561ce1cfc67bc497076abd5" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6827a19f-d30f-421a-81e0-7b46c0185765.jpg?h=6adcd8fbad3d63a0cf13d8a49142bdd6" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/5a3bd5c6-e51f-4c91-ae77-4def36d406cd.jpg?h=5057ecde9547aab9e23f14414421ec78" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/fd1ce714-cae8-44cf-ad3c-6ee4fb5aa8af.jpg?h=299a2b8be1b37da072560738a993ca34" }
    ]
  },
  {
    id: "casa-vigil",
    index: "16",
    featured: false,
    title: "CASA VIGIL — BODEGA",
    client: "Bodega El Enemigo / Universo Vigil",
    location: "Chachingo · Mendoza",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Dirección Visual · Universo de Bodega", en: "Visual Direction · Winery Universe" },
    tagline: {
      es: "Narrativa visual y universo gráfico para uno de los íconos vitivinícolas más premiados de Argentina.",
      en: "Visual narrative and graphic universe for one of Argentina's most acclaimed wineries."
    },
    description: {
      es: "Dirección creativa, estética y piezas visuales desarrolladas para Bodega El Enemigo / Casa Vigil en Chachingo, traduciendo la personalidad mística y gastronómica de la casa.",
      en: "Creative direction and visual assets developed for Bodega El Enemigo / Casa Vigil in Chachingo, translating the winery's mythic and culinary spirit."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2e85c30d-b02e-4649-8381-a861337491ea_carw_16x9x32.jpg?h=772a0d2a7ee3446f55daecfd2b1ff422",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d7a11847-d597-4053-bd8b-ff9b680d5eb2_rw_3840.jpg?h=dd2164f9e546e2d012233bff2bc408cc" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/05bfe8bc-f80f-4d67-81b2-f1ab3f633c3a_rw_3840.jpg?h=721dc203ac2c37fbfc31d8a0e726edc7" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/9cee3576-4909-48b6-ab62-db2a52392e76_rw_3840.jpg?h=aa04f42138d30770363f451db27a6d60" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/815406b2-b83a-414b-bc6b-b3691cc843f7_rw_3840.JPG?h=dea6aa1ee0618ccd213dd57f1b6967b1" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c9e81874-2a39-41cd-9e19-dd281387588e_rw_3840.jpg?h=dfd7260d4856c42ca290e4409709e6ac" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/32971974-759e-4300-b451-239450f005a0_rw_3840.jpg?h=15990ed7365891dcdf77e5264690d6eb" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a31d3264-3a51-4f3b-bfa9-c78289d105ef_rw_3840.jpg?h=8d6375f758cd9e0ffe557453f395991b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/930c0069-1fea-4aa5-99f6-2dfc27f0b2a1_rw_3840.jpg?h=393ffef86695bc6d3ceb8cbbdfbd7961" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/bb24ded8-4583-4d84-bc4f-27a132c31f81_rw_1920.jpg?h=3936558c4afce503d2d8701700f452e5" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/db7432e0-679c-4839-bbf5-4ee75157a308_rw_1920.jpg?h=3d2acf613917e437a4035697a929212c" }
    ]
  },
  {
    id: "voucheroo",
    index: "17",
    featured: false,
    title: "VOUCHEROO!",
    client: "Voucheroo!",
    location: "Global · Digital",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Naming · Branding · Brand Voice", en: "Naming · Branding · Brand Voice" },
    tagline: {
      es: "Naming, voz e identidad para una plataforma digital de gestión de cartas gastronómicas.",
      en: "Naming, voice, and visual identity for a digital restaurant menu platform."
    },
    description: {
      es: "Creación de marca desde cero: naming, logotipo, sistema de identidad, piezas animadas y tono verbal ágil para el ecosistema tech gastronómico.",
      en: "Brand creation from scratch: naming, logo, identity system, motion pieces, and agile verbal tone for the food-tech ecosystem."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte", name: "Camila López" },
      { role: "Diseño Gráfico", name: "Camila López, Juanse Olguin" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ab98149a-02a7-47a7-8542-72bac7984e15_car_16x9.jpg?h=a38f54feb38c1541ae669eb21c46b6ff",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/eda3ff9d-38cb-406b-b5dd-7d46e2a91708.jpg?h=fe1ff59e26c7c8cb67bdeea2f4d4cecb" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/e71e6916-017d-4dd9-9e81-c8ba81ef0863.jpg?h=3377c39e217d5b6ce3f832524540f9ae" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c4f65547-1412-4194-be22-72060742366a.gif?h=925af33b3a35661b63b9ba2ec9f164ba" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d571231c-56e9-4a44-a1b6-594d52a7ec95.jpg?h=82f4be18cb377e53de14c53ce3993751" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c63ee570-23f8-4b8c-883f-d173402560a8.jpg?h=fb682e51aa971a734ff559e520d02fed" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/28961902-13f5-49e0-83bf-81ae1033ce15.gif?h=317aab38e4813b8730c006e90af9dc24" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/87ad162c-d716-4629-bd0a-8cfbf11a8885.jpg?h=aaa1756c12bb98d75aa1f9368784344c" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/12d8c398-89e4-48d2-b455-8f195bce37d4.jpg?h=a1f5fb62ec6bf43f917f13cc2a01786d" }
    ]
  },
  {
    id: "brader-hops",
    index: "18",
    featured: false,
    title: "BRADER HOPS",
    client: "Brader Hops",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Branding · Packaging · Sistema Visual", en: "Branding · Packaging · Visual System" },
    tagline: {
      es: "Identidad cervecera de carácter directo, alto impacto gráfico y presencia en barra.",
      en: "Craft beer identity with bold attitude, high graphic impact, and strong taproom presence."
    },
    description: {
      es: "Dirección creativa, sistema visual y bajadas gráficas para Brader Hops, combinando actitud craft con claridad visual.",
      en: "Creative direction, visual system, and packaging applications for Brader Hops, balancing craft attitude with bold clarity."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c2d32151-4e58-4f11-aa5e-2352b10020ba_rwc_0x2112x3840x2164x3840.jpg?h=3159d53f8543e7071baa34aeebc63047",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f91aed84-3270-4066-a1b0-9887786601c9_rw_3840.jpg?h=315ef189fd986046fb32f4ec40b57e7b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2d965851-cd46-4c9c-8f2f-c0f64a006e14_rw_3840.jpg?h=c0ef69eeab42c544e94d844f762cb96a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/c17a36dc-467f-4e24-b8c9-4e7ab72c0ce1_rw_3840.jpg?h=e162c13d9244e523f98ec9dc411b489b" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/3bafc30b-f615-46e7-87bd-340502e0cf04_rw_1200.jpg?h=c0e6c7fba2ba79560c8479834ead369c" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/da19fef1-3ab3-4832-9bab-26ba0c005798_rw_1200.jpg?h=b72d62e2a6bae1d606da6c7cfc9e1118" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/586b01b6-5ce6-4c15-a2cd-4bb65c23c6f4_rw_3840.png?h=456586f4f5fe41559d0c587389a9838d" }
    ]
  },
  {
    id: "chachingo-jbj",
    index: "19",
    featured: false,
    title: "CHACHINGO JBJ",
    client: "Universo Vigil",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Personajes de Marca · Editorial de Carta", en: "Brand Characters · Editorial Menu" },
    tagline: {
      es: "Personajes de marca y sistema editorial de carta dentro del universo Chachingo.",
      en: "Brand characters and editorial menu system within the Chachingo universe."
    },
    description: {
      es: "Dirección creativa para la creación de personajes ilustrados y sistema editorial de carta para Chachingo JBJ.",
      en: "Creative direction for custom illustrated characters and editorial menu design for Chachingo JBJ."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/485afcce-883e-4ce5-be68-103cab52fa26_rwc_710x0x1907x1075x32.jpg?h=803a59c24e56d16fa8fb6ab7e8acd57e",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/91126958-0d44-4a15-8551-8aea8d2b3c66_rw_1920.jpg?h=7aab164722ea6cdf8a44c7733bcff365" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/99b0cb12-942b-408a-a1e5-37c3c0756c65_rw_1920.jpg?h=5d2415c4e02cf58f2da4d650be55a079" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/53eb9561-2361-4d92-949c-e0e5b07b8715.jpg?h=a79f91047b9d739984ffc1f285b12d4e" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/437011a9-4ff6-4ee4-aea9-9c101d49e5a3_rw_1920.jpg?h=dfd2095f6a79268d7a2ae965f2441eac" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6169cc1e-09d7-4eaa-91a2-bde802d30b97_rw_1920.jpg?h=cf2ea7c69e1f77fe11ec699f4b5ce879" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/87ba9104-39be-4999-99bb-7a2d0e87c347_rw_1920.jpg?h=732ee366d8adea082f9317d677f0532f" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/743a9dfd-7d79-4759-92f4-d6a62dccb056_rw_1920.jpg?h=9ae21251e80786d8653f69c5eec38a5a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/fb77b2cc-7a6e-4f9f-a32f-edb35dca829a.jpg?h=cde0329475ddbe6d4e21e71dfbe71287" }
    ]
  },
  {
    id: "2456-wines",
    index: "20",
    featured: false,
    title: "2456 — WINES",
    client: "2456 Wines",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "audiovisual",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Film · Fotografía de Vino", en: "Film · Wine Photography" },
    tagline: {
      es: "Pieza audiovisual y serie fotográfica de alto contraste para vinos de altura extrema.",
      en: "Audiovisual film and high-contrast photographic series for extreme-altitude wines."
    },
    description: {
      es: "Dirección creativa, pieza audiovisual y ensayo fotográfico para 2456 Wines, capturando la tensión entre la montaña, el silencio y el vino.",
      en: "Creative direction, film piece, and photographic essay for 2456 Wines, capturing the tension between mountain altitude, silence, and wine."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/1fd05239-6d9d-4ae2-993d-48fd7317c33e_carw_16x9x32.jpg?h=2e23280b9ecffd4bb9ac7945cbc6c343",
    media: [
      { type: "video", src: "https://www-ccv.adobe.io/v1/player/ccv/97vcxLazHup/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View", caption: "FILM — 2456 WINES" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f9480f10-cf62-4b5d-af96-ca8564d44999_rw_1920.jpg?h=689891feb3410f2f9e6ecf09a923e608" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/459aac53-3fd3-4733-9665-ba92fab228d8_rw_1920.jpg?h=8009c33ab2f00876b344180ef65eefa8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/eeb01f0e-2b9c-42a2-bd3d-92fd89f2e301_rw_1920.jpg?h=29448df9b622a2a6aba5596356c4c1a8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/94f3e3d4-bfd9-4a93-a74b-74849b820f94.jpg?h=4d98b41a0a26da4f5d29443728103bfa" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a713273f-d15a-4b6d-8798-31b2a7b9eca7.jpg?h=57522f7e4fb4be854dff43d2b67ab43c" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/395b9016-f282-48a9-9b67-b9763f9a5179_rw_1920.jpg?h=8bd5e600c70e1a4e04d9da6bc4f47b41" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/2d92fa78-301e-4e06-91ab-522c43c52ee2_rw_1920.jpg?h=686f72d0f088ac3c7bdf5ea2c2c020cd" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ffb5694d-ed20-4e3b-868c-c68dfb2bc0b8.jpg?h=3462827eeca292551acf531a444fd8b6" }
    ]
  },
  {
    id: "vigil-wine-club",
    index: "21",
    featured: false,
    title: "VIGIL WINE CLUB",
    client: "Universo Vigil",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "audiovisual",
    role: { es: "Dirección de Arte", en: "Art Direction" },
    discipline: { es: "Dirección de Arte · Fotografía Editorial", en: "Art Direction · Editorial Photography" },
    tagline: {
      es: "Dirección de arte fotográfica centrada en el ritual, la textura y el disfrute del vino.",
      en: "Photographic art direction centered on wine ritual, texture, and enjoyment."
    },
    description: {
      es: "Serie fotográfica y dirección de arte para el club de vinos de Universo Vigil, priorizando luz natural, calidez y gestos reales.",
      en: "Editorial photo series and art direction for Universo Vigil's wine club, focused on natural light, warmth, and authentic moments."
    },
    credits: [{ role: "Dirección de Arte", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/425489b6-9373-41b2-b98e-2314c428857f_carw_16x9x32.jpg?h=d5e23fe25c5440fadc1ef80f9d4bf0cc",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/edef7c1a-5282-4ad6-88d9-3fc436a322fe_rw_1920.jpg?h=ae3d686d3ecc9c8e39a75a1645f83462" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/75cdb54b-df44-49b9-a47d-f8ca8526b1d0_rw_1920.jpg?h=c40e3d9c442721a5b455913d3b74e6c4" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/4b05ffe7-48d4-4424-91b9-d934fd3d30c2_rw_1920.jpg?h=44ddb7c3fcf7ec57d89e45144a9f0031" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/8bac0e91-9db0-4a5b-bde6-a478746e61a6.jpg?h=48e9208cfd8a7827157e7e56a3a1b599" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a40bd1fb-2b5f-4671-8890-a74c5fa250f8_rw_1920.jpg?h=610d75c39357293b7cddd1a0147eae2d" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/f7ca8874-f76f-4edb-a140-e85b2cf21ff8_rw_1920.jpg?h=8e40efe9668bd9d6e6996c31fffb775e" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/d350d9cd-db98-482d-b0ce-a422a5733eb4_rw_1920.jpg?h=551770e8195ef0f5611f75af4e6ac29a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/4f91fdf0-d62a-45f7-a8c2-7344a088eadb_rw_1920.jpg?h=7c418f12824ee8505804590b8cee0826" }
    ]
  },
  {
    id: "la-lengua-del-diablo",
    index: "22",
    featured: false,
    title: "LA LENGUA DEL DIABLO",
    client: "La Lengua del Diablo",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "audiovisual",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Dirección de Fotografía · Editorial", en: "Photography Direction · Editorial" },
    tagline: {
      es: "Ensayo fotográfico con tensión atmosférica y pulso cinematográfico.",
      en: "Photographic essay with atmospheric tension and cinematic pulse."
    },
    description: {
      es: "Dirección visual y serie fotográfica para La Lengua del Diablo, explorando sombra, carácter y narrativa cinematográfica.",
      en: "Visual direction and photographic series for La Lengua del Diablo, exploring shadow, character, and cinematic framing."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/ed160b92-1f0b-45eb-964b-058653cca328_carw_16x9x32.jpg?h=b419505f3dc41883fc2acc1232f361cd",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/b2a1bc1b-7c8e-4f47-be59-d8a20533562d.jpg?h=af3d6e0bdf38b1825bc40581a2527590" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/135fc3f9-bab3-49a4-9f57-555d21af2f05_rw_3840.jpg?h=b87455d1105ca9315d837879a4267bab" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6e9ead56-de8c-4fc7-b4da-ae670e418f77_rw_3840.jpg?h=1f35ff7e3963054327a0e70ffa3c73e7" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/aaae2cb1-5725-4791-bb8e-067b71aa16b7_rw_3840.jpg?h=40387a3b6f0c26296f36f85b138f7f7c" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/463fb5b5-3d51-47a8-9581-e2954662b86c.jpg?h=9f72e3874e8bb1f8663c54fd52368d1f" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/555ced47-4067-495a-b6d0-d11d4033d183_rw_3840.jpg?h=a33067621a0adaeea1d2415be7e31484" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/9b9c7388-d895-472d-bfaf-2f8969dcb910_rw_3840.jpg?h=31f293f56054900a163a8a9dc76f9779" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/6cdea6a9-8831-4a06-91bd-8d90e90ada5e_rw_3840.jpg?h=146bd949e5224c2b0a690f004d69de47" }
    ]
  },
  {
    id: "bur-22",
    index: "23",
    featured: false,
    title: "BUR 22",
    client: "BUR 22",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "audiovisual",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Dirección Visual · Fotografía de Producto", en: "Visual Direction · Product Photography" },
    tagline: {
      es: "Serie fotográfica de producto y actitud urbana con iluminación directa.",
      en: "Product photography series with raw urban attitude and punchy lighting."
    },
    description: {
      es: "Dirección creativa y producción fotográfica para BUR 22, poniendo el producto en primer plano con textura y dinamismo.",
      en: "Creative direction and photography production for BUR 22, putting product texture and urban energy front and center."
    },
    credits: [{ role: "Dirección Creativa", name: "Gianluca Gallerani" }],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/396ca866-b510-4a38-a384-c4994441c07a_carw_16x9x32.jpg?h=96e2fb396aceb4f7fd5c979597afc790",
    media: [
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/cf6bcbce-9bea-4f5c-83a4-88ba5c3c2574.jpg?h=504e1c096a080601637b50f6525b3a9a" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/03029e22-5f12-43bf-ade5-6bab513f4d6c_rw_1920.jpg?h=d762e8acecd4be18f9c5d48cb7166d15" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0b0c69f2-7855-4166-8eee-d1ef94bcd0f0_rw_1920.jpg?h=26a4587c2d52b2be1363b67a4ab1f64c" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a186571d-b663-42a8-aa11-fa572052a73a_rw_1920.jpg?h=4e5aa9bea0b1a16b8fe1a2ff71666432" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/236b7294-c2d8-4edc-a001-808cffee3262_rw_1920.jpg?h=3a4c5b4c53c35eeed4b81513a9001828" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/dc91280a-6229-48fa-b298-c4bd58d03940_rw_1920.jpg?h=617a64da5f61a0e23125b659e054f2d4" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/68f2587a-0418-45be-bece-77075433f057_rw_1920.jpg?h=d97b41335befe6576694317aac8c80c8" },
      { type: "image", src: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/a1daeb9b-23dc-4ae2-8ed6-7541a14dab7b_rw_3840.jpg?h=7ef15ee4ee8a34d00697f3137290bcf7" }
    ]
  }
];

export const CLIENTS = [
  { name: "Escorihuela Gascón", sector: "Vino · 1884", origin: "Mendoza / Global", projectId: "escorihuela-gascon" },
  { name: "MATE Bike", sector: "Movilidad Eléctrica", origin: "Copenhagen → AR", projectId: "mate-bike" },
  { name: "Estancia Vigil", sector: "Hospitalidad & Vino", origin: "Buenos Aires", projectId: "estancia-vigil", isLivingCase: true },
  { name: "Casa Vigil / El Enemigo", sector: "Bodega Ícono", origin: "Chachingo, MDZ", projectId: "casa-vigil" },
  { name: "ARDA", sector: "Bodegón de Fuego", origin: "Mendoza", projectId: "arda-bodegon", isLivingCase: true },
  { name: "Chipirón", sector: "Cocina de Mar", origin: "Mendoza", projectId: "chipiron", isLivingCase: true },
  { name: "Parley", sector: "Alta Coctelería", origin: "Mendoza", projectId: "parley", isLivingCase: true },
  { name: "Burgerhood", sector: "Gastronomía · Campañas", origin: "Mendoza", projectId: "burgerhood" },
  { name: "Steel Design", sector: "Arquitectura & Acero", origin: "Mendoza", projectId: "steel-design" },
  { name: "Chapas", sector: "Cocina & Bar", origin: "Mendoza", projectId: "chapas", isLivingCase: true },
  { name: "Sócrates", sector: "Gastronomía", origin: "Mendoza", projectId: "socrates", isLivingCase: true },
  { name: "CHAMA", sector: "Santuario de Fuego", origin: "Mendoza", projectId: "chama-santuario", isLivingCase: true },
  { name: "KURO", sector: "Restaurant de Fuego", origin: "Mendoza", projectId: "kuro-fuego" },
  { name: "El Vaqueano", sector: "Carnes Premium", origin: "Mendoza", projectId: "el-vaqueano", isLivingCase: true },
  { name: "BOX", sector: "Arquitectura", origin: "Mendoza", projectId: "box-arquitectura", isLivingCase: true },
  { name: "Mr. Pedro", sector: "Cocina Argentina", origin: "Mendoza", projectId: "mr-pedro", isLivingCase: true },
  { name: "Torito Steak House", sector: "Parrilla Contemporánea", origin: "Mendoza", projectId: "torito-steak-house" },
  { name: "Manga Club", sector: "Pastelería Urbana", origin: "Mendoza", projectId: "manga-club" },
  { name: "Voucheroo!", sector: "Food-Tech Digital", origin: "Global", projectId: "voucheroo" },
  { name: "2456 Wines", sector: "Vinos de Altura", origin: "Mendoza", projectId: "2456-wines" },
  { name: "Brader Hops", sector: "Cerveza Craft", origin: "Mendoza", projectId: "brader-hops" },
  { name: "Chachingo JBJ", sector: "Universo Vigil", origin: "Mendoza", projectId: "chachingo-jbj" },
  { name: "Vigil Wine Club", sector: "Dirección de Arte", origin: "Mendoza", projectId: "vigil-wine-club" }
];
