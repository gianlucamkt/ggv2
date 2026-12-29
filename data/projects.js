// Archivo central de proyectos de Gianluca Gallerani (25 proyectos consolidados).
// Soporta `chapters` (subdivisiones por campaña/capítulo) y `media` (imágenes y videos embebidos).

export const PROJECTS = [
  // =========================================================================
  // TOP 7 DESTACADOS EN HOME (ESCORIHUELA · MATE BIKE · ESTANCIA VIGIL · PARLEY · CHIPIRÓN · ARDA · CHAPAS)
  // =========================================================================
  {
    id: "escorihuela-gascon",
    index: "01",
    featured: true,
    layout: "hero-wide",
    title: "ESCORIHUELA GASCÓN",
    client: "Bodega Escorihuela Gascón (1884)",
    location: "Mendoza / Bs. As. · Global",
    year: "2025—2026",
    category: "campaigns",
    role: { es: "Dirección Creativa & Estrategia", en: "Creative Direction & Strategy" },
    discipline: { es: "Estrategia · Brandbook · Web · Lanzamientos · Producciones", en: "Strategy · Brandbook · Web · Launches · Productions" },
    tagline: {
      es: "Estrategia y dirección creativa integral para una bodega de 1884: diferenciar cada línea y acercarla al lujo contemporáneo sin soltar sus más de 140 años de historia.",
      en: "End-to-end strategy and creative direction for an 1884 winery: sharpening every line toward contemporary luxury without losing over 140 years of heritage."
    },
    unfilteredTagline: {
      es: "Ordenar el relato, la foto, la web y cada botella de una bodega fundada en 1884 para que hable en código de lujo actual sin parecer un museo.",
      en: "Aligning the story, imagery, website, and every single line of an 1884 winery so it speaks modern luxury without feeling like a museum."
    },
    description: {
      es: "Proceso integral de estrategia y dirección creativa (en curso), realizado en conjunto con Virginia 'Vicky' López (Gerencia de Marketing de Escorihuela Gascón) como dupla de trabajo y codirección del proyecto, para ordenar y diferenciar todo el portfolio de la bodega. Abarca Brandbook y Estrategia, Key Message Matrix, Brochure y Presentación Institucional, Q&A Institucional, Bio & Q&A de Matías Ciciani Soler, Guidelines Visuales por línea, Manual Fotográfico (Brand Documentary), Manual de Cobertura de Eventos, Producción Fotográfica Integral multi-línea 2025—2026 (incl. equipo COMEX, visita Matthew Luczy e inserts), campaña y lanzamiento de Colección Rosaura (efecto Lindy, evento y dos producciones fotográficas), Pequeñas Producciones (incl. articulación chef), Jóvenes Talentos, naming President's Partida Especial, Estiba EG-1884, web completa ES/EN (9 líneas con videos hero), videos educativos, salutación de fin de año, newsletters, pauta en medios, fichas técnicas, firmas digitales y papelería de tienda.",
      en: "Ongoing end-to-end strategy and creative direction built in true partnership with Virginia 'Vicky' López (Marketing Manager, Escorihuela Gascón), co-directing every decision together to sharpen and differentiate the entire winery portfolio. Scope spans Brandbook & Strategy, Key Message Matrix, Institutional Brochure & Deck, Institutional Q&A, Bio & Q&A for Matías Ciciani Soler, line-by-line Visual Guidelines, Photography Manual (Brand Documentary), Event Coverage Manual, cross-line 2025—2026 photo production (incl. COMEX team, Matthew Luczy visit, and inserts), Colección Rosaura campaign & launch (Lindy effect, event, and two photo shoots), Pequeñas Producciones (incl. chef pairing), Jóvenes Talentos, naming for President's Partida Especial, Estiba EG-1884, full bilingual ES/EN website (9 lines with hero films), educational videos, year-end greeting, newsletters, media ads, spec sheets, email signatures, and retail stationery."
    },
    unfilteredDescription: {
      es: "El problema era claro: una bodega histórica de 1884 con muchísimas líneas hablando todas demasiado parecido y un código visual que necesitaba aire de lujo actual. Acá no hubo un ida y vuelta frío de proveedor y cliente: fue trabajo en conjunto con Virginia 'Vicky' López (Gerencia de Marketing), tomando decisiones codo a codo para armar el sistema entero antes de salir a disparar una sola cámara. 21 carpetas de entregables reales que van desde la Key Message Matrix, la bio de Matías Ciciani Soler y los manuales de foto y eventos hasta el lanzamiento de Colección Rosaura, Pequeñas Producciones con chef, el naming de President's Partida Especial, la Estiba EG-1884, la web completa ES/EN de 9 líneas con videos hero, papelería de tienda, newsletters, firmas digitales y fichas técnicas. Orden de verdad, escala grande y ejecución al milímetro.",
      en: "The brief was clear: a historic 1884 winery with a broad lineup speaking in too similar a voice, needing a contemporary luxury reset without erasing its weight. This was never a stiff vendor-client handoff — it was built shoulder to shoulder with Virginia 'Vicky' López (Marketing Manager) as a true working partnership, locking down the entire backbone before calling action. 21 folders of real deliverables ranging from the Key Message Matrix, Matías Ciciani Soler's bio & Q&A, and documentary photo/event manuals to the Colección Rosaura launch, Pequeñas Producciones with a guest chef, President's Partida Especial naming, Estiba EG-1884, a full ES/EN website covering 9 wine lines with hero films, retail stationery, newsletters, email signatures, and tech sheets. Heavy lift, zero shortcuts."
    },
    directorsNote: {
      es: "Actualizar una bodega con más de 140 años sin congelarla en una vitrina ni disfrazarla de moda pasajera: ahí estuvo el verdadero juego estratégico.",
      en: "Modernizing a 140-year-old winery without freezing it in a display case or chasing passing trends — that was the real strategic tightrope."
    },
    deliverables: [
      { es: "Estrategia & Brandbook completo", en: "Full Strategy & Brandbook" },
      { es: "Key Message Matrix", en: "Key Message Matrix" },
      { es: "Brochure & Presentación Institucional", en: "Institutional Brochure & Deck" },
      { es: "Q&A Institucional", en: "Institutional Q&A" },
      { es: "Bio & Q&A de Matías Ciciani Soler", en: "Matías Ciciani Soler Bio & Q&A" },
      { es: "Guidelines Visuales por línea", en: "Line-by-Line Visual Guidelines" },
      { es: "Manual Fotográfico (Brand Documentary)", en: "Photography Manual (Brand Documentary)" },
      { es: "Manual de Cobertura de Eventos", en: "Event Coverage Manual" },
      { es: "Producción Fotográfica Integral 2025—2026 (COMEX, visita Matthew Luczy, inserts)", en: "Cross-Line Photo Production 2025—2026 (COMEX, Matthew Luczy visit, inserts)" },
      { es: "Campaña & Lanzamiento Colección Rosaura (efecto Lindy + evento + 2 producciones)", en: "Colección Rosaura Campaign & Launch (Lindy effect + event + 2 shoots)" },
      { es: "Campaña Pequeñas Producciones (incl. articulación chef)", en: "Pequeñas Producciones Campaign (incl. chef collaboration)" },
      { es: "Jóvenes Talentos", en: "Jóvenes Talentos" },
      { es: "Naming President's Partida Especial", en: "President's Partida Especial Naming" },
      { es: "Estiba EG-1884", en: "Estiba EG-1884" },
      { es: "Web completa ES/EN (9 líneas + videos hero)", en: "Full ES/EN Website (9 lines + hero films)" },
      { es: "Videos Educativos", en: "Educational Videos" },
      { es: "Salutación Fin de Año", en: "Year-End Greeting" },
      { es: "Newsletters", en: "Newsletters" },
      { es: "Pauta en Medios", en: "Paid Media" },
      { es: "Fichas Técnicas & Firmas Digitales", en: "Spec Sheets & Email Signatures" },
      { es: "Tienda & Papelería (membretada, block, tarjetas, dedicatorias, carpeta, cinta)", en: "Retail & Stationery (letterhead, notepad, cards, dedications, folder, ribbon)" }
    ],
    credits: [
      { role: "Dirección Creativa & Estrategia", name: "Gianluca Gallerani" },
      { role: "Trabajo en conjunto & Gerencia de Marketing", name: "Virginia \"Vicky\" López" },
      { role: "Enología · Bio & Q&A", name: "Matías Ciciani Soler" },
      { role: "Alcance", name: "21 frentes · Estrategia, Brandbook, Web, Campañas & Producciones" }
    ],
    cover: "./assets/escorihuela/rosaura-lanz-01.jpg",
    chapters: [
      {
        id: "eg-rosaura",
        num: "01",
        title: { es: "Colección Rosaura — Estrategia (Efecto Lindy) & Lanzamiento", en: "Colección Rosaura — Strategy (Lindy Effect) & Launch" },
        desc: {
          es: "Partiendo del efecto Lindy —lo que perdura en el tiempo gana valor—, desarrollamos la estrategia, el evento de lanzamiento y dos producciones fotográficas completas para presentar los nuevos varietales de Rosaura.",
          en: "Anchored in the Lindy effect — what endures gains value — we crafted the strategy, launch event, and two full photo productions introducing Rosaura's new varietals."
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
        layout: "bottles-3",
        title: { es: "Producción Fotográfica Integral & Todas las Líneas", en: "Cross-Line Photography Production & Full Portfolio" },
        desc: {
          es: "Producción multi-línea 2025—2026 abarcando Escorihuela Gascón, Gran Reserva, Organic, The President's Blend, MEG, DON y Miguel Escorihuela Gascón (incl. equipo COMEX, visita de Matthew Luczy e inserts), bajando a tierra el Manual Fotográfico Brand Documentary.",
          en: "Cross-line 2025—2026 production spanning Escorihuela Gascón, Gran Reserva, Organic, The President's Blend, MEG, DON, and Miguel Escorihuela Gascón (incl. the COMEX team, Matthew Luczy's visit, and inserts), bringing the Brand Documentary photography manual to life."
        },
        media: [
          { type: "image", src: "./assets/escorihuela/linea-eg.jpg", caption: "ESCORIHUELA GASCÓN", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/linea-gran-reserva.jpg", caption: "GRAN RESERVA", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/linea-organic.jpg", caption: "ORGANIC", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/linea-president.jpg", caption: "THE PRESIDENT'S BLEND", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/linea-meg.jpg", caption: "MEG", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/linea-don.jpg", caption: "DON", slot: "bottle" },
          { type: "image", src: "./assets/escorihuela/foto2026-029.jpg", caption: "MIGUEL ESCORIHUELA GASCÓN", slot: "wide" },
          { type: "image", src: "./assets/escorihuela/foto2026-018.jpg", caption: "MIGUEL ESCORIHUELA — ETIQUETA", slot: "detail" },
          { type: "image", src: "./assets/escorihuela/foto2026-07.jpg", caption: "MIGUEL ESCORIHUELA — ESCUDO", slot: "detail" }
        ]
      },
      {
        id: "eg-pp",
        num: "03",
        title: { es: "Pequeñas Producciones — Arte, Chef & Maridaje", en: "Pequeñas Producciones — Art, Chef & Pairing" },
        desc: {
          es: "Bodegones contemporáneos, articulación con chef, textura gastronómica y dirección de arte táctil para diferenciar Pequeñas Producciones dentro del portfolio.",
          en: "Contemporary still-lifes, chef collaboration, gastronomic texture, and tactile art direction carving out a distinct visual lane for Pequeñas Producciones."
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
    id: "mate-bike",
    index: "02",
    featured: true,
    layout: "split-left",
    title: "MATE BIKE",
    client: "MATE Bike",
    location: "Copenhagen → Mendoza / AR",
    year: "2024—2025",
    category: "campaigns",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Lanzamiento Nacional & Campaña SS25 · 2 Capítulos", en: "National Launch & SS25 Campaign · 2 Chapters" },
    tagline: {
      es: "Dos campañas integrales para traer el diseño eléctrico danés desde Mendoza a toda Argentina, ligándolo a la moda y no solo a la movilidad.",
      en: "Two integrated campaigns launching Danish electric design from Mendoza across Argentina — framed as fashion, not just transport."
    },
    unfilteredTagline: {
      es: "Bajar una bici eléctrica danesa ultra europeizada a tono argentino: cero catálogo técnico, pura actitud y ~100 unidades vendidas el primer año.",
      en: "Translating a hyper-European Danish e-bike into Argentine street language: fashion attitude first, ~100 bikes sold in year one."
    },
    description: {
      es: "Dirección creativa integral para el desembarco de MATE Bike en Argentina, operado desde Mendoza para todo el país. En 'From Copenhagen to Argentina' tradujimos su estética europeizada a una narrativa local que posicionó a la bicicleta eléctrica dentro del territorio de la moda y el estilo de vida, superando ampliamente las proyecciones iniciales (~100 bicicletas vendidas en el primer año). Luego consolidamos la propuesta con 'Chase the Sun — SS25', reforzando verano y movilidad eléctrica a escala nacional.",
      en: "End-to-end creative direction for MATE Bike's arrival in Argentina, launched out of Mendoza nationwide. 'From Copenhagen to Argentina' softened its European polish into a local voice positioning the e-bike inside fashion and lifestyle rather than mere commuting — far beating forecasts (~100 bikes sold in year one). 'Chase the Sun — SS25' followed up to own summer and electric mobility nationwide."
    },
    unfilteredDescription: {
      es: "La marca venía con una estética súper europea que acá podía sonar lejana y carísima sin razón. La bajamos a tierra desde Mendoza para todo el país vendiendo actitud y moda en vez de specs de batería. El primer capítulo ('From Copenhagen to Argentina') nos trajo un resultado concreto: cerca de 100 bicis vendidas en el primer año, muy por arriba de lo que estaba proyectado. Después redoblamos con 'Chase the Sun — SS25' para apropiarnos del verano y la movilidad eléctrica.",
      en: "MATE arrived with a polished European aesthetic that risked feeling distant in Argentina. Working out of Mendoza for the entire country, we reframed the e-bike around fashion and attitude instead of battery specs. Result from year one: roughly 100 bikes sold, blowing past projections. Then we doubled down with 'Chase the Sun — SS25' to lock in summer and electric mobility nationally."
    },
    directorsNote: {
      es: "Nadie se enamora de una bici eléctrica por leer los watts del motor. Si el objeto tiene facha de moda, vendelo como tal.",
      en: "Nobody falls for an e-bike because of motor wattage. If the object reads like fashion, shoot it like fashion."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Filmmaker & Edición", name: "Lucas Attori" },
      { role: "Producción General", name: "Agostina Savina, Claudia La Fata" },
      { role: "Diseño Gráfico", name: "Emiliana López" },
      { role: "Redacción", name: "Bernarda Bastías" },
      { role: "Dirección de Fotografía", name: "Martina Capalbo, Luciana Perviú" },
      { role: "Equipo", name: "PAGE." }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/58907ab2-6394-4b81-880c-5fdcc95f3093_rwc_0x0x3832x2160x3832.jpg?h=8716645b8babebad0c9f17f06c77aa78",
    chapters: [
      {
        id: "mate-copenhagen",
        num: "01",
        title: { es: "From Copenhagen to Argentina", en: "From Copenhagen to Argentina" },
        desc: {
          es: "Lanzamiento desde Mendoza para toda Argentina en cuatro capítulos audiovisuales: adaptar su ADN danés al pulso local, unir bici eléctrica con moda y cerrar ~100 unidades vendidas el primer año.",
          en: "National launch out of Mendoza told in four films: adapting Danish DNA to local rhythm, linking e-bikes to fashion, and closing ~100 units sold in year one."
        },
        media: [
          { type: "video", aspect: "9/16", duration: "0:26", poster: "./assets/mate-bike/poster-01.jpg", src: "https://www-ccv.adobe.io/v1/player/ccv/N2HcoDjKEpu/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 01 — THE JOURNEY" },
          { type: "video", aspect: "9/16", duration: "0:30", poster: "./assets/mate-bike/poster-02.jpg", src: "https://www-ccv.adobe.io/v1/player/ccv/AJzcn3exI9z/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 02 — THE TERRITORY" },
          { type: "video", aspect: "9/16", duration: "0:48", poster: "./assets/mate-bike/poster-03.jpg", src: "https://www-ccv.adobe.io/v1/player/ccv/5Y59N3qNFn-/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 03 — THE ARTWORK" },
          { type: "video", aspect: "16/9", duration: "0:44", poster: "./assets/mate-bike/poster-04.jpg", src: "https://www-ccv.adobe.io/v1/player/ccv/PywF2IdXGnT/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View", caption: "CAP 04 — THE STORY" }
        ]
      },
      {
        id: "mate-chase-the-sun",
        num: "02",
        title: { es: "Chase the Sun — SS25", en: "Chase the Sun — SS25" },
        desc: {
          es: "Campaña de verano para reforzar la movilidad eléctrica en todo el país: dos films en Full HD, geometría, velocidad, luz dura y movimiento constante.",
          en: "Summer campaign reinforcing electric mobility nationwide: two Full HD films, sharp geometry, speed, bright light, and non-stop motion."
        },
        media: [
          { type: "video", aspect: "16/9", duration: "0:37", poster: "./assets/mate-bike/poster-chase-01.jpg", src: "./assets/mate-bike/chase-the-sun.mp4", caption: "FILM 01 — CHASE THE SUN" },
          { type: "video", aspect: "16/9", duration: "0:57", poster: "./assets/mate-bike/poster-chase-02.jpg", src: "./assets/mate-bike/first-light.mp4", caption: "FILM 02 — FIRST LIGHT" },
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
    id: "estancia-vigil",
    index: "03",
    featured: true,
    layout: "split-right",
    livingCaseUrl: "./cases/estancia-vigil/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "ESTANCIA VIGIL",
    client: "Universo Vigil",
    location: "Los Cardales · Buenos Aires",
    year: "2024—2025",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Universo de Marca · Escudo · Manual · Ilustración", en: "Brand Universe · Crest · Manual · Illustration" },
    tagline: {
      es: "Un pedacito de Mendoza en Buenos Aires: identidad, escudo y tono para la extensión de Casa Vigil en clave de estancia de campo porteña.",
      en: "A slice of Mendoza in Buenos Aires: identity, crest, and voice translating Casa Vigil into a countryside estancia retreat."
    },
    unfilteredTagline: {
      es: "Llevar el alma de Casa Vigil a Los Cardales sin copiar y pegar: escudo nuevo que dialoga con el original y clima de estancia donde te sentís recibido.",
      en: "Bringing Casa Vigil's spirit to Los Cardales without copy-pasting: a brand-new crest nodding to the original and calm estancia hospitality."
    },
    description: {
      es: "Dirección creativa integral para la extensión de Casa Vigil (Mendoza) en Buenos Aires. Bajo el concepto 'un pedacito de Mendoza en Buenos Aires', diseñamos la marca entera de cero —incluyendo un escudo propio que referencia el escudo de Casa Vigil—, el manual de identidad, el tono verbal y los recursos gráficos botánicos para acompañar la arquitectura de estancia porteña pensada para aislarse del ritmo urbano.",
      en: "Full creative direction for Casa Vigil's expansion from Mendoza into Buenos Aires. Built on the idea of 'a slice of Mendoza in Buenos Aires,' we crafted the entire brand from scratch — including an original crest referencing Casa Vigil's emblem — alongside the brand manual, verbal tone, and botanical graphic system designed to frame a Buenos Aires countryside estancia built for slowing down."
    },
    unfilteredDescription: {
      es: "Cuando abrís una extensión de Casa Vigil en Los Cardales no podés hacer una fotocopia ni tampoco perder el linaje. Partimos del imaginario de estancia de campo porteña: llegás, te aislás del kilombo de la ciudad y sentís que te están esperando. Diseñamos un escudo de cero que guiña al de Casa Vigil, manual completo, tono y todos los recursos gráficos trabajando codo a codo con BOX Arquitectura en interiorismo y archigrafía.",
      en: "When you extend Casa Vigil into Los Cardales, you can't just photocopy the Mendoza brand or lose its lineage. We anchored everything in the Buenos Aires countryside estancia feeling: arrive, tune out the city noise, and feel genuinely hosted. We built a fresh crest nodding to Casa Vigil's, the full manual, tone, and graphic system, working directly alongside BOX Arquitectura on interiors and wayfinding."
    },
    directorsNote: {
      es: "Si el lugar te baja las pulsaciones apenas cruzás la tranquera, la marca no te puede gritar.",
      en: "If the place lowers your heart rate the second you pull in, the brand shouldn't be shouting at you."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico & Ilustración", name: "Luciana Piazzoli" },
      { role: "Interiorismo & Archigrafía", name: "BOX Arquitectura" },
      { role: "Equipo", name: "PAGE." }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/0a576026-e38c-47a3-afd7-fab9c255c164_rwc_0x0x3832x2160x3832.jpg?h=3caa015be45d1e2214030e9dca1a4624",
    media: [
      { type: "image", src: "./cases/estancia-vigil/assets/app-acceso-vinedo.jpg" },
      { type: "image", src: "./cases/estancia-vigil/assets/app-fachada-escudo.jpg" },
      { type: "image", src: "./cases/estancia-vigil/assets/app-arquitectura-noche.jpg" },
      { type: "image", src: "./cases/estancia-vigil/assets/app-patio-cenital.jpg" },
      { type: "image", src: "./cases/estancia-vigil/assets/app-mesa-cenital.jpg" },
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
    id: "parley",
    index: "04",
    featured: true,
    layout: "hero-wide",
    livingCaseUrl: "./cases/parley/index.html",
    livingCaseBadge: { es: "CASO VIVO · 8 SECCIONES", en: "LIVING CASE · 8 SECTIONS" },
    title: "PARLEY — ALTA COCTELERÍA",
    client: "Parley",
    location: "Mendoza · Argentina",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Creativa & Concepto", en: "Creative Direction & Concept" },
    discipline: { es: "Concepto · Identidad · Interiorismo · Lanzamiento", en: "Concept · Identity · Interiors · Launch" },
    tagline: {
      es: "Concepto y marca creados desde cero frente a una noche mendocina excluyente y de pose: tregua, disfrute y derecho a ser quien sos.",
      en: "Concept and brand built from zero against Mendoza's exclusionary nightlife scene: a truce, real drinks, and room to be yourself."
    },
    unfilteredTagline: {
      es: "Una noche cara, careta y de aparentar pedía un corte: nació Parley, rojo carmesí y sin derecho de admisión.",
      en: "Expensive, performative nightlife needed a reset — enter Parley: crimson ink, sharp type, no velvet-rope attitude."
    },
    description: {
      es: "Marca y concepto desarrollados íntegramente desde cero (actualmente en implementación). Antes de encontrar su eje en la tregua, el disfrute y la autenticidad, el proyecto atravesó búsquedas como pub inglés y bar básico hasta dar con una postura propia en rojo carmesí (#A52D2E), crema y negro. Acompañamos interiorismo, indumentaria, aplicaciones de barra, lanzamiento y acciones de entrada.",
      en: "Concept and brand developed entirely from scratch (currently rolling out). Before locking onto truce, enjoyment, and authenticity, the project moved past early English-pub and basic-bar drafts to claim a sharp crimson (#A52D2E), cream, and black voice. Scope covers interior direction, apparel, bar applications, launch, and entry activations."
    },
    unfilteredDescription: {
      es: "La noche mendocina se puso cara, excluyente y llena de gente haciendo fila para aparentar. Con Parley empezamos probando de todo —pasó por pub inglés y por bar clásico de barrio— hasta que cayó la ficha: hacía falta una tregua. Un lugar para tomar bien y ser quien sos sin pagar peaje estético. De ahí salió la doble P, la tinta roja y todo el acompañamiento en interiorismo, indumentaria, aplicaciones, lanzamiento y acciones de entrada. Hoy está en plena implementación.",
      en: "Mendoza nightlife turned pricey, exclusionary, and painfully performative. Parley bounced through early English-pub and plain-bar concepts before the real angle clicked: the city needed a truce — a spot to drink well and show up as yourself without dressing for a bouncer. That birthed the double-P mark, crimson palette, and full support across interiors, uniforms, bar goods, launch, and entry activations. Currently rolling out."
    },
    directorsNote: {
      es: "La tregua es obligatoria; la decisión es con qué. Cuando un bar tiene postura real, no necesita derecho de admisión.",
      en: "The truce is mandatory; the pour is your call. A bar with a real stance doesn't need velvet ropes."
    },
    credits: [
      { role: "Dirección Creativa & Concepto", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" }
    ],
    cover: "./assets/parley/mockup-01.jpg",
    media: [
      { type: "image", src: "./assets/parley/mockup-01.jpg" },
      { type: "image", src: "./assets/parley/01.jpg" },
      { type: "image", src: "./assets/parley/02.png" }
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
    client: "Universo Vigil (Rosat + Vigil)",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Packaging · Vajilla · Interiorismo", en: "Identity · Packaging · Tableware · Interiors" },
    tagline: {
      es: "Cocina marítima de Francisco Rosat junto a los vinos de Vigil, aterrizada en una Mendoza lejos del mar con guiños náuticos descontracturados.",
      en: "Francisco Rosat's seafood kitchen paired with Vigil wines, brought to landlocked Mendoza with relaxed maritime cues."
    },
    unfilteredTagline: {
      es: "Traer pescado de calidad a Mendoza sin volverse un fine dining cheto ni llenar la pared de redes y anclas truchas. Pegó fuerte en Planta Uno y se duplicó en Palmares.",
      en: "Bringing serious seafood to landlocked Mendoza without stiff fine-dining energy or tacky fishing nets. Hit big in Planta Uno, replicated in Palmares."
    },
    description: {
      es: "Dirección creativa integral para el proyecto de Francisco Rosat junto a Universo Vigil. El desafío era acercar cocina de mar de alta calidad en una provincia sin costa, usando guiños náuticos descontracturados que evitaran tanto el restaurante excluyente como el cliché marino. Diseñamos logo, manual, tono, packaging, indumentaria, vajilla, individuales y acompañamos el interiorismo. Abrió en Planta Uno con gran recepción y luego se replicó en Palmares.",
      en: "Comprehensive creative direction for Francisco Rosat's joint venture with Universo Vigil. The brief was to bring quality seafood to a landlocked province with easygoing maritime touches — sidestepping both stiff fine dining and souvenir-shop clichés. We developed the logo, manual, voice, packaging, apparel, tableware, placemats, and interior direction. Opened to major acclaim at Planta Uno and quickly expanded to Palmares."
    },
    unfilteredDescription: {
      es: "Mendoza está lejísimos del mar y cualquier restaurante de pescado acá corre dos riesgos: o se pone fine dining cheto e impagable, o parece fonda con timón de madera pegado en el durlock. Con Francisco Rosat y los vinos de Vigil jugamos al medio: guiños náuticos frescos, buen humor y todo el oficio en el plato. Hicimos logo, manual, tono, packaging, ropa, vajilla, individuales e interiorismo. Resultado real: explotó en Planta Uno y al toque se replicó en Palmares.",
      en: "Mendoza is nowhere near the ocean, so seafood spots usually fall into one of two traps: pricey, uptight fine dining or plastic ship-wheel kitsch. Alongside Francisco Rosat and Vigil wines, we threaded the needle — relaxed nautical nods, sharp craft, zero stiffness. Logo, manual, tone, packaging, uniforms, tableware, placemats, interiors. Real-world result: packed out Planta Uno and spun up a second spot in Palmares."
    },
    directorsNote: {
      es: "Cuando el lugar funciona tan bien que replicás la fórmula en Palmares sin cambiar el espíritu, el concepto estuvo bien anclado desde el día uno.",
      en: "When a spot works so well you open a second one in Palmares without touching the spirit, the concept landed cleanly on day one."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Luciana Piazzoli" },
      { role: "Diseño Gráfico", name: "Facundo Alario" },
      { role: "Dirección de Arte Foto", name: "Luciana Perviú, Martina Capalbo" },
      { role: "Fotografía", name: "Florencia Groppa" },
      { role: "Equipo", name: "PAGE." }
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
    id: "arda-bodegon",
    index: "06",
    featured: true,
    layout: "split-right",
    livingCaseUrl: "./cases/arda/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "ARDA — BODEGÓN DE FUEGO",
    client: "ARDA",
    location: "Mendoza · Argentina",
    year: "2024—2025",
    category: "branding",
    role: { es: "Dirección Creativa & Concepto", en: "Creative Direction & Concept" },
    discipline: { es: "Rebranding · Código de Color · Packaging · Local", en: "Rebranding · Color Code · Packaging · Venue" },
    tagline: {
      es: "Bodegón de parrilla y fuego con identidad popular sin caer en camisetas de fútbol, código de color funcional y opciones celíacas y veggie.",
      en: "Fire-driven bodegón with Argentine vernacular wit — no soccer-jersey clichés, a smart color code, plus celiac and veggie options."
    },
    unfilteredTagline: {
      es: "Cambiarle el nombre a un local ya lleno sin espantar clientes: no solo no bajó el consumo, subió y hoy labura a pleno.",
      en: "Rebranding a busy restaurant without losing regulars: traffic didn't dip, it climbed — still operating at full capacity."
    },
    description: {
      es: "ARDA nació para reemplazar a un local ya posicionado por un cambio de marca interno, con el reto de sostener y hacer crecer la clientela existente. Armamos un bodegón de fuerte presencia parrillera con opciones celíacas y veggie ordenadas por código de color (azul = pastas, verde = veggie, rojo = carne/parrilla) y guiños de cultura argentina sin caer en clichés futboleros. Abarcó marca, indumentaria, packaging, intervenciones en local, vía pública, prensa e influencers, aumentando el consumo.",
      en: "ARDA replaced an already-established venue following an internal rebrand, facing the challenge of retaining and growing an existing crowd. We crafted a grill-forward bodegón offering celiac and veggie dishes organized by a functional color code (blue = pasta, green = veggie, red = meat/grill), leaning into Argentine culture without soccer-jersey clichés. Scope covered brand, uniforms, packaging, venue graphics, OOH, press, and influencer rollout — driving higher covers and full-capacity service."
    },
    unfilteredDescription: {
      es: "El riesgo era bravísimo: el local anterior ya funcionaba y había que cambiarle la piel por un tema interno sin perder mesas. Para no caer en la típica parrilla con camiseta de la selección colgada al lado del baño, inventamos un sistema argento moderno y un código de color simple que ordena la carta (azul = pastas, verde = veggie, rojo = carne/parrilla), sumando opciones celíacas de verdad. Hicimos marca, ropa, packaging, intervenciones en salón, vía pública, prensa e influencers. No cayó el consumo: creció y sigue operativo a pleno.",
      en: "High-stakes job: swap the brand on a venue that was already busy without scaring off regulars. Instead of slapping a framed soccer jersey on the wall, we built a sharp vernacular system with a clear color code (blue = pasta, green = veggie, red = grill/meat) and real celiac/veggie options. Brand, apparel, packaging, venue interventions, billboards, press, and influencers. Covers didn't drop — they climbed, and the dining room runs full."
    },
    directorsNote: {
      es: "Cambiar la piel de un local que ya factura te obliga a respetar al cliente que ya come ahí antes de enamorar al que falta llegar.",
      en: "Rebranding a profitable room means earning trust from tonight's regulars before chasing tomorrow's crowd."
    },
    credits: [
      { role: "Dirección Creativa & Concepto", name: "Gianluca Gallerani" },
      { role: "Dirección de Arte & Diseño", name: "Camila López" },
      { role: "Dirección de Arte Foto", name: "Martina Capalbo" },
      { role: "Fotografía", name: "Santiago Mañanet" },
      { role: "Redacción", name: "Bernarda Bastías" },
      { role: "Equipo", name: "PAGE." }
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
    id: "chapas",
    index: "07",
    featured: true,
    layout: "hero-wide",
    livingCaseUrl: "./cases/chapas/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "CHAPAS — COCINA & BAR",
    client: "Chapas",
    location: "Mendoza · Palmares",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Estratégica & Creativa", en: "Strategic & Creative Direction" },
    discipline: { es: "Investigación · Rebranding · Local · Campañas", en: "Research · Rebranding · Venue · Campaigns" },
    tagline: {
      es: "Renovación total en Palmares: nuevo público, propuesta gastronómica, arquitectura, carta, equipo de comunicación y campañas.",
      en: "Complete overhaul in Palmares: new audience, menu direction, architecture, identity, communications team, and campaigns."
    },
    unfilteredTagline: {
      es: "No le pusimos un parche: dimos vuelta Chapas de arriba abajo y el resultado se vio rápido en ticket, delivery y posicionamiento.",
      en: "No band-aid rebrand here: we flipped Chapas inside out and watched the average check, delivery, and Palmares standing climb."
    },
    description: {
      es: "Intervención estratégica y creativa integral para Chapas en Palmares. Incluyó investigación de mercado, redefinición de público, nicho y propuesta gastronómica, rebranding completo, rediseño del local y fachada, nueva carta, armado del equipo de comunicación y campañas. El proceso elevó el ticket promedio, impulsó el canal de delivery y reposicionó la marca dentro de Palmares.",
      en: "End-to-end strategic and creative overhaul for Chapas in Palmares. Work covered research, audience and culinary repositioning, full rebranding, interior and facade redesign, new menu, communications team assembly, and launch campaigns. Result: higher average check, stronger delivery volume, and renewed standing inside Palmares."
    },
    unfilteredDescription: {
      es: "Cuando un local se queda estancado, cambiar el logo solo sirve para gastar plata. Con Chapas entramos a fondo: investigamos, cambiamos el público objetivo, afinamos la propuesta de comida, rehicimos marca, fachada, salón y carta, y hasta armamos el equipo de comunicación y las campañas junto a ODD LAB e Ivana Bernardos. ¿Resultado concreto? Subió el ticket promedio, creció el delivery y volvió a pisar fuerte en Palmares.",
      en: "When a restaurant plateaus, slapping on a fresh logo just burns cash. At Chapas we went down to the studs: research, new audience, sharper menu, full rebrand, facade, dining room, menus, and even staffing the comms team and campaigns alongside ODD LAB and Ivana Bernardos. Outcome: average check up, delivery up, and a clear comeback inside Palmares."
    },
    directorsNote: {
      es: "Rediseñar sin revisar negocio, ticket y carta es hacer maquillaje. Acá se tocó todo para que los números acompañen.",
      en: "Redesigning without fixing positioning, pricing, and menu is just makeup. We moved every lever so the numbers matched."
    },
    credits: [
      { role: "Dirección Estratégica & Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño", name: "ODD LAB" },
      { role: "Arquitectura", name: "Ivana Bernardos" }
    ],
    cover: "./cases/chapas/assets/render-fachada-noche.jpg",
    media: [
      { type: "image", src: "./assets/chapas/mockup-01.jpg" },
      { type: "image", src: "./assets/chapas/mockup-02.jpg" },
      { type: "image", src: "./assets/chapas/01.jpg" },
      { type: "image", src: "./assets/chapas/02.jpg" },
      { type: "image", src: "./assets/chapas/03.jpg" }
    ]
  },

  // =========================================================================
  // ARCHIVO INTEGRAL (18 PROYECTOS · 08–25)
  // =========================================================================
  {
    id: "socrates",
    index: "08",
    featured: false,
    livingCaseUrl: "./cases/socrates/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "SÓCRATES",
    client: "Sócrates",
    location: "Caballito, CABA · Buenos Aires",
    year: "2025—2026",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Rebranding · Letrista · Interiorismo · Redes", en: "Rebranding · Sign Painting · Interiors · Social" },
    tagline: {
      es: "Clásico de barrio en Caballito: rebranding de una esquina histórica tras 15 años sin renovarse, pensada en seis tiempos.",
      en: "A Caballito neighborhood classic: refreshing a historic corner after 15 untouched years across six daily shifts."
    },
    unfilteredTagline: {
      es: "Quince años sin tocar una esquina al lado de Filosofía y Letras: le sacamos la pose académica y la convertimos en un clásico porteño que sirve todo el día.",
      en: "Fifteen years untouched near the humanities campus: we dropped the stiff academic nod and rebuilt it as an all-day Buenos Aires neighborhood staple."
    },
    description: {
      es: "Actualización integral para una esquina emblemática de Caballito que llevaba 15 años sin renovarse. Reformulamos el viejo perfil académico de la esquina (por su cercanía con Filosofía y Letras) hacia un Clásico de barrio activo en seis tiempos: desayuno, almuerzo, media tarde, cena y coctelería. Intervenimos vidriera, trabajo de letrista, cartelería, iluminación, telas, uniformes, redes y acompañamos a la agencia de lanzamiento.",
      en: "Full transformation for a landmark Caballito corner left untouched for 15 years. We evolved its legacy academic wink (next to the Philosophy & Letters faculty) into a Clásico de barrio spanning six daily moments: breakfast, lunch, afternoon coffee, dinner, and cocktails. Scope spanned storefront windows, hand-painted signage, lighting, textiles, uniforms, social media, and supporting the launch agency."
    },
    unfilteredDescription: {
      es: "Quince años parada en Caballito viviendo del guiño universitario de antes por estar pegada a Puan ya no alcanzaba. La bajamos a algo más vivo y real: un Clásico de barrio que te acompaña desde el café de las ocho hasta la coctelería de la noche (seis tiempos claros). Nos metimos hasta el hueso en vidriera, letrista, carteles, luz, telas, uniformes, redes y el acompañamiento a la agencia de lanzamiento, junto a BOX Arquitectura en obra e interiorismo.",
      en: "Hanging onto the old university wink next to Puan for 15 years wasn't going to carry the corner anymore. We turned it into a lively Clásico de barrio built to earn its keep across six shifts, from morning espresso to late cocktails. Hands-on across windows, sign painters, lighting, textiles, uniforms, social, and guiding the launch agency alongside BOX Arquitectura on the build."
    },
    directorsNote: {
      es: "Las esquinas porteñas con 15 años de historia no se tiran a la basura: se afinan para bancarse otros quince.",
      en: "You don't bulldoze a 15-year Buenos Aires corner — you tune it up so it lasts another fifteen."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" },
      { role: "Interiorismo & Dirección de Obra", name: "BOX Arquitectura" },
      { role: "Equipo", name: "PAGE." }
    ],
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
    index: "09",
    featured: false,
    livingCaseUrl: "./cases/chama/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "CHAMA — SANTUARIO",
    client: "CHAMA",
    location: "Ciudad de Mendoza",
    year: "2023—2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Branding de Cero · Dirección Espacial · Lanzamiento", en: "Brand from Scratch · Spatial Direction · Launch" },
    tagline: {
      es: "Parrilla fine dining pensada para el turismo en calle Belgrano: un salón tipo cueva, fuego vidriado y la mitología del monstruo de fuego.",
      en: "Fine-dining grill built for visitors on Belgrano Street: a cave-like dining room, glass-walled flames, and a fire-monster myth."
    },
    unfilteredTagline: {
      es: "Una parrilla por cuadra en Mendoza pedía una salida distinta: inventamos un monstruo de fuego geométrico y rupestre para un salón tipo cueva y lo llenamos con influencers y agencias.",
      en: "Mendoza has a grill on every block, so we invented a geometric cave-painting fire monster for a glass-fire sanctuary — then filled it via staggered influencers and travel agencies."
    },
    description: {
      es: "Marca creada de cero para una parrilla fine dining orientada al turismo sobre calle Belgrano (entre Sarmiento y Aristóbulo del Valle). Construimos el relato de un 'monstruo de fuego' cruzando estética rupestre y geometría contemporánea en diálogo con un salón tipo cueva y cocina de fuego vidriada. El lanzamiento combinó campaña escalonada de influencers y articulación con agencias turísticas, con gran recepción desde la apertura.",
      en: "Brand created from scratch for a tourist-facing fine-dining grill on Belgrano Street (between Sarmiento and Aristóbulo del Valle). We crafted a 'fire monster' mythology blending cave-art textures with sharp geometry inside a cavern-like room anchored by a glass-enclosed open fire. The rollout combined a staggered influencer campaign and travel-agency partnerships, earning a strong opening reception."
    },
    unfilteredDescription: {
      es: "En calle Belgrano sobran parrillas para turistas que ponen una vaca en el logo y listo. Acá armamos marca de cero pensando en un salón tipo cueva con fuego vidriado: un 'monstruo de fuego' que mezcla trazo rupestre y geometría filosa. Después no lo dejamos librado al azar — armamos campaña de influencers escalonada y laburo con agencias turísticas. Entró bien desde el día uno.",
      en: "Belgrano Street has no shortage of tourist steakhouses slapping a bull outline on the door. We built CHAMA from zero around its cave-like room and glass-walled flames: a 'fire monster' where prehistoric marks meet crisp geometry. Then we backed the launch with staggered influencers and travel agencies — landed solidly right out of the gate."
    },
    directorsNote: {
      es: "Restaurantes con fuego en Mendoza hay uno por cuadra. La salida digna fue inventarle su propia mitología.",
      en: "Open-fire spots in Mendoza sit on every corner. The smart move was giving this one its own mythology."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" },
      { role: "Voz & Tono", name: "Bernarda Bastías" },
      { role: "Equipo", name: "PAGE." }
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
    index: "10",
    featured: false,
    livingCaseUrl: "./cases/el-vaqueano/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "EL VAQUEANO",
    client: "El Vaqueano",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa & de Proyecto", en: "Creative & Project Direction" },
    discipline: { es: "Naming · Branding · Trama · Packaging", en: "Naming · Branding · Pattern · Packaging" },
    tagline: {
      es: "Carne premium argentina envasada al vacío por delivery y paquetería, respaldada por campos y matadero propios.",
      en: "Vacuum-sealed premium Argentine beef shipped direct, backed by owned ranches and processing plant."
    },
    unfilteredTagline: {
      es: "Si tenés campos y matadero propios, no hace falta poesía de estanciero: rojo sangre, negro, hueso y carne argentina al hueso.",
      en: "If you own the ranches and slaughterhouse, skip the rustic poetry: deep red, black, bone, and direct Argentine beef."
    },
    description: {
      es: "Dirección creativa y de proyecto para El Vaqueano, propuesta de carne premium envasada al vacío para delivery y paquetería con proyección a local físico. Con campos y matadero propios como diferencial real, enfocamos toda la identidad en la calidad bovina argentina a través de naming, branding, trama gráfica, uniformes y packaging.",
      en: "Creative and project direction for El Vaqueano, a vacuum-sealed premium beef line built for delivery and shipping with plans for a flagship shop. Grounded in owned ranches and processing facilities, we focused the identity directly on Argentine beef quality across naming, branding, custom pattern, uniforms, and packaging."
    },
    unfilteredDescription: {
      es: "Acá la ventaja competitiva ya venía puesta: campos y matadero propios. Nada de chamuyo boutique ni caja dorada para vender dos bifes. Armamos naming, identidad, trama, uniforme y packaging para que la caja al vacío llegue por correo o moto con pinta de marca seria y foco absoluto en la carne bovina argentina, ya pensando el salto a local propio.",
      en: "The real edge was already on the table: owned ranches and plant. No boutique pretense or gold-foil boxes just to ship two steaks. We built naming, branding, pattern, uniforms, and vacuum-pack graphics so every parcel lands looking serious, with a straight path toward a brick-and-mortar shop."
    },
    directorsNote: {
      es: "Cuando el producto viene de campos propios, el diseño no tiene que adornarlo: tiene que dejar que mande.",
      en: "When the beef comes straight from owned ranches, design shouldn't dress it up — just get out of its way."
    },
    credits: [
      { role: "Dirección Creativa & de Proyecto", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" }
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
    index: "11",
    featured: false,
    livingCaseUrl: "./cases/box/index.html",
    livingCaseBadge: { es: "CASO VIVO · 8 SECCIONES", en: "LIVING CASE · 8 SECTIONS" },
    title: "BOX — ARQUITECTURA",
    client: "BOX Arquitectura",
    location: "Buenos Aires",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Creativa & de Proyecto", en: "Creative & Project Direction" },
    discipline: { es: "Rebranding · Retícula · Papelería Técnica · Obra", en: "Rebranding · Grid · Technical Stationery · Site" },
    tagline: {
      es: "Actualización de marca para un estudio porteño con 15 años de trayectoria: retículas vivas y enfoque editorial para cederle el protagonismo a la obra.",
      en: "Brand refresh for a 15-year Buenos Aires studio: living grids and an editorial lens putting every finished build front and center."
    },
    unfilteredTagline: {
      es: "Quince años construyendo en serio sin tocar la marca: la aggiornamos sin borrarles la esencia para que hablen los proyectos, no el logo.",
      en: "Fifteen years building real spaces without updating their brand: modernized cleanly so the projects lead instead of the logo."
    },
    description: {
      es: "Dirección creativa y de proyecto para BOX Arquitectura en Buenos Aires, estudio reconocido que llevaba 15 años sin renovar su marca. Buscamos actualizarla sin perder su esencia mediante retículas vivas y un enfoque editorial pensado para darle protagonismo absoluto al proyecto entregado. Incluyó manual de voz y tono, estrategia por proyecto, papelería técnica (planos, membretadas), redes y aplicaciones en obra y paredes.",
      en: "Creative and project direction for BOX Arquitectura in Buenos Aires, an established studio refreshing its brand after 15 years. We modernized the system without losing its core DNA using living grids and an editorial framework that keeps finished builds front and center. Deliverables spanned a voice & tone manual, per-project storytelling strategy, technical stationery (blueprints, letterheads), social media, and on-site wall applications."
    },
    unfilteredDescription: {
      es: "Cuando un estudio lleva 15 años entregando obras grandes, no necesita inventarse un relato filosófico ni poner renders genéricos: necesita una identidad que acompañe con oficio. Ordenamos BOX con retículas vivas en azul técnico (#144391), rojo (#AD1A18), blanco y negro, un manual de voz y tono directo, estrategia por proyecto, papelería técnica para planos y membretadas, redes y gráfica aplicada directo en obra.",
      en: "When a studio spends 15 years delivering real architecture, it doesn't need vague manifestos or glossy stock renders — it needs a system built like a blueprint. We refreshed BOX with living grids in technical blue (#144391), red (#AD1A18), black, and white, a crisp voice manual, per-project framing, blueprint and letterhead stationery, social templates, and jobsite graphics."
    },
    directorsNote: {
      es: "Si tu estudio vive de entregar obras impecables, la marca no tiene que competirle al edificio: tiene que sostenerlo como una buena estructura.",
      en: "When your studio delivers sharp architecture, your brand shouldn't fight the building — it should frame it like a good grid."
    },
    credits: [
      { role: "Dirección Creativa & de Proyecto", name: "Gianluca Gallerani" },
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
    index: "12",
    featured: false,
    livingCaseUrl: "./cases/mr-pedro/index.html",
    livingCaseBadge: { es: "CASO VIVO · 7 SECCIONES", en: "LIVING CASE · 7 SECTIONS" },
    title: "MR. PEDRO — COCINA ARGENTINA",
    client: "Mr. Pedro",
    location: "Buenos Aires · Argentina",
    year: "2026",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Rebranding · Letristas · Cartelería · Interiorismo", en: "Rebranding · Sign Painting · Signage · Interiors" },
    tagline: {
      es: "Rebranding de una casa con historia conectando al personaje Mr. Pedro con una herencia tana sutil, sin caer en clichés.",
      en: "Rebranding a house with deep history, tying the Mr. Pedro character to subtle Italian roots with zero clichés."
    },
    unfilteredTagline: {
      es: "Tradición porteña y guiño tano medido al milímetro: verde, crema, ocre, oficio de letrista y cero mantel a cuadros obvio.",
      en: "Classic local warmth with subtle Italian heritage: green, cream, ochre, real sign painters, and not a single checkered-tablecloth cliché."
    },
    description: {
      es: "Rebranding integral para Mr. Pedro, un local con mucha historia y tradición. El foco estuvo en modernizar el sistema conectando al personaje Mr. Pedro con la cultura tana de forma sutil —sin caer en estereotipos— en verde (#3A5635), crema (#F4E2D0), ocre (#D57B0E) y rojo (#870E08). El proyecto coordinó letristas, carteleros e interioristas junto a BOX Arquitectura en obra y remodelación.",
      en: "Comprehensive rebrand for Mr. Pedro, a venue anchored in decades of tradition. We modernized the visual world by weaving subtle Italian cultural cues into the Mr. Pedro character — steering clear of stereotypes — across green (#3A5635), cream (#F4E2D0), ochre (#D57B0E), and red (#870E08). Execution brought together sign painters, fabricators, and interior designers alongside BOX Arquitectura on the remodel."
    },
    unfilteredDescription: {
      es: "Con Mr. Pedro era fácil pifiarla: agarrar un clásico con años encima y llenarlo de banderitas italianas o modernizarlo tanto que pierda el alma. Elegimos el camino fino: rescatamos al personaje y lo cruzamos con la cultura tana bien sutil, sumando oficio real —letristas, carteleros e interioristas— y la obra de BOX Arquitectura. Tradición puesta al día sin perder barrio.",
      en: "It would have been easy to ruin Mr. Pedro either by drowning it in Italian clichés or scrubbing away its history. We kept the balance tight: refreshed the character with understated Italian roots and brought in real tradespeople — sign painters, signage makers, interior designers — plus BOX Arquitectura handling the remodel."
    },
    directorsNote: {
      es: "La buena vida no necesita manteles almidonados ni guiños obvios. Necesita carácter, oficio de letrista y calidez real.",
      en: "The good life doesn't need starched linen or obvious props. It takes character, steady brushwork, and real warmth."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" },
      { role: "Obra & Remodelación", name: "BOX Arquitectura" },
      { role: "Equipo", name: "PAGE." }
    ],
    cover: "./cases/mr-pedro/assets/app-clasicos-sello.jpg",
    media: [
      { type: "image", src: "./cases/mr-pedro/assets/app-clasicos-sello.jpg" },
      { type: "image", src: "./cases/mr-pedro/assets/app-packaging-faja.jpg" },
      { type: "image", src: "./cases/mr-pedro/assets/app-uniformes.jpg" }
    ]
  },
  {
    id: "burgerhood",
    index: "13",
    featured: false,
    title: "BURGERHOOD — CAMPAÑAS",
    client: "Burgerhood",
    location: "Mendoza · Argentina",
    year: "2024—2025",
    category: "campaigns",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Trabajo Mensual · 4 Campañas · Dirección de Arte", en: "Monthly Retainer · 4 Campaigns · Art Direction" },
    tagline: {
      es: "Dirección creativa mensual en clave drive-in Miami años 50: irónica, con humor y al margen de las modas locales en cuatro universos.",
      en: "Ongoing creative direction channeling a 1950s Miami drive-in: witty, ironic, and immune to local trends across four worlds."
    },
    unfilteredTagline: {
      es: "Mientras todas las hamburgueserías copiaban la misma luz neón oscura, acá jugamos al drive-in Miami 50s con humor y sin aburrir nunca.",
      en: "While every burger joint copied the same dark-neon look, we built a cheeky 1950s Miami drive-in universe that refuses to repeat itself."
    },
    description: {
      es: "Trabajo mensual continuo de dirección creativa para Burgerhood. El universo parte de un drive-in de Miami de los años 50 —irónico, luminoso y con humor—, deliberadamente exento de las modas gastronómicas locales. Cada lanzamiento despliega un imaginario propio: Foodporn, Club House, Halloween y College.",
      en: "Ongoing monthly creative direction for Burgerhood. Grounded in an ironic, humor-driven 1950s Miami drive-in aesthetic deliberately detached from local trends, each launch opens its own visual chapter: Foodporn, Club House, Halloween, and College."
    },
    unfilteredDescription: {
      es: "Laburo mensual donde la regla número uno es no copiar el manual de la hamburguesería genérica de turno. Nos paramos en un drive-in Miami años 50 con ironía, color y humor propio, y cada mes saltamos de mundo —del primer plano tentador de Foodporn al Club House, Halloween y College— para que el feed siempre sorprenda y te dé ganas de pedir.",
      en: "Monthly work with one ground rule: ignore whatever trend every other burger shop is copying this quarter. Anchored in a tongue-in-cheek 1950s Miami drive-in vibe, we jump into a fresh concept every drop — tight-frame Foodporn, Club House, Halloween, and College — keeping the feed sharp and hungry."
    },
    directorsNote: {
      es: "Si una foto de hamburguesa no te da hambre en dos segundos, la produjeron con demasiado miedo.",
      en: "If a burger shot doesn't make you hungry in two seconds, someone overthought the lighting."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Equipo", name: "PAGE." }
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
    index: "14",
    featured: false,
    title: "STEEL DESIGN",
    client: "Steel Design",
    location: "Mendoza · Argentina",
    year: "2025",
    category: "branding",
    role: { es: "Dirección Creativa & Estratégica", en: "Creative & Strategic Direction" },
    discipline: { es: "Rebranding · Estrategia · Pauta · Web & Embudo", en: "Rebranding · Strategy · Ads · Web & Funnel" },
    tagline: {
      es: "Rebranding, tono y embudo digital para elevar el steel frame por encima del estándar rígido del rubro constructivo.",
      en: "Rebranding, voice, and sales funnel elevating steel-frame construction beyond the industry's stiff mold."
    },
    unfilteredTagline: {
      es: "Un rubro súper cuadrado lleno de folletos grises y baches de comunicación: ordenamos marca, pauta, web y embudo para vender mejor.",
      en: "A notoriously stiff industry full of dry brochures and broken comms: we rebuilt brand, ads, web, and sales funnel to actually convert."
    },
    description: {
      es: "Rebranding integral para Steel Design en un segmento —el steel frame— habitualmente rígido y con baches fuertes de comunicación. Abarcó identidad visual, manual de fotografía, voz y tono, estrategia de comunicación y pauta, refinamiento del sitio web y armado del embudo de venta.",
      en: "Full rebrand for Steel Design inside steel-frame construction — a traditionally rigid category plagued by communication gaps. Scope spanned visual identity, photography manual, voice & tone, communications and paid-media strategy, website refinement, and sales funnel design."
    },
    unfilteredDescription: {
      es: "Si mirás diez empresas de steel frame seguidas, todas muestran la misma foto fría de perfiles metálicos con texto técnico que nadie entiende. Con Steel Design aprovechamos esos baches enormes de comunicación: junto a Guillermo Reale rehicimos branding y tono, ordenamos la estrategia y la pauta, refinamos la web y armamos un embudo de venta que no espante al cliente real.",
      en: "Look at ten steel-frame companies in a row and they all show the same cold beam photos wrapped in unreadable jargon. That gap was a gift. With Guillermo Reale we rebuilt the identity and tone, tightened paid media and comms strategy, cleaned up the website, and fixed the sales funnel so real buyers actually reach out."
    },
    directorsNote: {
      es: "En un sector donde todos hablan en lenguaje de planilla Excel, explicar claro ya es una ventaja brutal.",
      en: "In a category where everyone talks like a spreadsheet, speaking plainly is an unfair advantage."
    },
    credits: [
      { role: "Dirección Creativa & Estratégica", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Guillermo Reale" }
    ],
    cover: "./assets/steel-design/mockup-01.jpg",
    media: [
      { type: "image", src: "./assets/steel-design/mockup-01.jpg" },
      { type: "image", src: "./assets/steel-design/mockup-02.jpg" },
      { type: "image", src: "./assets/steel-design/mockup-03.jpg" }
    ]
  },
  {
    id: "kuro-fuego",
    index: "15",
    featured: false,
    title: "KURO — RESTAURANT DE FUEGO",
    client: "KURO",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Ilustración al Carbón · Dirección Foto", en: "Identity · Charcoal Illustration · Photo Direction" },
    tagline: {
      es: "Identidad táctil e internacional para un restaurante de fuego dentro de una bodega casi centenaria, rompiendo el típico menú solemne.",
      en: "Tactile, international identity for a fire restaurant inside a nearly century-old winery, breaking past stiff winery-menu norms."
    },
    unfilteredTagline: {
      es: "Socios brasileros, argentinos y chilenos en una bodega casi centenaria: bajar la ceremonia sin perder textura ni carácter.",
      en: "Brazilian, Argentine, and Chilean partners inside a near-centennial winery: accessible energy without losing warmth or craft."
    },
    description: {
      es: "Dirección creativa integral para KURO, restaurante emplazado en una bodega casi centenaria e impulsado por socios de Brasil, Argentina y Chile. El objetivo fue diferenciarse del menú clásico y solemne de bodega con una propuesta más accesible, internacional y táctil apoyada en trazos al carbón y fotografía atmosférica.",
      en: "Comprehensive creative direction for KURO, a restaurant housed in a nearly 100-year-old winery backed by Brazilian, Argentine, and Chilean partners. The goal was to stand apart from conventional winery dining with a more approachable, international proposition grounded in charcoal illustration and atmospheric photography."
    },
    unfilteredDescription: {
      es: "Cuando comés en una bodega casi centenaria de Mendoza, el menú suele sentirse como un examen de protocolo. Los dueños —brasileros, argentinos y chilenos— querían todo lo contrario: fuego, vino y una mesa más abierta e internacional. Bajamos esa vibra con trazos al carbón, texturas de tierra y fotos con clima real, nada acartonado.",
      en: "Winery restaurants in Mendoza often feel like an etiquette test. KURO's Brazilian, Argentine, and Chilean partners wanted the opposite: fire, wine, and an approachable international table. We translated that into charcoal brushwork, earthy textures, and moody photography that invites people in."
    },
    directorsNote: {
      es: "Cien años de bodega te dan peso; el truco está en no confundir respeto con solemnidad aburrida.",
      en: "A century-old winery gives you gravity — just don't mistake respect for boredom."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" },
      { role: "Dirección de Arte Foto", name: "Martina Capalbo, Luciana Perviú" },
      { role: "Fotografía", name: "Florencia Groppa, Maira García" },
      { role: "Equipo", name: "PAGE." }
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
    index: "16",
    featured: false,
    title: "MANGA — CAKE & PANCITO CLUB",
    client: "Manga Club",
    location: "Mendoza · Argentina",
    year: "2024",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Naming · Branding · Packaging · Voz y Tono", en: "Naming · Branding · Packaging · Voice & Tone" },
    tagline: {
      es: "Pastelería francesa y panificados de alta calidad bajados a un tono informal, amarillo y urbano para acercarlos a todo el mundo.",
      en: "High-craft French pastry and breads brought down to an informal, bright-yellow urban identity made for everyone."
    },
    unfilteredTagline: {
      es: "Sacar la técnica francesa de la vitrina intocable y meterla en cajas amarillas, stickers y humor cotidiano.",
      en: "Pulling French pastry technique out of the untouchable display case and dropping it into bright-yellow boxes and stickers."
    },
    description: {
      es: "Proyecto de la pastelera de un grupo gastronómico que buscaba acercar pastelería francesa y panificados de alta calidad a un público amplio y descontracturado. Desarrollamos naming, branding, redes, packaging, uniformes, stickers y manual de voz y tono.",
      en: "Launched by a hospitality group's head pastry chef to make top-tier French pastry and baked goods approachable for everyone. Scope covered naming, branding, social media, packaging, uniforms, stickers, and a full voice & tone manual."
    },
    unfilteredDescription: {
      es: "La pastelería francesa suele intimidar con precios y caras serias. Con Manga Club dimos vuelta el tablero: técnica de primera, producto serio, pero en amarillo chillón, con stickers, uniformes con onda y un manual de voz y tono que habla como un amigo en lugar de un sommelier de macarons. Naming, branding, redes, packaging y toda la calle.",
      en: "French pastry has a habit of feeling stiff and unapproachable. Manga Club flipped that script: serious technique, real ingredients, wrapped in loud yellow boxes, stickers, streetwise uniforms, and a brand voice that talks like a friend instead of a velvet-rope pâtisserie. Naming, branding, social, packaging, the works."
    },
    directorsNote: {
      es: "La mejor forma de honrar la técnica francesa es sacarla del pedestal para que la coma mucha más gente.",
      en: "The best tribute to French technique is taking it off the pedestal so way more people actually eat it."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Camila López" },
      { role: "Voz & Tono", name: "Bernarda Bastías" }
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
    index: "17",
    featured: false,
    title: "TORITO STEAK HOUSE",
    client: "Torito Steak House",
    location: "Mendoza · Argentina",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa & Estratégica", en: "Creative & Strategic Direction" },
    discipline: { es: "Rebranding Total · Naming · Film · Fotografía", en: "Full Rebrand · Naming · Film · Photography" },
    tagline: {
      es: "De Torito a Torito Steak House: rebranding total vigente que suma llegada al turista sin soltar la identidad local.",
      en: "From Torito to Torito Steak House: a full lasting rebrand bridging international visitors and local loyalty."
    },
    unfilteredTagline: {
      es: "Sumarle 'Steakhouse' fue una decisión estratégica concreta para hablarle al turista sin traicionar al cliente mendocino; todavía hoy sigue vigente.",
      en: "Adding 'Steakhouse' was a practical move to catch visitors without losing locals — still running strong today."
    },
    description: {
      es: "Rebranding integral aún vigente para un clásico de la parrilla mendocina. Se llamó originalmente Torito y sumamos 'Steakhouse' para acercar la propuesta al público turista internacional sin perder raíz ni público local. Incluyó identidad, storytelling, dirección de arte, videos y fotografía.",
      en: "End-to-end rebrand — still active today — for a Mendoza grill favorite. Originally known simply as Torito, we added 'Steakhouse' to welcome international visitors without alienating loyal locals, spanning identity, storytelling, art direction, films, and photography."
    },
    unfilteredDescription: {
      es: "A veces la decisión más inteligente de branding entra en una sola palabra: antes era Torito a secas, le sumamos 'Steakhouse' para que el turista entienda al toque qué come ahí, pero cuidamos todo el carácter para que el mendocino siga sintiendo que es su casa. Rebranding completo, videos y fotos junto a Guillermo Reale, PAGE. y equipo, vigente hasta hoy.",
      en: "Sometimes the sharpest branding call is a single word: Torito became Torito Steak House so tourists immediately knew what was on the grill, while keeping enough local grit that Mendoza regulars still felt at home. Full rebrand, films, and photo shoot alongside Guillermo Reale and PAGE. — still running unchanged."
    },
    directorsNote: {
      es: "Un rebranding bueno no es el que gana likes el mes que sale: es el que pasan los años y sigue funcionando en la puerta.",
      en: "A good rebrand isn't judged by launch-week likes — it's judged by still holding up at the door years later."
    },
    credits: [
      { role: "Dirección Creativa & Estratégica", name: "Gianluca Gallerani" },
      { role: "Diseño Gráfico", name: "Guillermo Reale" },
      { role: "Dirección de Arte Foto", name: "Luciana Perviú, Martina Capalbo" },
      { role: "Fotografía", name: "Florencia Groppa" },
      { role: "Equipo", name: "PAGE." }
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
    index: "18",
    featured: false,
    title: "CASA VIGIL / EL ENEMIGO",
    client: "Casa Vigil / El Enemigo",
    location: "Chachingo, Mendoza",
    year: "2019—2025",
    category: "audiovisual",
    role: { es: "Dirección Creativa & de Arte", en: "Creative & Art Direction" },
    discipline: { es: "6 Años · Dirección Visual · Foto & Video", en: "6 Years · Visual Direction · Photo & Video" },
    tagline: {
      es: "Seis años dentro de Universo Vigil traduciendo la pericia, cercanía e ingredientes locales de Casa Vigil / El Enemigo a la altura de sus vinos.",
      en: "Six years inside Universo Vigil translating the craft, warmth, and local produce of Casa Vigil / El Enemigo to match its wines."
    },
    unfilteredTagline: {
      es: "Seis años de escuela real siguiendo la velocidad mental de Ale Vigil en plena explosión mundial de la bodega.",
      en: "Six intense years matching Ale Vigil's pace right as the winery exploded onto the world stage."
    },
    description: {
      es: "Seis años de trabajo continuo junto a Universo Vigil (2019—2025) dirigiendo creatividad, arte, fotografía y piezas audiovisuales para Casa Vigil / El Enemigo en Chachingo. El objetivo siempre fue sostener en imagen la pericia técnica, la cercanía humana y los ingredientes locales a la altura de los vinos de Alejandro Vigil.",
      en: "Six continuous years inside Universo Vigil (2019—2025) leading creative direction, art direction, photography, and film for Casa Vigil / El Enemigo in Chachingo. The goal was always matching Alejandro Vigil's wines with imagery reflecting real craft, warmth, and local ingredients."
    },
    unfilteredDescription: {
      es: "Fueron seis años intensos construyendo criterio sobre la marcha. El verdadero desafío fuera de cámara era seguirle el ritmo a la velocidad mental de Ale Vigil en pleno auge global de la bodega: diez ideas por minuto, estándares altísimos y cero margen para la foto fría de catálogo. Entre Chachingo, Fer Forni, Lucas Attori y el equipo de PAGE. bajamos una narrativa visual que se siente cercana y real.",
      en: "Six years that doubled as a masterclass. Honestly, the toughest part off camera was keeping up with Ale Vigil's brain during the winery's global boom — ten ideas a minute, sky-high standards, and zero patience for sterile catalog shots. Together with Fer Forni, Lucas Attori, and PAGE., we kept the visuals as grounded and sharp as the wines."
    },
    directorsNote: {
      es: "Cuando una bodega crece al ritmo de la cabeza de Ale Vigil, o aprendés a editar rápido o te pasan por arriba.",
      en: "When a winery moves at the speed of Ale Vigil's mind, you either keep your instincts sharp or get left behind."
    },
    credits: [
      { role: "Dirección Creativa & de Arte", name: "Gianluca Gallerani" },
      { role: "Foto / Video", name: "Fer Forni" },
      { role: "Foto / Video", name: "Lucas Attori" },
      { role: "Equipo", name: "PAGE." }
    ],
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
    index: "19",
    featured: false,
    title: "VOUCHEROO!",
    client: "Voucheroo!",
    location: "Global",
    year: "2020 / 2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Naming · Rebranding · Manuales de Uso · Voz", en: "Naming · Rebranding · User Guides · Voice" },
    tagline: {
      es: "Nacida en pandemia (2020) para reemplazar cartas físicas: +100 clientes en Argentina y Chile y rebranding 2023 con humor y claridad.",
      en: "Born during the 2020 lockdown to replace paper menus: 100+ clients across Argentina and Chile, refreshed with wit in 2023."
    },
    unfilteredTagline: {
      es: "De solución de emergencia en 2020 a producto real con más de 100 clientes en Argentina y Chile — y todavía sigue viva.",
      en: "From a 2020 emergency workaround to a live product serving 100+ restaurants in Argentina and Chile — still kicking."
    },
    description: {
      es: "Creación de marca en pandemia (2020) para reemplazar cartas físicas en gastronomía y acompañar una operación que superó los 100 clientes activos en Argentina y Chile. En 2023 lideramos el rebranding completo junto a Camila López sumando cercanía, humor y manuales de uso amenos frente a la complejidad operativa de esa escala.",
      en: "Brand creation in 2020 to replace physical restaurant menus — growing past 100 clients across Argentina and Chile, still active today. In 2023 we led a full rebrand with Camila López, adding warmth, humor, and approachable user manuals to tame the complexity of serving that many venues."
    },
    unfilteredDescription: {
      es: "Muchísimas startups gastronómicas de pandemia murieron al año siguiente; Voucheroo! no. Arrancó en 2020 con Juanse Olguin en el desarrollo inicial y pegó más de 100 clientes en Argentina y Chile (y sigue viva). En 2023 la repensamos con Camila López para que deje de sonar a software aburrido: cercanía, humor y manuales de uso que cualquiera entiende sin pedir un curso.",
      en: "Most pandemic-era hospitality tools vanished inside twelve months — Voucheroo! stuck around. Launched in 2020 with Juanse Olguin handling initial development, it crossed 100+ active venues in Argentina and Chile and is still live. For the 2023 rebrand with Camila López, we ditched dry SaaS tone for humor and user guides you can read without needing a manual for the manual."
    },
    directorsNote: {
      es: "Cuando atendés más de 100 locales, un manual aburrido es un ticket de soporte esperando explotar. El humor también baja la fricción.",
      en: "When you support 100+ venues, a dull manual is just a support ticket waiting to happen. Humor kills friction."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Desarrollo inicial", name: "Juanse Olguin" },
      { role: "Rebranding", name: "Camila López" }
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
    index: "20",
    featured: false,
    title: "BRADER HOPS",
    client: "Brader Hops",
    location: "Mendoza · Argentina",
    year: "5 años",
    category: "branding",
    role: { es: "Dirección Creativa & Estratégica", en: "Creative & Strategic Direction" },
    discipline: { es: "Comunicación · Latas · Eventos · Colaboraciones", en: "Comms · Cans · Events · Collaborations" },
    tagline: {
      es: "Cinco años acompañando a dos hermanos cerveceros: tono más auténtico y rasposo en latas, redes, eventos, intervenciones y colaboraciones.",
      en: "Five years alongside two brewing brothers: shifting a traditional craft brand toward raw authenticity across cans, events, and collabs."
    },
    unfilteredTagline: {
      es: "Cinco años de birra real con dos hermanos: menos pose artesanal perfecta y más carácter rasposo, latas y calle.",
      en: "Five years with two brothers brewing real beer: less polished craft-expo gloss, more gritty character, cans, and street presence."
    },
    description: {
      es: "Cinco años de dirección creativa y estratégica junto a los dos hermanos detrás de Brader Hops. Transformamos una marca tradicional en un proyecto más auténtico, canchero y rasposo, abarcando comunicación integral, diseño de latas, redes, eventos, intervenciones en el local, colaboraciones y campañas.",
      en: "Five years of creative and strategic direction alongside the two brothers behind Brader Hops. We evolved a traditional brewery into a sharper, grittier, more authentic brand across ongoing comms, can design, social media, events, taproom interventions, collaborations, and campaigns."
    },
    unfilteredDescription: {
      es: "Laburar cinco años seguidos con la misma marca te da una perspectiva distinta: no se trata de tirar una presentación bonita e irse, sino de sostener el pulso mes tras mes. Agarramos la cervecería tradicional de dos hermanos y le subimos la mugre justa —canchera, auténtica y rasposa— en latas, redes, fiestas, intervenciones en barra y colaboraciones con otras marcas.",
      en: "Sticking with one brand for five straight years keeps you honest — you don't drop a shiny deck and vanish, you build momentum month after month. We took two brothers' traditional brewery and gave it an authentic, gritty edge across cans, social, live events, taproom takeovers, and cross-brand collabs."
    },
    directorsNote: {
      es: "Sostener una voz durante cinco años seguidos es diez veces más difícil que inventarla para un concurso.",
      en: "Keeping a brand voice sharp for five straight years is ten times harder than inventing one for a single launch deck."
    },
    credits: [
      { role: "Dirección Creativa & Estratégica", name: "Gianluca Gallerani" }
    ],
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
    index: "21",
    featured: false,
    title: "CHACHINGO JBJ",
    client: "Universo Vigil",
    location: "Mendoza · Argentina",
    year: "2019—2020",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Personajes de Marca · Editorial de Carta", en: "Brand Characters · Editorial Menu" },
    tagline: {
      es: "Formato rápido y cervecero dentro de Universo Vigil: gráfica rockera, vintage e irónica para despegarse del molde estándar.",
      en: "Fast-casual beer format inside Universo Vigil: rock-infused, vintage-ironic graphics breaking past cookie-cutter taprooms."
    },
    unfilteredTagline: {
      es: "Mi primer salto a dirección creativa siendo community manager: 'si me salía mal, me rajaban'. Salió bien (aunque después cerrara el local).",
      en: "My very first leap into creative direction while still a community manager: 'if it bombed, I was fired.' It worked — even if the partners later split."
    },
    description: {
      es: "Dirección creativa para el formato rápido y cervecero de Universo Vigil (2019—2020). Apostamos por personajes ilustrados y una gráfica de espíritu trash, rockero y vintage irónico para diferenciarse de una escena de cervecerías cada vez más idénticas entre sí.",
      en: "Creative direction for Universo Vigil's fast-casual beer concept (2019—2020). Custom illustrated characters and an ironic vintage-rock aesthetic set it apart from a wave of nearly identical craft taprooms."
    },
    unfilteredDescription: {
      es: "Proyecto que guardo con cariño especial porque fue mi bautismo en dirección creativa: todavía laburaba de community manager y me tocó dirigir todo bajo una certeza simple —si me salía mal, me rajaban—. Fuimos al choque con estética trash, rockera y vintage irónica porque ya todas las cervecerías eran fotocopias. La marca salió bárbaro; tiempo después los socios se separaron y el local cerró, cosas del rubro.",
      en: "Soft spot for this one: it was my first real shot at creative direction back when I was still a community manager, knowing very well that if it flopped I'd be out the door. We leaned into trashy, vintage-rock irony because every taproom in town was copying the same chalkboard template. The brand landed nicely; the partners later split and closed the venue — hospitality life."
    },
    directorsNote: {
      es: "Mucho oficio nace de agarrar un fierro caliente cuando todavía sos el community manager y no hay red abajo.",
      en: "A lot of real instinct gets forged taking the wheel when you're still the community manager with no safety net."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" }
    ],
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
    index: "22",
    featured: false,
    title: "2456 — WINES",
    client: "2456 Wines",
    location: "Mendoza · Argentina",
    year: "2022—2023",
    category: "audiovisual",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Film · Fotografía · Storytelling", en: "Film · Photography · Storytelling" },
    tagline: {
      es: "Proyecto de cuatro ex Pumas uniendo rugby, vino y storytelling de aventura y descubrimiento en una pieza audiovisual y serie fotográfica.",
      en: "Four former Los Pumas players uniting rugby, wine, and adventure storytelling across film and high-contrast photography."
    },
    unfilteredTagline: {
      es: "Cuatro ex Pumas muy conocidos, presupuesto ajustado y el oficio de hacer magia con lo que había en locación.",
      en: "Four famous ex-Pumas, a lean budget, and making the absolute most of what we had on set."
    },
    description: {
      es: "Dirección creativa, pieza audiovisual y ensayo fotográfico para 2456 Wines, proyecto vitivinícola creado por cuatro ex Pumas reconocidos. La narrativa cruza espíritu de rugby, vino y storytelling de aventura y descubrimiento, maximizando el impacto visual con recursos acotados.",
      en: "Creative direction, film piece, and photo essay for 2456 Wines, founded by four renowned former Los Pumas rugby players. The storytelling connects rugby camaraderie, mountain wine, and discovery — stretching lean production resources into bold visual impact."
    },
    unfilteredDescription: {
      es: "Tenías a cuatro ex Pumas súper conocidos atrás de la etiqueta y un presupuesto lejos de un comercial de televisión. En lugar de llorar por el presupuesto, nos apoyamos en la aventura, el descubrimiento y el clima crudo de montaña para sacar una pieza y una serie de fotos con peso. Hacer magia con lo que hay también es dirigir.",
      en: "Four famous former national rugby players behind the bottle — and a budget nowhere near a glossy TV spot. Instead of complaining about gear, we leaned straight into adventure, discovery, and stark mountain light to pull off a film and photo set that punched way above its weight."
    },
    directorsNote: {
      es: "Un presupuesto corto te obliga a tener idea. Si la idea está bien, la cámara más simple la defiende sola.",
      en: "A tight budget forces you to actually have an idea. When the concept lands, lean gear carries it effortlessly."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" }
    ],
    cover: "https://cdn.myportfolio.com/ad9db085-42bb-40d8-9d71-bfc958279930/1fd05239-6d9d-4ae2-993d-48fd7317c33e_carw_16x9x32.jpg?h=2e23280b9ecffd4bb9ac7945cbc6c343",
    media: [
      { type: "video", aspect: "9/16", duration: "0:13", poster: "./assets/2456-wines/poster-01.jpg", src: "https://www-ccv.adobe.io/v1/player/ccv/97vcxLazHup/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View", caption: "FILM — 2456 WINES" },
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
    index: "23",
    featured: false,
    title: "VIGIL WINE CLUB",
    client: "Universo Vigil",
    location: "Argentina",
    year: "2020—2021",
    category: "audiovisual",
    role: { es: "Dirección Creativa & de Arte", en: "Creative & Art Direction" },
    discipline: { es: "Campaña Fotográfica · Dirección de Arte", en: "Photo Campaign · Art Direction" },
    tagline: {
      es: "Nacido en pandemia para sostener la estructura de Universo Vigil: campaña fotográfica donde cada vino se tradujo en madera, frutos o brasas.",
      en: "Born in lockdown to keep Universo Vigil's team running: a photo campaign translating each wine into wood, fruit, or embers."
    },
    unfilteredTagline: {
      es: "Cuando se cerró todo en 2020, inventamos un club para sostener el equipo y retratamos cada botella literal con lo que tiene adentro — madera, fruta o directo al carbón.",
      en: "When lockdown shut every door in 2020, we built a club to sustain the house and photographed each bottle with its own soul — wood, fruit, or straight over coals."
    },
    description: {
      es: "Campaña fotográfica y dirección de arte para el club de vinos nacido en pandemia (2020—2021) con el objetivo de sostener la estructura de Universo Vigil. En lugar de fotos de catálogo estándar, cada etiqueta fue traducida visualmente a través de elementos físicos —madera, frutos o la botella directa al fuego y los carbones—.",
      en: "Photo campaign and art direction for Universo Vigil's wine club, launched during the 2020—2021 lockdowns to sustain the hospitality structure. Instead of sterile catalog packshots, each wine was translated physically into still-lifes — timber, fruit, or bottles set directly against fire and live coals."
    },
    unfilteredDescription: {
      es: "En plena pandemia no había mesas ni turismo, había que sostener la estructura entera de Universo Vigil como fuera. De esa necesidad nació Vigil Wine Club. Para que no pareciera una caja más vendida por Instagram, con Julián Valdivieso tradujimos las notas de cada vino a bodegones físicos: madera, fruta fresca o la botella plantada directo en las brasas.",
      en: "During lockdown there were zero tables and zero tourists, just a whole Universo Vigil team to keep running. Out of that came Vigil Wine Club. To keep it from looking like another generic subscription box, Julián Valdivieso and I staged each bottle literally with its tasting profile — raw wood, fruit, or right on burning coals."
    },
    directorsNote: {
      es: "Las mejores producciones de vino a veces nacen de un apuro real, no de un pitch de agencia con mesa de catering.",
      en: "Sometimes the sharpest wine shoots are born out of real urgency, not a fancy catered agency pitch."
    },
    credits: [
      { role: "Dirección Creativa & de Arte", name: "Gianluca Gallerani" },
      { role: "Fotografía", name: "Julián Valdivieso" }
    ],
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
    index: "24",
    featured: false,
    title: "LA LENGUA DEL DIABLO",
    client: "Universo Vigil",
    location: "Mendoza · Argentina",
    year: "2021—2022",
    category: "audiovisual",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Dirección de Fotografía · Editorial de Producto", en: "Photo Direction · Product Editorial" },
    tagline: {
      es: "Proyecto de salsas picantes de Universo Vigil: una serie visual que traslada la energía trash y picante de su socio protagonista.",
      en: "Hot-sauce spin-off from Universo Vigil: a bold visual series channeling the raw, spicy energy of its founding partner."
    },
    unfilteredTagline: {
      es: "No había nada que suavizar: una marca de salsas picantes hecha para capturar la energía trash y pasada de rosca de quien la creó.",
      en: "Nothing to polish down here: a hot-sauce line shot to match the chaotic, trash-punk energy of its founder."
    },
    description: {
      es: "Dirección creativa y serie fotográfica para la línea de salsas picantes de Universo Vigil (2021—2022). Construimos un registro de alto contraste, sombra dura y actitud directa pensado para reflejar la energía trash y picante del socio protagonista del proyecto.",
      en: "Creative direction and photography series for Universo Vigil's hot-sauce line (2021—2022). Shot with sharp contrast, hard shadows, and unfiltered attitude to mirror the fiery, trash-punk energy of the project's lead partner."
    },
    unfilteredDescription: {
      es: "Si vendés salsas picantes y la foto parece un frasco de mermelada orgánica, le erraste feo. En este spin-off de Universo Vigil la prioridad junto a Julián Valdivieso fue meter en cuadro exactamente la energía trash, insolente y picante del socio protagonista. Luz dura, carácter y ganas de probarla aunque pique.",
      en: "If you're selling hot sauce and your photos look like artisanal jam, you missed the point. For this Universo Vigil side project, Julián Valdivieso and I shot straight for the fiery, unapologetic, trash-rock energy of the partner behind the recipe — hard light, zero polish, pure bite."
    },
    directorsNote: {
      es: "Una salsa picante tiene que arder ya desde la foto. Si se ve educada, fallaste.",
      en: "Hot sauce should sting straight off the photo. If it looks polite, you got it wrong."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Fotografía", name: "Julián Valdivieso" }
    ],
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
    index: "25",
    featured: false,
    title: "BUR 22",
    client: "Universo Vigil",
    location: "Mendoza · Palmares",
    year: "2023",
    category: "branding",
    role: { es: "Dirección Creativa", en: "Creative Direction" },
    discipline: { es: "Identidad · Voz · Diseño · Dirección Visual", en: "Identity · Voice · Design · Visual Direction" },
    tagline: {
      es: "Hamburguesería a la parrilla de Universo Vigil en Palmares, compitiendo al lado de McDonald's con marca, voz y dirección visual montadas sobre un interiorismo ya hecho.",
      en: "Universo Vigil's grilled-burger spot in Palmares sitting right beside McDonald's: brand, voice, and visual direction built around an existing interior."
    },
    unfilteredTagline: {
      es: "Abrir una hamburguesería a la parrilla pegada a McDonald's con el local ya construido: amoldarse sin excusas y salir a pelear con identidad propia.",
      en: "Opening a grilled-burger joint next door to McDonald's with the interior already locked: adapt fast and come out swinging with real voice."
    },
    description: {
      es: "Dirección creativa, identidad, voz y diseño visual para la hamburguesería a la parrilla de Universo Vigil en Palmares. Con el desafío de abrir al lado de McDonald's y con el interiorismo ya ejecutado, adaptamos la marca para dialogar con el espacio existente y potenciar el carácter del producto en fotografía.",
      en: "Creative direction, brand identity, voice, and visual design for Universo Vigil's grilled-burger concept in Palmares. Facing McDonald's right next door and an already-completed interior, we tailored the brand to fit the room and leaned into punchy product photography."
    },
    unfilteredDescription: {
      es: "A veces no elegís el tablero limpio: te entregan el local ya terminado, te dicen que abrís pegado a McDonald's en Palmares y hay que resolverlo. Nos amoldamos al interiorismo que estaba, armamos marca, voz, diseño y dirección visual junto a Fer Forni en fotos y PAGE. en equipo para salir a competir desde la parrilla y la actitud.",
      en: "You don't always get a blank canvas — sometimes the room is already built, McDonald's sits right next door in Palmares, and you make it work. We folded into the finished interior and built the brand, voice, design, and photo direction with Fer Forni and PAGE. so it stood tall on flame-grilled flavor and attitude."
    },
    directorsNote: {
      es: "Dirigir también es saber jugar adentro de una cancha que ya estaba dibujada — y ganar igual.",
      en: "Creative direction also means playing well on a field someone else already lined — and still taking the match."
    },
    credits: [
      { role: "Dirección Creativa", name: "Gianluca Gallerani" },
      { role: "Fotografía", name: "Fer Forni" },
      { role: "Equipo", name: "PAGE." }
    ],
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
  { name: "Escorihuela Gascón", sector: "Vino · 1884", origin: "Mendoza / Global", projectId: "escorihuela-gascon", category: "campaigns" },
  { name: "MATE Bike", sector: "Movilidad Eléctrica", origin: "Copenhagen → AR", projectId: "mate-bike", category: "campaigns" },
  { name: "Estancia Vigil", sector: "Universo Vigil · Hospitalidad", origin: "Los Cardales, BA", projectId: "estancia-vigil", isLivingCase: true, category: "branding", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "Parley", sector: "Alta Coctelería", origin: "Mendoza", projectId: "parley", isLivingCase: true, category: "branding" },
  { name: "Chipirón", sector: "Rosat + Vigil · Cocina de Mar", origin: "Mendoza", projectId: "chipiron", isLivingCase: true, category: "branding", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "ARDA", sector: "Bodegón de Fuego", origin: "Mendoza", projectId: "arda-bodegon", isLivingCase: true, category: "branding" },
  { name: "Chapas", sector: "Cocina & Bar", origin: "Palmares, MDZ", projectId: "chapas", isLivingCase: true, category: "branding" },
  { name: "Sócrates", sector: "Clásico de Barrio", origin: "Caballito, CABA", projectId: "socrates", isLivingCase: true, category: "branding" },
  { name: "CHAMA", sector: "Santuario de Fuego", origin: "Mendoza", projectId: "chama-santuario", isLivingCase: true, category: "branding" },
  { name: "El Vaqueano", sector: "Carnes Premium", origin: "Mendoza", projectId: "el-vaqueano", isLivingCase: true, category: "branding" },
  { name: "BOX Arquitectura", sector: "Arquitectura", origin: "Buenos Aires", projectId: "box-arquitectura", isLivingCase: true, category: "branding" },
  { name: "Mr. Pedro", sector: "Cocina Argentina", origin: "Buenos Aires", projectId: "mr-pedro", isLivingCase: true, category: "branding" },
  { name: "Burgerhood", sector: "Gastronomía · Campañas", origin: "Mendoza", projectId: "burgerhood", category: "campaigns" },
  { name: "Steel Design", sector: "Steel Frame & Arquitectura", origin: "Mendoza", projectId: "steel-design", category: "branding" },
  { name: "KURO", sector: "Restaurant de Fuego", origin: "Mendoza", projectId: "kuro-fuego", category: "branding" },
  { name: "Manga Club", sector: "Pastelería Urbana", origin: "Mendoza", projectId: "manga-club", category: "branding" },
  { name: "Torito Steak House", sector: "Parrilla Contemporánea", origin: "Mendoza", projectId: "torito-steak-house", category: "branding" },
  { name: "Casa Vigil / El Enemigo", sector: "Universo Vigil · Bodega", origin: "Chachingo, MDZ", projectId: "casa-vigil", category: "audiovisual", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "Voucheroo!", sector: "Food-Tech Digital", origin: "Global", projectId: "voucheroo", category: "branding" },
  { name: "Brader Hops", sector: "Cerveza Craft", origin: "Mendoza", projectId: "brader-hops", category: "branding" },
  { name: "Chachingo JBJ", sector: "Universo Vigil · Cervecería", origin: "Mendoza", projectId: "chachingo-jbj", category: "branding", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "2456 Wines", sector: "Vinos de Altura", origin: "Mendoza", projectId: "2456-wines", category: "audiovisual" },
  { name: "Vigil Wine Club", sector: "Universo Vigil · Club de Vinos", origin: "Argentina", projectId: "vigil-wine-club", category: "audiovisual", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "La Lengua del Diablo", sector: "Universo Vigil · Picantes", origin: "Mendoza", projectId: "la-lengua-del-diablo", category: "audiovisual", group: "universo-vigil", universe: "Universo Vigil" },
  { name: "BUR 22", sector: "Universo Vigil · Burgers", origin: "Palmares, MDZ", projectId: "bur-22", category: "branding", group: "universo-vigil", universe: "Universo Vigil" }
];
