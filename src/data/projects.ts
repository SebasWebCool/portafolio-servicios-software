export interface Project {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  shortDescription: string;
  shortDescriptionEn: string;
  image: string;
  technologies: string[];
  category: ('ecommerce' | 'webapp' | 'landing' | 'api' | 'automation')[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
  clientType: string;
  clientTypeEn: string;
  challenge: string;
  challengeEn: string;
  solution: string;
  solutionEn: string;
  results: string[];
  resultsEn: string[];
}

export const projects: Project[] = [
  {
    id: 'ecommerce-next-sanity',
    title: 'E-Commerce Next.js + Sanity',
    titleEn: 'E-Commerce Next.js + Sanity',
    description: 'Tienda online completa para retail con catálogo de 500+ productos, checkout con Stripe y MercadoPago, panel de administración headless con Sanity CMS, sincronización de inventario en tiempo real.',
    descriptionEn: 'Complete online store for retail with 500+ product catalog, checkout with Stripe and MercadoPago, headless admin panel with Sanity CMS, real-time inventory sync.',
    shortDescription: 'E-commerce full-stack con Sanity CMS y pasarelas múltiples',
    shortDescriptionEn: 'Full-stack e-commerce with Sanity CMS and multiple gateways',
    image: 'https://res.cloudinary.com/ddict5xw3/image/upload/v1680236193/e-comer_next_sanity_dpe17f.png',
    technologies: ['Next.js 14', 'TypeScript', 'Sanity CMS', 'Stripe', 'MercadoPago', 'Tailwind CSS', 'Zustand'],
    category: ['ecommerce'],
    liveUrl: 'https://ecomerce-next-sanity.vercel.app/',
    githubUrl: 'https://github.com/SebasWebCool/ecomerce-next-sanity',
    featured: true,
    year: 2024,
    clientType: 'Retail / Moda',
    clientTypeEn: 'Retail / Fashion',
    challenge: 'El cliente necesitaba migrar de WooCommerce a una solución headless moderna con mejor rendimiento, gestión de contenido flexible y múltiples pasarelas de pago para Latinoamérica.',
    challengeEn: 'The client needed to migrate from WooCommerce to a modern headless solution with better performance, flexible content management, and multiple payment gateways for Latin America.',
    solution: 'Desarrollé una tienda headless con Next.js 14 App Router y Sanity CMS para gestión de contenido visual. Implementé checkout unificado con Stripe (internacional) y MercadoPago (LatAm), sincronización de stock en tiempo real vía webhooks, y optimicé Core Web Vitals logrando 95+ en Lighthouse.',
    solutionEn: 'I built a headless store with Next.js 14 App Router and Sanity CMS for visual content management. Implemented unified checkout with Stripe (international) and MercadoPago (LatAm), real-time stock sync via webhooks, and optimized Core Web Vitals achieving 95+ on Lighthouse.',
    results: [
      '⚡ 95+ Lighthouse Performance score',
      '📈 40% aumento en conversión móvil',
      '🌐 Soporte multi-moneda y multi-idioma',
      '🔄 Sincronización inventario < 1s',
    ],
    resultsEn: [
      '⚡ 95+ Lighthouse Performance score',
      '📈 40% increase in mobile conversion',
      '🌐 Multi-currency and multi-language support',
      '🔄 Inventory sync < 1s',
    ],
  },
  {
    id: 'wobble-search',
    title: 'Wobble - Buscador Inteligente',
    titleEn: 'Wobble - Smart Search Engine',
    description: 'Motor de búsqueda full-text con autocompletado, filtros dinámicos y ranking por relevancia para catálogos grandes. Construido con Algolia/Meilisearch, React y Node.js. Integrable como widget en cualquier sitio.',
    descriptionEn: 'Full-text search engine with autocomplete, dynamic filters and relevance ranking for large catalogs. Built with Algolia/Meilisearch, React and Node.js. Embeddable as widget in any site.',
    shortDescription: 'Buscador inteligente tipo Algolia/Meilisearch embebible',
    shortDescriptionEn: 'Embeddable Algolia/Meilisearch-style smart search',
    image: 'https://res.cloudinary.com/ddict5xw3/image/upload/v1667972145/Portafolio%20Img/Wobble-search_xgkofm.png',
    technologies: ['React', 'TypeScript', 'Node.js', 'Meilisearch', 'Express', 'Tailwind CSS'],
    category: ['webapp'],
    liveUrl: 'https://sebascool-search.netlify.app/',
    githubUrl: 'https://github.com/SebasWebCool/google-search',
    featured: true,
    year: 2024,
    clientType: 'SaaS / B2B',
    clientTypeEn: 'SaaS / B2B',
    challenge: 'Los buscadores nativos de SQL son lentos y no ofrecen tolerancia a errores, sinónimos ni ranking semántico. El cliente necesitaba una experiencia de búsqueda "tipo Google" para su catálogo de 50k+ productos.',
    challengeEn: 'Native SQL search is slow and lacks typo tolerance, synonyms, or semantic ranking. The client needed a "Google-like" search experience for their 50k+ product catalog.',
    solution: 'Implementé Meilisearch como motor de búsqueda dedicado con índice en tiempo real. Creé un componente React reutilizable con autocompletado debounced, facetas dinámicas, highlight de resultados y analytics de búsquedas sin resultados. API Node.js para sincronización de datos.',
    solutionEn: 'I implemented Meilisearch as a dedicated search engine with real-time indexing. Created a reusable React component with debounced autocomplete, dynamic facets, result highlighting, and zero-results analytics. Node.js API for data synchronization.',
    results: [
      '🔍 Latencia de búsqueda < 50ms',
      '📊 60% reducción en búsquedas sin resultados',
      '🎯 Tolerancia a typos y sinónimos',
      '📦 Widget integrable en < 5 min',
    ],
    resultsEn: [
      '🔍 Search latency < 50ms',
      '📊 60% reduction in zero-result searches',
      '🎯 Typo tolerance and synonyms',
      '📦 Embeddable widget in < 5 min',
    ],
  },
  {
    id: 'crud-fullstack-users',
    title: 'CRUD Full Stack Users Management',
    titleEn: 'Full Stack Users Management CRUD',
    description: 'Sistema de gestión de usuarios con roles, permisos, auditoría y 2FA. Frontend React + React Query + Zod, Backend Node.js/Express + Prisma + PostgreSQL. Incluye tests E2E con Playwright.',
    descriptionEn: 'User management system with roles, permissions, audit logs and 2FA. Frontend React + React Query + Zod, Backend Node.js/Express + Prisma + PostgreSQL. Includes E2E tests with Playwright.',
    shortDescription: 'Gestión de usuarios completa con RBAC, auditoría y 2FA',
    shortDescriptionEn: 'Complete user management with RBAC, audit logs and 2FA',
    image: 'https://res.cloudinary.com/ddict5xw3/image/upload/v1664155148/Portafolio%20Img/Users_CRUD_bbwp1d.png',
    technologies: ['React', 'TypeScript', 'React Query', 'Zod', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Playwright', 'API'],
    category: ['webapp', 'api'],
    liveUrl: 'https://enchanting-gelato-c05688.netlify.app/',
    githubUrl: 'https://github.com/SebasWebCool/users-crud-api',
    featured: true,
    year: 2023,
    clientType: 'Startup FinTech',
    clientTypeEn: 'FinTech Startup',
    challenge: 'La startup necesitaba un sistema de administración de usuarios robusto, seguro y auditable para su plataforma financiera, cumpliendo estándares de seguridad bancaria.',
    challengeEn: 'The startup needed a robust, secure, and auditable user administration system for their financial platform, meeting banking security standards.',
    solution: 'Desarrollé una arquitectura modular con RBAC granular, logs de auditoría inmutables, autenticación de dos factores (TOTP), gestión de sesiones concurrentes, y validación estricta con Zod en ambos extremos. Tests E2E cubriendo flujos críticos.',
    solutionEn: 'I developed a modular architecture with granular RBAC, immutable audit logs, two-factor authentication (TOTP), concurrent session management, and strict Zod validation on both ends. E2E tests covering critical flows.',
    results: [
      '🔐 Cumplimiento SOC 2 Type II ready',
      '🛡️ 2FA TOTP + backup codes',
      '📋 Auditoría inmutable completa',
      '✅ 95% cobertura de tests E2E',
    ],
    resultsEn: [
      '🔐 SOC 2 Type II compliance ready',
      '🛡️ 2FA TOTP + backup codes',
      '📋 Complete immutable audit trail',
      '✅ 95% E2E test coverage',
    ],
  },
  {
    id: 'weather-search',
    title: 'Weather Search Dashboard',
    titleEn: 'Weather Search Dashboard',
    description: 'Dashboard meteorológico con búsqueda por ciudad, pronóstico 7 días, mapa interactivo y alertas. Consume APIs de OpenWeather y Mapbox. PWA con cache offline y notificaciones push.',
    descriptionEn: 'Weather dashboard with city search, 7-day forecast, interactive map and alerts. Consumes OpenWeather and Mapbox APIs. PWA with offline cache and push notifications.',
    shortDescription: 'Dashboard del tiempo PWA con mapas y alertas push',
    shortDescriptionEn: 'Weather PWA dashboard with maps and push alerts',
    image: 'https://res.cloudinary.com/ddict5xw3/image/upload/v1679856661/Portafolio%20Img/Weather_Search_wljo70.png',
    technologies: ['Next.js 13', 'TypeScript', 'Tailwind CSS', 'Mapbox GL', 'OpenWeather API', 'Workbox', 'Vercel'],
    category: ['webapp'],
    liveUrl: 'https://weather-app-sdr.netlify.app/',
    githubUrl: 'https://github.com/SebasWebCool/wather-app-react-express',
    featured: false,
    year: 2023,
    clientType: 'Proyecto Personal',
    clientTypeEn: 'Personal Project',
    challenge: 'Crear una PWA del tiempo moderna, rápida y accesible que funcione offline y ofrezca valor real: alertas de clima severo, mapa interactivo y UX fluida sin recargas.',
    challengeEn: 'Build a modern, fast, accessible weather PWA that works offline and provides real value: severe weather alerts, interactive map, and seamless UX without reloads.',
    solution: 'Next.js 13 con App Router, Mapbox GL para mapas vectoriales, Service Worker con Workbox para cache estratégico, notificaciones push via Web Push API, y diseño mobile-first con animaciones Framer Motion.',
    solutionEn: 'Next.js 13 with App Router, Mapbox GL for vector maps, Workbox Service Worker for strategic caching, push notifications via Web Push API, and mobile-first design with Framer Motion animations.',
    results: [
      '📱 PWA instalable (score 100/100)',
      '🌐 Funciona 100% offline',
      '🔔 Push notifications nativas',
      '⚡ TTI < 1.5s en 3G',
    ],
    resultsEn: [
      '📱 Installable PWA (score 100/100)',
      '🌐 Works 100% offline',
      '🔔 Native push notifications',
      '⚡ TTI < 1.5s on 3G',
    ],
  },
  {
    id: 'logistics-api',
    title: 'API Logística de Envíos',
    titleEn: 'Shipping Logistics API',
    description: 'API RESTful para gestión de envíos: cotización multi-courier, tracking unificado, generación de guías, webhooks de eventos. Documentación OpenAPI/Swagger. Desplegada en AWS con CI/CD.',
    descriptionEn: 'RESTful API for shipping management: multi-courier quoting, unified tracking, label generation, event webhooks. OpenAPI/Swagger docs. Deployed on AWS with CI/CD.',
    shortDescription: 'API logística multi-courier con tracking unificado',
    shortDescriptionEn: 'Multi-courier logistics API with unified tracking',
    image: '/images/projects/logistics-api.jpg',
    technologies: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GitHub Actions'],
    category: ['api'],
    liveUrl: undefined,
    githubUrl: 'https://github.com/sebasdiazram/logistics-api',
    featured: true,
    year: 2024,
    clientType: 'Logística / E-commerce',
    clientTypeEn: 'Logistics / E-commerce',
    challenge: 'Integrar 5+ couriers (DHL, FedEx, UPS, MRW, Zoom) con APIs heterogéneas, normalizar respuestas, manejar rate limits y ofrecer tracking unificado en tiempo real.',
    challengeEn: 'Integrate 5+ couriers (DHL, FedEx, UPS, MRW, Zoom) with heterogeneous APIs, normalize responses, handle rate limits, and provide unified real-time tracking.',
    solution: 'Arquitectura de adaptadores (Adapter Pattern) para cada courier, cola de trabajos con Bull/Redis para rate limiting, cache inteligente de cotizaciones, webhooks con retry exponencial, y documentación OpenAPI generada automáticamente.',
    solutionEn: 'Adapter pattern architecture for each courier, Bull/Redis job queue for rate limiting, smart quote caching, webhooks with exponential retry, and auto-generated OpenAPI documentation.',
    results: [
      '🚀 99.9% uptime en producción',
      '⚡ Latencia p99 < 200ms',
      '🔄 5 couriers integrados',
      '📊 Dashboard de métricas en tiempo real',
    ],
    resultsEn: [
      '🚀 99.9% production uptime',
      '⚡ p99 latency < 200ms',
      '🔄 5 couriers integrated',
      '📊 Real-time metrics dashboard',
    ],
  },
  {
    id: 'inventory-system',
    title: 'Sistema de Inventario Multi-bodega',
    titleEn: 'Multi-warehouse Inventory System',
    description: 'Sistema completo de inventario: control de stock por bodega, transferencias, alertas de mínimo, código de barras, reportes PDF/Excel, roles multi-sucursal. Laravel + Vue 3 + Inertia.js.',
    descriptionEn: 'Complete inventory system: per-warehouse stock control, transfers, min-stock alerts, barcodes, PDF/Excel reports, multi-branch roles. Laravel + Vue 3 + Inertia.js.',
    shortDescription: 'Inventario multi-sucursal con códigos de barras y reportes',
    shortDescriptionEn: 'Multi-branch inventory with barcodes and reports',
    image: '/images/projects/inventory-system.jpg',
    technologies: ['Laravel 11', 'PHP 8.3', 'Vue 3', 'Inertia.js', 'MySQL', 'Tailwind CSS', 'Laravel Excel', 'DomPDF'],
    category: ['webapp'],
    liveUrl: undefined,
    githubUrl: 'https://github.com/sebasdiazram/inventory-multiwarehouse',
    featured: false,
    year: 2023,
    clientType: 'Distribución Mayorista',
    clientTypeEn: 'Wholesale Distribution',
    challenge: 'El cliente gestionaba inventario en 8 bodegas con Excel, generando errores de stock, ventas perdidas por falta de visibilidad y conciliaciones mensuales de 40+ horas.',
    challengeEn: 'The client managed inventory across 8 warehouses with Excel, causing stock errors, lost sales from poor visibility, and 40+ hour monthly reconciliations.',
    solution: 'Sistema centralizado con stock en tiempo real por bodega, transferencias con aprobaciones, escaneo de códigos de barras móvil, alertas automáticas de stock mínimo, reportes programados, y auditoría completa de movimientos.',
    solutionEn: 'Centralized system with real-time per-warehouse stock, approved transfers, mobile barcode scanning, automated low-stock alerts, scheduled reports, and complete movement audit trail.',
    results: [
      '📉 95% reducción en errores de stock',
      '⏱️ Conciliación de 40h → 30 min',
      '📦 Visibilidad stock tiempo real',
      '📱 App móvil para conteos físicos',
    ],
    resultsEn: [
      '📉 95% reduction in stock errors',
      '⏱️ Reconciliation 40h → 30 min',
      '📦 Real-time stock visibility',
      '📱 Mobile app for physical counts',
    ],
  },
];

export const categories = [
  { id: 'all', label: 'Todos', labelEn: 'All' },
  { id: 'ecommerce', label: 'E-commerce', labelEn: 'E-commerce' },
  { id: 'webapp', label: 'Aplicaciones Web', labelEn: 'Web Apps' },
  { id: 'landing', label: 'Landing Pages', labelEn: 'Landing Pages' },
  { id: 'api', label: 'APIs / Backend', labelEn: 'APIs / Backend' },
  { id: 'automation', label: 'Automatización', labelEn: 'Automation' },
] as const;