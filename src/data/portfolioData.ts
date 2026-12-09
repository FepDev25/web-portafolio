export type Language = 'es' | 'en';

export interface ProjectScreenshot {
  id: string;
  urlBar: string;
  tag: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  /**
   * Ruta opcional dentro de /public (ej: "/projects/sfm/captura-1.png").
   * Si está vacía o aún no subes el archivo, se renderiza automáticamente
   * el wireframe interactivo de alta precisión como placeholder.
   */
  imageSrc?: string;
  imageFit?: 'cover' | 'contain';
  kpis: Array<{ label: Record<Language, string>; value: string }>;
}

export interface EliteProject {
  id: string;
  slug: string;
  statusType: 'live' | 'active';
  statusLabel: Record<Language, string>;
  domainLabel: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  demoUrl?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  evidenceBadges: Array<Record<Language, string>>;
  highlights: Array<Record<Language, string>>;
  stack: string[];
  screenshots: ProjectScreenshot[];
  architecture: {
    diagramTitle: Record<Language, string>;
    mermaid: Record<Language, string>;
  };
}

export interface ExplorerScreenshot {
  src: string;
  caption: Record<Language, string>;
  fit?: 'cover' | 'contain';
  pixelated?: boolean;
}

export interface ExplorerProject {
  id: string;
  categoryLabel: Record<Language, string>;
  statusBadge: Record<Language, string>;
  title: string;
  description: Record<Language, string>;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  screenshots: ExplorerScreenshot[];
}

export interface CertificateMedia {
  label: Record<Language, string>;
  image: string;
  caption: Record<Language, string>;
}

export interface CertificationItem {
  id: string;
  provider: string;
  title: Record<Language, string>;
  focusAreas: string[];
  status: Record<Language, string>;
  credentialUrl?: string;
  credentialLabel?: Record<Language, string>;
  certificates?: CertificateMedia[];
  dateLabel: string;
}

export const PROFILE_INFO = {
  name: 'Diego Felipe Peralta Peralta',
  shortName: 'Diego Felipe Peralta',
  monogram: 'FP',
  location: 'Cuenca, Ecuador',
  email: 'felipebluesdev@gmail.com',
  githubUrl: 'https://github.com/FepDev25',
  githubHandle: 'github.com/FepDev25',
  linkedinUrl: 'https://linkedin.com/in/diego-felipe-peralta-peralta',
  linkedinHandle: 'linkedin.com/in/diego-felipe-peralta-peralta',
  ieeeDoiUrl: 'https://doi.org/10.1109/GPECOM70462.2026.11578476',
  ieeeDoiCode: '10.1109/GPECOM70462.2026.11578476',
  photoUrl: '/me/yo.jpg',
  cvFiles: {
    es: '/cv/CV_Felipe_Peralta.pdf',
    en: '/cv/CV_Felipe_Peralta_en.pdf',
  },
};

export const UI_STRINGS: Record<Language, Record<string, string>> = {
  es: {
    navRole: 'Backend Java • Spring Boot • IA',
    navElite: 'Proyectos',
    navExplorer: 'Explorador',
    navTrajectory: 'Trayectoria & IEEE',
    navMatrix: 'Certificaciones',
    navContact: 'Contacto',
    cmdButton: 'Buscar',
    downloadCv: 'Descargar CV',
    heroBadge: 'DISPONIBLE PARA ROLES BACKEND / FULL STACK • CUENCA, ECUADOR (REMOTO / HÍBRIDO)',
    heroTitlePrefix: 'Arquitectura Backend, ',
    heroTitleHighlight: 'SaaS Multi-Tenant',
    heroTitleSuffix: ' e IA Aplicada en Producción.',
    heroDescription:
      'Ingeniero en Ciencias de la Computación enfocado en llevar software complejo hasta producción. Construyo backends sólidos en Java y Python, plataformas multi-tenant e integraciones prácticas de IA, cuidando la arquitectura, la seguridad y el producto de principio a fin.',
    heroPrimaryCta: 'Explorar Sistemas & Arquitectura ↓',
    heroCopyEmail: 'Copiar Correo',
    heroEmailCopied: '¡Correo Copiado!',
    coreStackLabel: 'CORE STACK //',
    photoHeaderLeft: 'PERFIL DE INGENIERÍA // FELIPE PERALTA',
    photoHeaderRight: 'CUENCA, EC',
    photoCaptionTitle: 'Comunicación Técnica & Autoría Real:',
    photoCaptionBody:
      'Sustentación del sistema de Atención Visual Activa y Reconocimiento Automático de Habla (ASR) con Deep Learning para el asistente robótico educativo Volky.',
    metric1Value: '5 Live',
    metric1Label: 'Sistemas en Producción',
    metric1Sub: 'fepdev.app • simpleit.ec • Vercel',
    metric2Value: 'End-to-End',
    metric2Label: 'Arquitectura, Cloud & QA',
    metric2Sub: 'PostgreSQL RLS • CI/CD • +3,200 tests',
    metric3Value: "IEEE '26",
    metric3Label: 'Co-Autor Publicado (Italia)',
    metric3Sub: 'Digital Twin for Wind Power • GPECOM 2026',
    metric4Value: 'PENSER',
    metric4Label: 'Nominado LatAm 2026',
    metric4Sub: 'Outstanding Student Award (Bothell, WA, USA)',
    eliteEyebrow: '// 01. SELECCIÓN ÉLITE DE INGENIERÍA (TOP 5)',
    eliteTitle: 'Sistemas Principales, Capturas & Arquitectura',
    eliteSubtitle:
      'Sistemas reales en producción. Alterna entre capturas y la pestaña [ ⚡ Vista de Arquitectura ] en cada tarjeta.',
    tabOverview: '🖼️ Impacto & Capturas',
    tabArch: '⚡ Vista de Arquitectura',
    btnLiveDemo: 'Ver en Producción',
    btnSourceCode: 'Código Fuente',
    privateRepoTooltip: 'Repositorio privado',
    btnZoomSlide: 'Ampliar vista',
    archFlowLabel: 'DIAGRAMA DE ARQUITECTURA //',
    explorerEyebrow: '// 02. EXPLORADOR TÉCNICO DE PROYECTOS',
    explorerTitle: 'Más Sistemas, Herramientas & Laboratorio',
    explorerSubtitle:
      'Plataforma EdTech con RAG, ERP de panadería con IA, lector de noticias nativo en Go/GTK4 y desarrollo indie en Godot 4.',
    trajectoryEyebrow: '// 03. TRAYECTORIA INDUSTRIAL, INVESTIGACIÓN & RECONOCIMIENTOS',
    trajectoryTitle: 'Experiencia Real, Publicación IEEE & Educación',
    trajectorySubtitle:
      'Investigación científica indexada en IEEE Xplore, desarrollo SCADA en el sector eléctrico ecuatoriano y reconocimientos internacionales.',
    certsEyebrow: '// 04. FORMACIÓN CONTINUA & CREDENCIALES',
    certsTitle: 'Certificaciones, Cursos & Idiomas',
    certsSubtitle:
      'Formación especializada en arquitectura backend, desarrollo full stack moderno e ingeniería de datos.',
    footerTitle: '¿Buscas un Ingeniero Backend / Full Stack con enfoque en Arquitectura?',
    footerSubtitle:
      'Disponible para entrevistas técnicas, pruebas de arquitectura y posiciones remotas o híbridas.',
    cmdPlaceholder: 'Buscar proyecto, tecnología (pgvector, RLS, Spring Boot, FastAPI) o acción...',
    cmdQuickActions: 'Acciones Rápidas para Reclutadores',
    cmdJumpProjects: 'Saltar a Proyecto Élite (Top 5)',
    cmdCopyAction: 'Copiar correo directo (felipebluesdev@gmail.com)',
    cmdDownloadEs: 'Descargar CV en Español (PDF)',
    cmdDownloadEn: 'Descargar Resume en Inglés (PDF)',
    cmdToggleTheme: 'Alternar Tema Claro / Oscuro',
    cmdToggleLang: 'Cambiar Idioma (Español / Inglés)',
  },
  en: {
    navRole: 'Java Backend • Spring Boot • AI',
    navElite: 'Projects',
    navExplorer: 'Explorer',
    navTrajectory: 'Experience & IEEE',
    navMatrix: 'Certifications',
    navContact: 'Contact',
    cmdButton: 'Search',
    downloadCv: 'Download CV',
    heroBadge: 'AVAILABLE FOR BACKEND / FULL STACK ROLES • CUENCA, ECUADOR (REMOTE / HYBRID)',
    heroTitlePrefix: 'Backend Architecture, ',
    heroTitleHighlight: 'Multi-Tenant SaaS',
    heroTitleSuffix: ' & Applied AI in Production.',
    heroDescription:
      'Computer Science Engineer focused on shipping complex software to production. I build solid backends in Java and Python, multi-tenant platforms, and practical AI integrations — caring about architecture, security, and product craft end to end.',
    heroPrimaryCta: 'Explore Systems & Architecture ↓',
    heroCopyEmail: 'Copy Email',
    heroEmailCopied: 'Email Copied!',
    coreStackLabel: 'CORE STACK //',
    photoHeaderLeft: 'ENGINEERING PROFILE // FELIPE PERALTA',
    photoHeaderRight: 'CUENCA, EC',
    photoCaptionTitle: 'Technical Communication & Real Ownership:',
    photoCaptionBody:
      'Presenting the Active Visual Attention and Deep Learning Automatic Speech Recognition (ASR) system for the Volky educational robotic assistant.',
    metric1Value: '5 Live',
    metric1Label: 'Systems in Production',
    metric1Sub: 'fepdev.app • simpleit.ec • Vercel',
    metric2Value: 'End-to-End',
    metric2Label: 'Architecture, Cloud & QA',
    metric2Sub: 'PostgreSQL RLS • CI/CD • +3,200 tests',
    metric3Value: "IEEE '26",
    metric3Label: 'Published Co-Author (Italy)',
    metric3Sub: 'Digital Twin for Wind Power • GPECOM 2026',
    metric4Value: 'PENSER',
    metric4Label: 'LatAm Nominee 2026',
    metric4Sub: 'Outstanding Student Award (Bothell, WA, USA)',
    eliteEyebrow: '// 01. ELITE ENGINEERING SELECTION (TOP 5)',
    eliteTitle: 'Production Systems, Screenshots & Architecture',
    eliteSubtitle:
      'Real systems running in production. Switch between screenshots and the [ ⚡ Architecture View ] tab on each card.',
    tabOverview: '🖼️ Impact & Screenshots',
    tabArch: '⚡ Architecture View',
    btnLiveDemo: 'Live Production',
    btnSourceCode: 'Source Code',
    privateRepoTooltip: 'Private repository',
    btnZoomSlide: 'Expand view',
    archFlowLabel: 'ARCHITECTURE DIAGRAM //',
    explorerEyebrow: '// 02. TECHNICAL PROJECT EXPLORER',
    explorerTitle: 'More Systems, Desktop Tools & Lab',
    explorerSubtitle:
      'RAG-assisted EdTech platform, AI-powered bakery ERP, native Linux news reader in Go/GTK4, and 2D indie dev in Godot 4.',
    trajectoryEyebrow: '// 03. INDUSTRIAL EXPERIENCE, RESEARCH & HONORS',
    trajectoryTitle: 'Real-World Experience, IEEE Publication & Education',
    trajectorySubtitle:
      'Peer-reviewed research indexed in IEEE Xplore, real-time wind power SCADA engineering, and international academic honors.',
    certsEyebrow: '// 04. CONTINUOUS LEARNING & CREDENTIALS',
    certsTitle: 'Certifications, Courses & Languages',
    certsSubtitle:
      'Specialized training in backend architecture, modern full-stack engineering, and data systems.',
    footerTitle: 'Looking for an Architecture-Minded Backend / Full Stack Engineer?',
    footerSubtitle:
      'Available for technical interviews, architecture walkthroughs, and remote or hybrid opportunities.',
    cmdPlaceholder: 'Search project, technology (pgvector, RLS, Spring Boot, FastAPI) or action...',
    cmdQuickActions: 'Recruiter Quick Actions',
    cmdJumpProjects: 'Jump to Elite Project (Top 5)',
    cmdCopyAction: 'Copy direct email (felipebluesdev@gmail.com)',
    cmdDownloadEs: 'Download Resume in Spanish (PDF)',
    cmdDownloadEn: 'Download Resume in English (PDF)',
    cmdToggleTheme: 'Toggle Light / Dark Mode',
    cmdToggleLang: 'Switch Language (Spanish / English)',
  },
};

export const ELITE_PROJECTS: EliteProject[] = [
  {
    id: 'pa-donde',
    slug: 'pa-donde',
    statusType: 'live',
    statusLabel: {
      es: '● LANDING EN PRODUCCIÓN',
      en: '● LANDING IN PRODUCTION',
    },
    domainLabel: {
      es: 'PRODUCTO URBANO & IA • JAVA 25 + SPRING MODULITH + EXPO',
      en: 'URBAN PRODUCT & AI • JAVA 25 + SPRING MODULITH + EXPO',
    },
    title: {
      es: "Pa' Donde — Plataforma de Planes y Agenda en Cuenca",
      en: "Pa' Donde — Curated Plans & City Agenda in Cuenca",
    },
    subtitle: {
      es: 'Motor determinista de planes reales, app móvil Android y landing editorial bilingüe',
      en: 'Deterministic real-place recommendation engine, Android mobile app, and bilingual editorial landing',
    },
    summary: {
      es: 'Convierte una intención vaga de salida en 3 planes concretos y verificables según momento, compañía, presupuesto y zona de Cuenca, integrando app Android, consola editorial /admin y landing pública.',
      en: 'Turns vague outing intent into 3 concrete, verifiable plans tailored by timing, company, budget, and Cuenca district, uniting an Android app, editorial /admin console, and public landing.',
    },
    demoUrl: 'https://padonde.fepdev.app',
    repoPrivate: true,
    evidenceBadges: [
      {
        es: '● Landing ES/EN en Producción',
        en: '● Bilingual Landing in Production',
      },
      {
        es: '🧠 IA Acotada + Motor Determinista',
        en: '🧠 Bounded AI + Deterministic Engine',
      },
      {
        es: '📱 App Android + Consola /admin',
        en: '📱 Android App + /admin Console',
      },
    ],
    highlights: [
      {
        es: 'Ranking determinista en Spring Boot 4 + Spring Modulith; Gemini (Vertex AI) solo traduce texto libre a filtros y redacta explicaciones con degradación segura.',
        en: 'Deterministic ranking in Spring Boot 4 + Spring Modulith; Gemini (Vertex AI) strictly translates free text to filters and drafts grounded explanations with safe fallback.',
      },
      {
        es: 'App móvil React Native + Expo con flujos Descubrir, Sorpréndeme, Agenda verificada, Comparador y listas privadas con Firebase Auth.',
        en: 'React Native + Expo mobile app featuring Discover, Surprise Me, verified Events Agenda, side-by-side Comparator, and private lists with Firebase Auth.',
      },
      {
        es: 'Ecosistema completo: API Java 25 + PostgreSQL/Flyway, integración Google Places, consola editorial bilingüe y landing pública en Astro.',
        en: 'Complete ecosystem: Java 25 + PostgreSQL/Flyway API, Google Places integration, bilingual editorial console, and public Astro landing.',
      },
    ],
    stack: [
      'Java 25',
      'Spring Boot 4 / Modulith',
      'React Native (Expo)',
      'PostgreSQL + Flyway',
      'Vertex AI + Places',
      'Astro',
    ],
    screenshots: [
      {
        id: 'padonde-1',
        urlBar: 'padonde.fepdev.app',
        imageSrc: '/projects/pa-donde/slide-1.webp',
        imageFit: 'contain',
        tag: {
          es: 'CAPTURA 1 / 3 • PRODUCTO & LANDING EN PRODUCCIÓN',
          en: 'SCREENSHOT 1 / 3 • PRODUCT & PRODUCTION LANDING',
        },
        title: {
          es: "Pa' Donde — Identidad Cuenca Editorial & App Android",
          en: "Pa' Donde — Cuenca Editorial Identity & Android App",
        },
        description: {
          es: 'Presentación del ecosistema Pa’ Donde junto al Parque Calderón y pantallas reales de la app en Android.',
          en: 'Overview of the Pa’ Donde ecosystem alongside Parque Calderón and real Android app screens.',
        },
        kpis: [
          { label: { es: 'Backend', en: 'Backend' }, value: 'Spring Modulith' },
          { label: { es: 'Móvil', en: 'Mobile' }, value: 'Expo + RN' },
          { label: { es: 'Web', en: 'Web' }, value: 'padonde.fepdev.app' },
        ],
      },
      {
        id: 'padonde-2',
        urlBar: 'padonde.fepdev.app/descubrir',
        imageSrc: '/projects/pa-donde/slide-2.webp',
        imageFit: 'contain',
        tag: {
          es: 'CAPTURA 2 / 3 • DESCUBRIR POR CONTEXTO',
          en: 'SCREENSHOT 2 / 3 • CONTEXTUAL DISCOVERY',
        },
        title: {
          es: 'Propuestas Concretas según Contexto, Presupuesto y Zona',
          en: 'Concrete Proposals by Context, Budget & District',
        },
        description: {
          es: 'Captura real en Android mostrando las 3 opciones recomendadas con explicación breve de por qué encajan.',
          en: 'Real Android capture displaying 3 recommended plans with concise explanations of why each fits.',
        },
        kpis: [
          { label: { es: 'Ranking', en: 'Ranking' }, value: 'Deterministic Java' },
          { label: { es: 'IA', en: 'AI' }, value: 'Vertex AI + Fallback' },
          { label: { es: 'Zonas', en: 'Districts' }, value: '9 Zonas + 27 Ref.' },
        ],
      },
      {
        id: 'padonde-3',
        urlBar: 'padonde.fepdev.app/agenda',
        imageSrc: '/projects/pa-donde/slide-3.webp',
        imageFit: 'contain',
        tag: {
          es: 'CAPTURA 3 / 3 • AGENDA VERIFICADA DE EVENTOS',
          en: 'SCREENSHOT 3 / 3 • VERIFIED EVENTS AGENDA',
        },
        title: {
          es: 'Agenda Vigente de Cuenca con Fuentes y Estados Reales',
          en: 'Live Cuenca Agenda with Official Sources & States',
        },
        description: {
          es: 'Agenda de próximos días administrada desde /admin con aviso transparente de reprogramaciones, recinto y salida a Maps.',
          en: 'Upcoming events managed from /admin with transparent reschedule notices, venue info, and Google Maps handoff.',
        },
        kpis: [
          { label: { es: 'Idiomas', en: 'Languages' }, value: 'Bilingüe ES / EN' },
          { label: { es: 'Datos', en: 'Data' }, value: 'Google Places + Admin' },
          { label: { es: 'Auth', en: 'Auth' }, value: 'Firebase + App Check' },
        ],
      },
    ],
    architecture: {
      diagramTitle: {
        es: "Ecosistema Pa' Donde (App Android, Landing, API Modulith & IA)",
        en: "Pa' Donde Ecosystem (Android App, Landing, Modulith API & AI)",
      },
      mermaid: {
        es: `flowchart LR
    Mobile["App Android<br/>React Native + Expo"] -->|"HTTPS + Firebase Auth"| API["API Monolito Modular<br/>Java 25 + Spring Boot 4"]
    Landing["Landing Editorial<br/>Astro + Tailwind"] --> API
    Admin["Consola /admin<br/>Agenda y Lugares"] --> API
    API -->|"Ranking Determinista"| DB[("PostgreSQL + Flyway")]
    API -->|"Consultas Oficiales"| Places["Google Places API"]
    API -->|"Filtros + Explicación"| AI["Vertex AI (Gemini)"]
    Legal["Sitio Legal (/web)<br/>Firebase Hosting"] -.->|"Privacidad / Baja"| Mobile`,
        en: `flowchart LR
    Mobile["Android App<br/>React Native + Expo"] -->|"HTTPS + Firebase Auth"| API["Modular Monolith API<br/>Java 25 + Spring Boot 4"]
    Landing["Editorial Landing<br/>Astro + Tailwind"] --> API
    Admin["/admin Console<br/>Agenda & Venues"] --> API
    API -->|"Deterministic Ranking"| DB[("PostgreSQL + Flyway")]
    API -->|"Official Lookups"| Places["Google Places API"]
    API -->|"Filters + Explanations"| AI["Vertex AI (Gemini)"]
    Legal["Legal Site (/web)<br/>Firebase Hosting"] -.->|"Privacy / Deletion"| Mobile`,
      },
    },
  },
  {
    id: 'cuenca-diorama',
    slug: 'cuenca-diorama',
    statusType: 'live',
    statusLabel: {
      es: '● EN PRODUCCIÓN',
      en: '● IN PRODUCTION',
    },
    domainLabel: {
      es: 'WEBGL / THREE.JS • SIMULACIÓN URBANA PROCEDURAL',
      en: 'WEBGL / THREE.JS • PROCEDURAL URBAN SIMULATION',
    },
    title: {
      es: 'CUENCA · Diorama Urbano 3D',
      en: 'CUENCA · 3D Urban Diorama',
    },
    subtitle: {
      es: 'Maqueta interactiva procedural del Parque Calderón y centro histórico en Three.js',
      en: 'Interactive procedural 3D diorama of Parque Calderón and Cuenca historic center in Three.js',
    },
    summary: {
      es: 'Escena 3D viva del centro histórico de Cuenca construida enteramente por código (sin modelos 3D externos), con geografía real de OpenStreetMap, 32 fichas patrimoniales, simulación de tráfico, peatones, reloj solar y clima dinámico.',
      en: 'Live 3D scene of Cuenca’s historic center generated purely in code (zero external 3D assets), driven by OpenStreetMap geography, 32 heritage landmarks, traffic and pedestrian simulation, solar clock, and dynamic weather.',
    },
    demoUrl: 'https://dioramacue.fepdev.app',
    repoUrl: 'https://github.com/FepDev25/parque-calderon',
    evidenceBadges: [
      {
        es: '🏛️ 100% Procedural (0 modelos 3D)',
        en: '🏛️ 100% Procedural (0 3D models)',
      },
      {
        es: '🧪 67 Tests Node + Playwright E2E',
        en: '🧪 67 Node Tests + Playwright E2E',
      },
      {
        es: '⚡ 32 Landmarks + Tráfico y Clima',
        en: '⚡ 32 Landmarks + Traffic & Weather',
      },
    ],
    highlights: [
      {
        es: 'Geometría y texturas procedurales en Three.js sobre 221 trazados reales de OpenStreetMap reproyectados a metros: Catedral Nueva, San Luis, Palacio Municipal y más.',
        en: 'Procedural geometry and textures in Three.js over 221 OpenStreetMap ways reprojected to meters: New Cathedral, San Luis Seminary, Municipal Palace, and surroundings.',
      },
      {
        es: 'Simulación a paso fijo (1/24 s) con grafo peatonal, semáforos coordinados, demanda vehicular ajustable, cierre reversible de calles y reloj continuo 00:00–23:59.',
        en: 'Fixed-timestep simulation (1/24 s) with pedestrian graph, coordinated traffic lights, adjustable vehicle demand, reversible street closures, and continuous 24h solar/night cycle.',
      },
      {
        es: 'UI nativa accesible (teclado, reduced-motion, móvil táctil) integrada también dentro de la landing pública de Pa’ Donde.',
        en: 'Accessible native UI (keyboard navigation, reduced-motion, mobile touch) also embedded inside Pa’ Donde’s public landing.',
      },
    ],
    stack: [
      'Three.js 0.180',
      'Vite 6',
      'JavaScript ES',
      'OpenStreetMap (221 ways)',
      'WebGL Procedural',
      'Playwright',
    ],
    screenshots: [
      {
        id: 'diorama-1',
        urlBar: 'dioramacue.fepdev.app',
        imageSrc: '/projects/cuenca-diorama/slide-1.jpg',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 1 / 3 • VISTA GENERAL PARQUE CALDERÓN',
          en: 'SCREENSHOT 1 / 3 • PARQUE CALDERÓN OVERVIEW',
        },
        title: {
          es: 'Centro Histórico de Cuenca Generado 100% por Código',
          en: 'Cuenca Historic Center Generated 100% in Code',
        },
        description: {
          es: 'Catedral Nueva, parque central, calles de adoquín y entorno patrimonial orbitables en el navegador.',
          en: 'New Cathedral, central park, cobblestone streets, and heritage blocks explorable directly in the browser.',
        },
        kpis: [
          { label: { es: 'Geometría', en: 'Geometry' }, value: '100% Procedural' },
          { label: { es: 'Patrimonio', en: 'Heritage' }, value: '32 Landmarks' },
          { label: { es: 'Datos OSM', en: 'OSM Data' }, value: '221 Ways' },
        ],
      },
      {
        id: 'diorama-2',
        urlBar: 'dioramacue.fepdev.app/?hora=21:00',
        imageSrc: '/projects/cuenca-diorama/slide-2.jpg',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 2 / 3 • ILUMINACIÓN NOCTURNA (21:00)',
          en: 'SCREENSHOT 2 / 3 • NIGHT LIGHTING (21:00)',
        },
        title: {
          es: 'Reloj Simulado, Faroles, Fachadas y Clima Dinámico',
          en: 'Simulated Clock, Street Lamps, Facades & Dynamic Weather',
        },
        description: {
          es: 'Interpolación continua de sol, luz nocturna, ventanas encendidas y tres estados de cielo (despejado, nublado y lluvia).',
          en: 'Continuous sun and night-light interpolation, lit windows, and three sky modes (clear, overcast, and rain).',
        },
        kpis: [
          { label: { es: 'Simulación', en: 'Simulation' }, value: 'Fixed 1/24 s Step' },
          { label: { es: 'Clima', en: 'Weather' }, value: 'Clear / Cloud / Rain' },
          { label: { es: 'Pruebas', en: 'Tests' }, value: '67 Node + E2E' },
        ],
      },
      {
        id: 'diorama-3',
        urlBar: 'dioramacue.fepdev.app/#movilidad',
        imageSrc: '/projects/cuenca-diorama/slide-3.jpg',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 3 / 3 • PANEL DE MOVILIDAD EN VIVO',
          en: 'SCREENSHOT 3 / 3 • LIVE MOBILITY PANEL',
        },
        title: {
          es: 'Simulación de Tráfico, Aforo Real y Cierre Reversible',
          en: 'Traffic Simulation, Live Counts & Reversible Street Closure',
        },
        description: {
          es: 'Control de demanda vehicular, seguimiento de rutas en minimapa y cierre reversible en tiempo real de Benigno Malo.',
          en: 'Vehicle demand controls, minimap tracking, and real-time reversible closure of Benigno Malo street.',
        },
        kpis: [
          { label: { es: 'Rendimiento', en: 'Performance' }, value: 'Instancing + Cache' },
          { label: { es: 'Bundle', en: 'Bundle' }, value: '301 kB gzip' },
          { label: { es: 'Demo', en: 'Live' }, value: 'dioramacue.fepdev.app' },
        ],
      },
    ],
    architecture: {
      diagramTitle: {
        es: 'Pipeline Procedural WebGL & Simulación Urbana (0 modelos 3D externos)',
        en: 'Procedural WebGL Pipeline & Urban Simulation (0 external 3D assets)',
      },
      mermaid: {
        es: `flowchart LR
    OSM["OpenStreetMap<br/>221 ways reales"] --> Geo["Proyección Métrica<br/>Semillas + 32 Landmarks"]
    Geo --> Arch["Generadores Procedurales<br/>Cúpulas, Arcos y Texturas"]
    Geo --> Sim["Simulación 1/24 s<br/>Peatones, Tráfico y Clima"]
    Arch --> WebGL["Three.js 0.180<br/>Instancing + Caché"]
    Sim --> WebGL
    WebGL <--> UI["UI Nativa Accesible<br/>Teclado, Táctil y Minimapa"]`,
        en: `flowchart LR
    OSM["OpenStreetMap<br/>221 real ways"] --> Geo["Metric Projection<br/>Seeds + 32 Landmarks"]
    Geo --> Arch["Procedural Generators<br/>Domes, Arches & Textures"]
    Geo --> Sim["1/24 s Simulation<br/>Pedestrians, Traffic & Weather"]
    Arch --> WebGL["Three.js 0.180<br/>Instancing + Cache"]
    Sim --> WebGL
    WebGL <--> UI["Accessible Native UI<br/>Keyboard, Touch & Minimap"]`,
      },
    },
  },
  {
    id: 'ritmuvia',
    slug: 'ritmuvia',
    statusType: 'live',
    statusLabel: {
      es: '● EN PRODUCCIÓN',
      en: '● IN PRODUCTION',
    },
    domainLabel: {
      es: 'MULTI-TENANT SAAS • POSTGRESQL RLS + FASTAPI + CLOUD RUN',
      en: 'MULTI-TENANT SAAS • POSTGRESQL RLS + FASTAPI + CLOUD RUN',
    },
    title: {
      es: 'Ritmuvia — SaaS Multi-Tenant para Gimnasios',
      en: 'Ritmuvia — Multi-Tenant Gym SaaS Platform',
    },
    subtitle: {
      es: 'Aislamiento real con PostgreSQL RLS, 3 portales PWA, mini-página /c/:slug y 883 pruebas',
      en: 'Database-level PostgreSQL RLS isolation, 3 PWA portals, public /c/:slug page, and 883 tests',
    },
    summary: {
      es: 'Plataforma SaaS multi-tenant en producción para gimnasios y cadenas con múltiples sedes: recepción, membresías, cobros, clases, equipamiento, reportes, 3 portales PWA y mini-página pública /c/:slug, aislada con PostgreSQL RLS.',
      en: 'Production multi-tenant SaaS for single and multi-branch gyms: reception, memberships, payments, classes, equipment, reports, 3 PWA portals, and public /c/:slug pages isolated via PostgreSQL RLS.',
    },
    demoUrl: 'https://ritmuvia.fepdev.app',
    repoPrivate: true,
    evidenceBadges: [
      {
        es: '🛡️ Aislamiento PostgreSQL RLS',
        en: '🛡️ PostgreSQL RLS Isolation',
      },
      {
        es: '✓ 883 Tests (BE + FE + E2E)',
        en: '✓ 883 Tests (BE + FE + E2E)',
      },
      {
        es: '🔒 Auditorías SEC-001 & QUA-001',
        en: '🔒 SEC-001 & QUA-001 Audited',
      },
    ],
    highlights: [
      {
        es: 'Dos identidades SQL (gym_user migraciones / gym_app runtime sin privilegios bajo RLS), rotación de refresh tokens en cookies httpOnly y permisos por petición.',
        en: 'Dual SQL roles (gym_user migrations / unprivileged gym_app runtime under RLS), rotating httpOnly refresh tokens, and per-request permission resolution.',
      },
      {
        es: 'Operación completa con QR rotativo y fijo imprimible por sede, Outbox idempotente, bloque «Por cobrar hoy», recordatorios wa.me y derechos LOPDP integrados.',
        en: 'Complete operations with rotating and printable fixed QR per branch, idempotent Outbox, «Due Today» view, wa.me reminders, and built-in LOPDP privacy rights.',
      },
      {
        es: 'Desplegada en Google Cloud Run (São Paulo), Neon y Firebase Hosting con $0 de infraestructura, 883 tests (635 BE / 210 FE / 38 E2E) y presupuesto de bundle validado.',
        en: 'Deployed on Google Cloud Run (São Paulo), Neon, and Firebase Hosting at $0 infra cost, backed by 883 tests (635 BE / 210 FE / 38 E2E) and CI bundle budgets.',
      },
    ],
    stack: [
      'Python 3.12',
      'FastAPI',
      'PostgreSQL 16 (RLS)',
      'React 19 + PWA',
      'Cloud Run + Neon',
      'Playwright & pytest',
    ],
    screenshots: [
      {
        id: 'rit-1',
        urlBar: 'ritmuvia.fepdev.app/resumen',
        imageSrc: '/projects/ritmuvia/slide-1.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 1 / 3 • RESUMEN OPERATIVO & COBRANZA',
          en: 'SCREENSHOT 1 / 3 • OPERATIONS & BILLING OVERVIEW',
        },
        title: {
          es: 'Panel Multi-Sede, Aforo en Vivo y «Por Cobrar Hoy»',
          en: 'Multi-Branch Dashboard, Live Capacity & «Due Today»',
        },
        description: {
          es: 'Lectura real de ingresos, aforo y membresías por sede calculada desde PostgreSQL bajo aislamiento RLS.',
          en: 'Real-time revenue, facility capacity, and membership health per branch queried under PostgreSQL RLS.',
        },
        kpis: [
          { label: { es: 'Seguridad DB', en: 'DB Security' }, value: 'PostgreSQL RLS' },
          { label: { es: 'Suite QA', en: 'QA Suite' }, value: '883 Tests Passing' },
          { label: { es: 'Despliegue', en: 'Deploy' }, value: 'Cloud Run + Neon' },
        ],
      },
      {
        id: 'rit-2',
        urlBar: 'ritmuvia.fepdev.app/recepcion',
        imageSrc: '/projects/ritmuvia/slide-2.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 2 / 3 • RECEPCIÓN & ACCESO QR',
          en: 'SCREENSHOT 2 / 3 • RECEPTION & QR CHECK-IN',
        },
        title: {
          es: 'Control de Entrada QR, Aforo y Ficha Rápida en Recepción',
          en: 'QR Check-In Validation, Capacity & Quick Desk Lookup',
        },
        description: {
          es: 'Validación instantánea con reglas SQL de membresía vigente, un acceso abierto por persona y recordatorios wa.me.',
          en: 'Instant validation backed by SQL constraints for active memberships, single open entry, and wa.me reminders.',
        },
        kpis: [
          { label: { es: 'Portales', en: 'Portals' }, value: 'Staff / Member / Ops' },
          { label: { es: 'Auth', en: 'Auth' }, value: 'JWT + httpOnly Cookie' },
          { label: { es: 'Privacidad', en: 'Privacy' }, value: 'LOPDP Ready' },
        ],
      },
      {
        id: 'rit-3',
        urlBar: 'ritmuvia.fepdev.app/agenda',
        imageSrc: '/projects/ritmuvia/slide-3.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 3 / 3 • AGENDA DE CLASES & PORTAL MIEMBRO',
          en: 'SCREENSHOT 3 / 3 • CLASS SCHEDULE & MEMBER PORTAL',
        },
        title: {
          es: 'Sesiones por Sede, Lista de Espera y Reserva QR',
          en: 'Branch Sessions, Waitlist & QR Attendance',
        },
        description: {
          es: 'Agenda semanal/diaria con aforo por sesión, asistencia por QR y mini-página pública opt-in en /c/:slug.',
          en: 'Weekly/daily schedule with per-session capacity, QR attendance, and opt-in public page at /c/:slug.',
        },
        kpis: [
          { label: { es: 'Frontend', en: 'Frontend' }, value: 'React 19 PWA' },
          { label: { es: 'Bundle', en: 'Bundle' }, value: '75 kB Entry Budget' },
          { label: { es: 'Auditoría', en: 'Audit' }, value: 'SEC-001 & QUA-001' },
        ],
      },
    ],
    architecture: {
      diagramTitle: {
        es: 'Arquitectura Multi-Tenant con RLS en PostgreSQL y Outbox Idempotente',
        en: 'Multi-Tenant Architecture with PostgreSQL RLS & Idempotent Outbox',
      },
      mermaid: {
        es: `flowchart LR
    Portales["Personal · Miembro · Ops<br/>React 19 + PWA + /c/:slug"] -->|"HTTPS / JWT + httpOnly"| API["API FastAPI<br/>Cloud Run (São Paulo)"]
    API -->|"tenant_session<br/>Rol gym_app bajo RLS"| DB[("PostgreSQL 16 (Neon)<br/>RLS + Triggers")]
    API -->|"Encola"| Outbox[("Outbox Transaccional")]
    Jobs["Jobs Idempotentes"] --> Outbox
    Jobs --> Email["Resend / Alertas"]
    API --> Media[("Media / QR")]`,
        en: `flowchart LR
    Portals["Staff · Member · Ops<br/>React 19 + PWA + /c/:slug"] -->|"HTTPS / JWT + httpOnly"| API["FastAPI API<br/>Cloud Run (São Paulo)"]
    API -->|"tenant_session<br/>gym_app RLS role"| DB[("PostgreSQL 16 (Neon)<br/>RLS + Triggers")]
    API -->|"Enqueue"| Outbox[("Transactional Outbox")]
    Jobs["Idempotent Jobs"] --> Outbox
    Jobs --> Email["Resend / Alerts"]
    API --> Media[("Media / QR")]`,
      },
    },
  },
  {
    id: 'sfm',
    slug: 'facturacion-medica',
    statusType: 'live',
    statusLabel: {
      es: '● EN PRODUCCIÓN',
      en: '● IN PRODUCTION',
    },
    domainLabel: {
      es: 'CLINICAL SAAS & IA • JAVA 21 + SPRING BOOT 4 + SPRING AI',
      en: 'CLINICAL SAAS & AI • JAVA 21 + SPRING BOOT 4 + SPRING AI',
    },
    title: {
      es: 'Sistema de Facturación Médica (SFM)',
      en: 'Medical Billing System (SFM)',
    },
    subtitle: {
      es: 'Backoffice clínico en producción con 4 asistentes IA (RAG + Dual Retrieval), Spring AI y 1,393 tests',
      en: 'Production clinical backoffice with 4 AI assistants (RAG + Dual Retrieval), Spring AI, and 1,393 tests',
    },
    summary: {
      es: 'Sistema clínico full-stack en producción para pacientes, citas, historia médica, seguros y facturación. Integra 4 asistentes IA con Spring AI (Claude + Gemini Embeddings sobre 14,208 códigos CIE-10 en pgvector), panel operativo /ai-lab y 1,393 tests.',
      en: 'Production clinical backoffice managing patients, appointments, medical records, insurance, and billing. Features 4 Spring AI assistants (Claude + Gemini Embeddings across 14,208 ICD-10 codes in pgvector), /ai-lab telemetry, and 1,393 tests.',
    },
    demoUrl: 'https://sistema-facturacion-medica-springbo.vercel.app',
    repoUrl: 'https://github.com/FepDev25/sistema-facturacion-medica-springboot-react-postgresql',
    evidenceBadges: [
      {
        es: '✓ 1,393 Tests (90.6% cob. Backend)',
        en: '✓ 1,393 Tests (90.6% BE coverage)',
      },
      {
        es: '🧠 4 Asistentes IA + /ai-lab',
        en: '🧠 4 AI Assistants + /ai-lab',
      },
      {
        es: '🔒 State Machines + Auditoría AOP',
        en: '🔒 State Machines + AOP Audit',
      },
    ],
    highlights: [
      {
        es: '4 flujos IA: RAG + Reranking sobre 14,208 códigos CIE-10, Tool Calling para notas clínicas e ítems, y Dual Retrieval en chat SSE con memoria en Redis.',
        en: '4 AI workflows: RAG + Reranking over 14,208 ICD-10 codes, Tool Calling for clinical notes and invoice items, and Dual Retrieval SSE chat with Redis memory.',
      },
      {
        es: 'Reglas de dominio estrictas: bloqueo de solapamiento de citas, recetas requeridas (422), cálculo de pólizas, numeración SELECT FOR UPDATE y auditoría AOP JSONB.',
        en: 'Strict domain rules: appointment conflict checks, required-prescription enforcement (422), insurance calculation, SELECT FOR UPDATE numbering, and AOP JSONB audit.',
      },
      {
        es: '572 tests Java (90.6% líneas JaCoCo + Testcontainers), 692 Vitest + 129 E2E Playwright, cookies httpOnly rotativas y panel /ai-lab de tokens, latencia y costo.',
        en: '572 Java tests (90.6% JaCoCo lines + Testcontainers), 692 Vitest + 129 Playwright E2E, rotating httpOnly JWTs, and /ai-lab token/cost telemetry.',
      },
    ],
    stack: [
      'Java 21',
      'Spring Boot 4',
      'Spring AI 2.1 (Claude)',
      'PostgreSQL 16 + pgvector',
      'Redis 7',
      'React 19 + TanStack',
    ],
    screenshots: [
      {
        id: 'sfm-1',
        urlBar: 'sistema-facturacion-medica-springbo.vercel.app/records/icd10-rag',
        imageSrc: '/projects/sfm/slide-1.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 1 / 3 • RAG + RERANKING CIE-10 (14,208 CÓDIGOS)',
          en: 'SCREENSHOT 1 / 3 • ICD-10 RAG + RERANKING (14,208 CODES)',
        },
        title: {
          es: 'Sugerencia de Códigos ICD-10 con Query Expansion y pgvector',
          en: 'ICD-10 Code Suggestion via Query Expansion & pgvector',
        },
        description: {
          es: 'Normalización clínica, búsqueda vectorial HNSW de 20 candidatos en pgvector y reranking estructurado con Claude.',
          en: 'Clinical query normalization, HNSW vector search across 20 candidates in pgvector, and structured Claude reranking.',
        },
        kpis: [
          { label: { es: 'Índice HNSW', en: 'HNSW Index' }, value: '14,208 CIE-10' },
          { label: { es: 'Embeddings', en: 'Embeddings' }, value: 'Gemini 768d' },
          { label: { es: 'LLM', en: 'LLM' }, value: 'Spring AI + Claude' },
        ],
      },
      {
        id: 'sfm-2',
        urlBar: 'sistema-facturacion-medica-springbo.vercel.app/patients/ai-chat',
        imageSrc: '/projects/sfm/slide-2.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 2 / 3 • DUAL RETRIEVAL + STREAMING SSE',
          en: 'SCREENSHOT 2 / 3 • DUAL RETRIEVAL + SSE STREAMING',
        },
        title: {
          es: 'Consulta de Historial Clínico en Lenguaje Natural',
          en: 'Natural-Language Medical History Querying',
        },
        description: {
          es: 'Clasificación de intención entre búsqueda vectorial y contexto SQL estructurado, con chips de cita directa y memoria Redis.',
          en: 'Intent routing between vector search and structured SQL context, with source-record chips and Redis chat memory.',
        },
        kpis: [
          { label: { es: 'Memoria', en: 'Memory' }, value: 'Redis TTL 30m' },
          { label: { es: 'Streaming', en: 'Streaming' }, value: 'SSE token → done' },
          { label: { es: 'Cobertura BE', en: 'BE Coverage' }, value: '90.62% JaCoCo' },
        ],
      },
      {
        id: 'sfm-3',
        urlBar: 'sistema-facturacion-medica-springbo.vercel.app/invoices/coverage',
        imageSrc: '/projects/sfm/slide-3.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 3 / 3 • FACTURACIÓN & COBERTURA DE SEGURO',
          en: 'SCREENSHOT 3 / 3 • BILLING & INSURANCE COVERAGE',
        },
        title: {
          es: 'Cálculo de Póliza, Prescripciones y Auditoría Dual',
          en: 'Insurance Coverage, Prescriptions & Dual Auditing',
        },
        description: {
          es: 'Recálculo en tiempo real de deducible/cobertura, validación de recetas requeridas y trazabilidad JSONB post-commit.',
          en: 'Real-time deductible and coverage recalculation, prescription enforcement, and post-commit JSONB audit logs.',
        },
        kpis: [
          { label: { es: 'Tests Totales', en: 'Total Tests' }, value: '1,393 Passing' },
          { label: { es: 'Seguridad', en: 'Security' }, value: 'httpOnly JWT + RBAC' },
          { label: { es: 'Demo', en: 'Demo' }, value: 'Vercel + Heroku' },
        ],
      },
    ],
    architecture: {
      diagramTitle: {
        es: 'Arquitectura Clínica Spring Boot 4 + Spring AI 2.1 + pgvector HNSW',
        en: 'Clinical Architecture: Spring Boot 4 + Spring AI 2.1 + pgvector HNSW',
      },
      mermaid: {
        es: `flowchart LR
    UI["Backoffice React 19<br/>TanStack Router + Query"] -->|"JWT httpOnly + Refresh"| SEC["Spring Security<br/>REST /api/v1"]
    SEC --> SVC["Dominio Java 21<br/>State Machines + AOP Audit"]
    SEC --> AI["Spring AI 2.1<br/>RAG + Tool Calling + /ai-lab"]
    SVC --> PG[("PostgreSQL 16<br/>pgvector HNSW + audit_log")]
    SEC <-->|"Blacklist + Caché"| RD[("Redis 7<br/>Catálogo + Memoria Chat")]
    AI -->|"Embeddings 768d"| GG["Google Gemini Embeddings"]
    AI -->|"Vector Search"| PG
    AI <-->|"Structured Output"| CL["Claude Haiku 4.5"]`,
        en: `flowchart LR
    UI["React 19 Backoffice<br/>TanStack Router + Query"] -->|"httpOnly JWT + Refresh"| SEC["Spring Security<br/>REST /api/v1"]
    SEC --> SVC["Java 21 Domain<br/>State Machines + AOP Audit"]
    SEC --> AI["Spring AI 2.1<br/>RAG + Tool Calling + /ai-lab"]
    SVC --> PG[("PostgreSQL 16<br/>pgvector HNSW + audit_log")]
    SEC <-->|"Blacklist + Cache"| RD[("Redis 7<br/>Catalog + Chat Memory")]
    AI -->|"768d Embeddings"| GG["Google Gemini Embeddings"]
    AI -->|"Vector Search"| PG
    AI <-->|"Structured Output"| CL["Claude Haiku 4.5"]`,
      },
    },
  },
  {
    id: 'omnichannel-crm',
    slug: 'omnichannel-crm',
    statusType: 'live',
    statusLabel: {
      es: '● EN PRODUCCIÓN',
      en: '● IN PRODUCTION',
    },
    domainLabel: {
      es: 'CONTACT CENTER & CRM • FASTAPI + REDIS STREAMS + NEXT.JS 14',
      en: 'CONTACT CENTER & CRM • FASTAPI + REDIS STREAMS + NEXT.JS 14',
    },
    title: {
      es: 'Omnichannel CRM — Contact Center & Automatización IA',
      en: 'Omnichannel CRM — Contact Center & AI Automation',
    },
    subtitle: {
      es: 'Atención multicanal en producción (WhatsApp, Correo, WooCommerce), ACD, editor ICR, PWA y Web Push',
      en: 'Production multichannel care (WhatsApp, Email, WooCommerce), ACD routing, visual ICR, PWA, and Web Push',
    },
    summary: {
      es: 'Plataforma multitenant de contact center, CRM y postventa en producción (simpleit.ec / cx.simpleit.ec): centraliza WhatsApp Meta, correo IMAP/SMTP y pedidos WooCommerce con enrutamiento ACD, editor ICR, RAG en pgvector y PWA móvil con Web Push VAPID.',
      en: 'Production multi-tenant contact center, CRM, and post-sales platform (simpleit.ec / cx.simpleit.ec): unifies Meta WhatsApp, IMAP/SMTP email, and WooCommerce orders with ACD routing, visual ICR flows, pgvector RAG, and mobile PWA with Web Push VAPID.',
    },
    demoUrl: 'https://www.simpleit.ec/',
    repoPrivate: true,
    evidenceBadges: [
      {
        es: '✓ 604 BE + 267 E2E Tests',
        en: '✓ 604 BE + 267 E2E Tests',
      },
      {
        es: '🔄 Redis Streams + Worker IA',
        en: '🔄 Redis Streams + AI Worker',
      },
      {
        es: '📲 PWA + Web Push VAPID en Prod',
        en: '📲 PWA + Web Push VAPID Live',
      },
    ],
    highlights: [
      {
        es: 'Worker de IA desacoplado con Redis Streams + Pub/Sub (SentenceTransformers + pgvector + OpenRouter) y WebSockets filtrados por tenant en Nginx + TLS.',
        en: 'Decoupled AI Worker over Redis Streams + Pub/Sub (SentenceTransformers + pgvector + OpenRouter) and tenant-scoped WebSockets behind Nginx TLS.',
      },
      {
        es: 'Operación completa en AWS: canal WhatsApp real activo, consola móvil master-detail instalable (PWA + VAPID), cotizaciones PDF, inventario, campañas y postventa.',
        en: 'Live AWS production stack: active Meta WhatsApp channel, installable mobile master-detail PWA with VAPID push, PDF quotes, inventory, campaigns, and post-sales.',
      },
      {
        es: 'Evolución modular controlada con doble entrada ASGI (main:app y app.asgi:app) verificada por equivalencia OpenAPI, 604 tests pytest y 267 E2E en ambas entradas.',
        en: 'Controlled modular architecture with dual ASGI entrypoints (main:app & app.asgi:app) verified by OpenAPI contract tests, 604 pytest specs, and 267 E2E tests on both.',
      },
    ],
    stack: [
      'Python 3.11',
      'FastAPI (Dual ASGI)',
      'PostgreSQL 16 + pgvector',
      'Redis Streams & Pub/Sub',
      'Next.js 14 + PWA',
      'Docker Compose',
    ],
    screenshots: [
      {
        id: 'omni-1',
        urlBar: 'www.simpleit.ec',
        imageSrc: '/projects/omnichannel-crm/slide-1.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 1 / 3 • LANDING PÚBLICA EN PRODUCCIÓN',
          en: 'SCREENSHOT 1 / 3 • PRODUCTION PUBLIC LANDING',
        },
        title: {
          es: 'SimpleIT Contact Center — Propuesta Omnicanal & Demo',
          en: 'SimpleIT Contact Center — Omnichannel Product & Demo',
        },
        description: {
          es: 'Landing pública en simpleit.ec presentando atención multicanal, enrutamiento ACD y automatización comercial.',
          en: 'Public landing at simpleit.ec showcasing multichannel care, ACD routing, and commercial automation.',
        },
        kpis: [
          { label: { es: 'Tiempo Real', en: 'Real-Time' }, value: 'WebSockets + VAPID' },
          { label: { es: 'Canales', en: 'Channels' }, value: 'WhatsApp / IMAP / WC' },
          { label: { es: 'Producción', en: 'Production' }, value: 'www.simpleit.ec' },
        ],
      },
      {
        id: 'omni-2',
        urlBar: 'www.simpleit.ec/#canales',
        imageSrc: '/projects/omnichannel-crm/slide-2.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 2 / 3 • CANALES, ACD & AUTOMATIZACIÓN IA',
          en: 'SCREENSHOT 2 / 3 • CHANNELS, ACD & AI AUTOMATION',
        },
        title: {
          es: 'Flujos ICR, RAG en pgvector y Consola Unificada',
          en: 'ICR Flows, pgvector RAG & Unified Agent Console',
        },
        description: {
          es: 'Integración de WhatsApp, correo y WooCommerce respaldada por Worker IA desacoplado en Redis Streams.',
          en: 'WhatsApp, email, and WooCommerce integration backed by a decoupled Redis Streams AI Worker.',
        },
        kpis: [
          { label: { es: 'Colas IA', en: 'AI Queues' }, value: 'Redis Streams' },
          { label: { es: 'Embeddings', en: 'Embeddings' }, value: 'SentenceTransformers' },
          { label: { es: 'Persistencia', en: 'Persistence' }, value: 'pgvector + btree_gist' },
        ],
      },
      {
        id: 'omni-3',
        urlBar: 'www.simpleit.ec/#automatizacion',
        imageSrc: '/projects/omnichannel-crm/slide-3.png',
        imageFit: 'cover',
        tag: {
          es: 'CAPTURA 3 / 3 • CRM, COTIZACIONES PDF & POSTVENTA',
          en: 'SCREENSHOT 3 / 3 • CRM, PDF QUOTES & POST-SALES',
        },
        title: {
          es: 'Oportunidades, Inventario por Bodega y Postventa',
          en: 'Opportunities, Warehouse Inventory & Post-Sales',
        },
        description: {
          es: 'Ciclo comercial completo desde el lead entrante hasta cotización PDF, venta y agenda de postventa.',
          en: 'End-to-end commercial pipeline from incoming lead to PDF quote, sale conversion, and post-sales agenda.',
        },
        kpis: [
          { label: { es: 'Suite QA', en: 'QA Suite' }, value: '604 BE + 267 E2E' },
          { label: { es: 'Contrato', en: 'Contract' }, value: 'Dual ASGI OpenAPI' },
          { label: { es: 'Deploy', en: 'Deploy' }, value: 'AWS + Nginx TLS' },
        ],
      },
    ],
    architecture: {
      diagramTitle: {
        es: 'Arquitectura Multicanal FastAPI (Dual ASGI) + Redis Streams & AI Worker',
        en: 'Multichannel Architecture: FastAPI (Dual ASGI) + Redis Streams & AI Worker',
      },
      mermaid: {
        es: `flowchart LR
    Browser["Consola Next.js 14 + PWA<br/>WebSockets + Web Push VAPID"] -->|"HTTPS / WSS (Nginx TLS)"| API["API FastAPI<br/>main:app / app.asgi:app"]
    WA["WhatsApp / WooCommerce<br/>Webhooks Firmados + IMAP"] --> API
    API --> DB[("PostgreSQL 16<br/>pgvector + btree_gist")]
    API -->|"Trabajos IA"| Redis["Redis 7<br/>Streams & Pub/Sub"]
    Redis -->|"Consumo"| Worker["AI Worker<br/>SentenceTransformers"]
    Worker --> DB
    Worker --> LLM["OpenRouter LLM"]
    Worker -->|"Eventos IA"| Redis
    Redis -->|"Push Tiempo Real"| API`,
        en: `flowchart LR
    Browser["Next.js 14 + PWA Console<br/>WebSockets + VAPID Push"] -->|"HTTPS / WSS (Nginx TLS)"| API["FastAPI Core<br/>main:app / app.asgi:app"]
    WA["WhatsApp / WooCommerce<br/>Signed Webhooks + IMAP"] --> API
    API --> DB[("PostgreSQL 16<br/>pgvector + btree_gist")]
    API -->|"AI Jobs"| Redis["Redis 7<br/>Streams & Pub/Sub"]
    Redis -->|"Consume"| Worker["AI Worker<br/>SentenceTransformers"]
    Worker --> DB
    Worker --> LLM["OpenRouter LLM"]
    Worker -->|"AI Events"| Redis
    Redis -->|"Live Push"| API`,
      },
    },
  },
];

export const EXPLORER_PROJECTS: ExplorerProject[] = [
  {
    id: 'classroomiq',
    categoryLabel: { es: 'EdTech & RAG', en: 'EdTech & RAG' },
    statusBadge: { es: 'Full Stack • SSE', en: 'Full Stack • SSE' },
    title: 'ClassroomIQ — Evaluación Docente Asistida por RAG',
    description: {
      es: 'Plataforma multi-tenant que genera borradores de evaluación por rúbrica con citas textuales, similitud semántica en pgvector y progreso en vivo vía WebFlux SSE.',
      en: 'Multi-tenant platform generating rubric-based evaluation drafts with cited student passages, pgvector semantic similarity, and live WebFlux SSE streaming.',
    },
    stack: ['Java 21', 'Spring Boot 3.5', 'WebFlux SSE', 'PostgreSQL + pgvector', 'React 19 + TS'],
    repoUrl: 'https://github.com/FepDev25/classroomiq',
    screenshots: [
      {
        src: '/projects/classroomiq/slide-1.png',
        caption: {
          es: 'Revisión lado a lado: evidencia citada en la entrega y borrador editable por criterio',
          en: 'Side-by-side review: highlighted submission evidence and editable rubric draft',
        },
        fit: 'cover',
      },
      {
        src: '/projects/classroomiq/slide-2.png',
        caption: {
          es: 'Reporte de similitud semántica con mapa de calor y pares ordenados',
          en: 'Semantic similarity report with cohort heatmap and ranked pairs',
        },
        fit: 'cover',
      },
    ],
  },
  {
    id: 'panaderia-saas',
    categoryLabel: { es: 'ERP & IA Analítica', en: 'ERP & AI Analytics' },
    statusBadge: { es: 'Demo en Producción', en: 'Live Demo' },
    title: 'Panadería SaaS — Producción, POS & Asistente IA',
    description: {
      es: 'Sistema integral de ventas POS, lotes de producción, inventario de insumos y asistente analítico con Claude (8 tools SQL en tiempo real sobre PostgreSQL).',
      en: 'End-to-end bakery management uniting counter POS, production batches, ingredient inventory, and a Claude AI analytics assistant (8 real-time SQL tools).',
    },
    stack: ['FastAPI Async', 'PostgreSQL 16', 'Claude Tool Use', 'React 19 + TS', 'TanStack Query'],
    repoUrl: 'https://github.com/FepDev25/bakery-full-stack',
    demoUrl: 'https://bakery-pink-delta.vercel.app',
    screenshots: [
      {
        src: '/projects/panaderia/slide-1.png',
        caption: {
          es: 'Asistente IA: consulta de cierre de mes con ventas, gastos y producción',
          en: 'AI Assistant: monthly closing query covering sales, expenses, and production',
        },
        fit: 'cover',
      },
      {
        src: '/projects/panaderia/slide-2.png',
        caption: {
          es: 'Consulta en lenguaje natural de top clientes y facturación real',
          en: 'Natural-language query of top customers and real revenue data',
        },
        fit: 'cover',
      },
    ],
  },
  {
    id: 'mi-noticiero',
    categoryLabel: { es: 'Desktop Nativo Linux', en: 'Native Linux Desktop' },
    statusBadge: { es: 'Go + GTK4 / SQLite', en: 'Go + GTK4 / SQLite' },
    title: 'Mi Noticiero — Lector de Noticias & Periódico Retro',
    description: {
      es: 'Aplicación de escritorio para Arch Linux/GNOME que agrega feeds RSS y portales en SQLite local, con edición imprimible de periódico retro sin conexión.',
      en: 'Desktop news aggregator for Arch Linux/GNOME storing feeds in local SQLite, featuring an offline retro newspaper edition mode.',
    },
    stack: ['Go', 'GTK4 / WebKitGTK (CGO)', 'SQLite', 'TypeScript', 'Linux GNOME'],
    repoUrl: 'https://github.com/FepDev25/noticiero',
    screenshots: [
      {
        src: '/projects/mi-noticiero/slide-1.png',
        caption: {
          es: 'Edición de periódico retro funcionando nativamente en GNOME',
          en: 'Retro newspaper edition running natively on GNOME',
        },
        fit: 'cover',
      },
    ],
  },
  {
    id: 'diez-orbitas',
    categoryLabel: { es: 'Game Dev & Pixel Art', en: 'Game Dev & Pixel Art' },
    statusBadge: { es: 'En Desarrollo • Godot 4', en: 'In Progress • Godot 4' },
    title: 'Diez Órbitas — Videojuego 2D Espacial en Godot 4',
    description: {
      es: 'Aventura lateral 2D sobre un cazarrecompensas interplanetario con máquinas de estados de combate, hub espacial y arte pixel art original.',
      en: '2D side-scrolling space bounty hunter adventure featuring combat state machines, a playable spacecraft hub, and original pixel art.',
    },
    stack: ['Godot 4', 'GDScript', '2D State Machines', 'Pixel Art'],
    repoUrl: 'https://github.com/FepDev25/diez-orbitas',
    screenshots: [
      {
        src: '/projects/diez-orbitas/slide-1.png',
        caption: {
          es: 'Escenario pixel art original — Costa de Héliade (Godot 4)',
          en: 'Original pixel art environment — Héliade Coast (Godot 4)',
        },
        fit: 'contain',
        pixelated: true,
      },
      {
        src: '/projects/diez-orbitas/slide-2.png',
        caption: {
          es: 'Escenario pixel art original — Distrito Dominio Áureo',
          en: 'Original pixel art environment — Golden Domain District',
        },
        fit: 'contain',
        pixelated: true,
      },
    ],
  },
];

/**
 * Sección escalable de Certificaciones y Formación Continua.
 * Felipe: Puedes agregar fácilmente nuevos certificados en este arreglo.
 */
export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'cert-ieee-author',
    provider: 'IEEE GPECOM 2026 — Naples, Italy',
    title: {
      es: 'Co-Autor Publicado: Conceptual Modeling and Methodology for a Wind Power Digital Twin',
      en: 'Published Co-Author: Conceptual Modeling and Methodology for a Wind Power Digital Twin',
    },
    focusAreas: ['Digital Twins', 'Wind Power PMSG', 'SCADA Telemetry', 'IEEE Xplore DOI'],
    status: { es: 'Publicado con DOI', en: 'Published with DOI' },
    credentialUrl: 'https://doi.org/10.1109/GPECOM70462.2026.11578476',
    credentialLabel: { es: 'DOI', en: 'DOI' },
    certificates: [
      {
        label: { es: 'Certificado IEEE', en: 'IEEE Certificate' },
        image: '/certificates/ieee-gpecom-2026-certificate.webp',
        caption: {
          es: 'Certificado oficial de participación — IEEE GPECOM 2026 (Nápoles, Italia)',
          en: 'Official Participant Certificate — IEEE GPECOM 2026 (Naples, Italy)',
        },
      },
    ],
    dateLabel: '2026',
  },
  {
    id: 'cert-penser-nomination',
    provider: 'PENSER — Bothell, WA, USA',
    title: {
      es: 'Nominación: Reconocimiento al Estudiante Latinoamericano Destacado 2026',
      en: 'Nomination: Outstanding Latin American Student Award 2026',
    },
    focusAreas: ['Excelencia Académica', 'Liderazgo en Ingeniería', 'Investigación Aplicada', 'LatAm 2026'],
    status: { es: 'Nominación Oficial', en: 'Official Nomination' },
    certificates: [
      {
        label: { es: 'Nominación PENSER', en: 'PENSER Nomination' },
        image: '/certificates/penser-2026-nomination.webp',
        caption: {
          es: 'Certificado oficial de nominación — PENSER (Bothell, Washington, EE. UU.)',
          en: 'Official Certificate of Nomination — PENSER (Bothell, Washington, USA)',
        },
      },
    ],
    dateLabel: '2026',
  },
  {
    id: 'cert-fem-ts-react',
    provider: 'Frontend Masters • 3 Learning Paths (+136h)',
    title: {
      es: 'Learning Paths: JavaScript (68h), TypeScript (27h) y React & Next.js (40h)',
      en: 'Learning Paths: JavaScript (68h), TypeScript (27h) & React / Next.js (40h)',
    },
    focusAreas: ['JavaScript (68h 44m)', 'React & Next.js (40h 7m)', 'TypeScript 5+ (27h 23m)', 'Enterprise UI & Testing'],
    status: { es: '3 Paths Completados', en: '3 Paths Completed' },
    certificates: [
      {
        label: { es: 'JavaScript (68h)', en: 'JavaScript (68h)' },
        image: '/certificates/fem-javascript-path.webp',
        caption: {
          es: 'Learning Path JavaScript (68h 44m, 8 cursos) — Frontend Masters, Jun 2026',
          en: 'JavaScript Learning Path (68h 44m, 8 courses) — Frontend Masters, Jun 2026',
        },
      },
      {
        label: { es: 'TypeScript (27h)', en: 'TypeScript (27h)' },
        image: '/certificates/fem-typescript-path.webp',
        caption: {
          es: 'Learning Path TypeScript (27h 23m, 5 cursos) — Frontend Masters, Jun 2026',
          en: 'TypeScript Learning Path (27h 23m, 5 courses) — Frontend Masters, Jun 2026',
        },
      },
      {
        label: { es: 'React & Next.js (40h)', en: 'React & Next.js (40h)' },
        image: '/certificates/fem-react-nextjs-path.webp',
        caption: {
          es: 'Learning Path React & Next.js (40h 7m, 7 cursos) — Frontend Masters, Jun 2026',
          en: 'React & Next.js Learning Path (40h 7m, 7 courses) — Frontend Masters, Jun 2026',
        },
      },
    ],
    dateLabel: 'Jun 2026',
  },
  {
    id: 'cert-udemy-spring-java',
    provider: 'Udemy • Andrés Guzmán',
    title: {
      es: 'Spring Boot & Spring Framework: de Cero a Experto',
      en: 'Spring Boot & Spring Framework: Zero to Expert',
    },
    focusAreas: ['Java', 'Spring Boot', 'Spring Security & JWT', 'JPA / Hibernate', 'REST APIs'],
    status: { es: 'Completado', en: 'Completed' },
    credentialUrl: 'https://www.udemy.com/certificate/UC-99fc72ec-4abc-40d4-b4d8-2d5733b029fe/',
    dateLabel: 'Jun 2025',
  },
  {
    id: 'cert-udemy-python-fastapi',
    provider: 'Udemy • Eric Roby & Chad Darby',
    title: {
      es: 'FastAPI — The Complete Course (Beginner + Advanced)',
      en: 'FastAPI — The Complete Course (Beginner + Advanced)',
    },
    focusAreas: ['FastAPI Async', 'SQLAlchemy', 'Pydantic', 'OAuth2 & JWT', 'Pytest'],
    status: { es: 'Completado', en: 'Completed' },
    credentialUrl: 'https://www.udemy.com/certificate/UC-544830ff-951a-449d-bea7-a317792a0efb/',
    dateLabel: 'Dic 2025',
  },
  {
    id: 'cert-udemy-python-ds-ml',
    provider: 'Udemy • Federico Garay',
    title: {
      es: 'Python para Data Science & Machine Learning',
      en: 'Python for Data Science & Machine Learning',
    },
    focusAreas: ['Python', 'pandas & NumPy', 'scikit-learn', 'Machine Learning', 'Análisis de Datos'],
    status: { es: 'Completado', en: 'Completed' },
    credentialUrl: 'https://www.udemy.com/certificate/UC-e4246371-b15c-45d9-9ecc-56b83d94c4d3/',
    dateLabel: 'May 2025',
  },
];
