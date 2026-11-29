export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  details: string[];
  detailsEn: string[];
}

export const processSteps: ProcessStep[] = [
  {
    id: 'quote',
    number: 1,
    title: 'Cotización y Propuesta Gratis en 24h',
    titleEn: 'Free Quote & Proposal in 24h',
    description: 'Me cuentas tu proyecto, te hago preguntas clave y te envío propuesta detallada con alcance, timeline, stack tecnológico y precio fijo. Sin compromiso.',
    descriptionEn: 'You tell me your project, I ask key questions, and send you a detailed proposal with scope, timeline, tech stack, and fixed price. No commitment.',
    icon: 'FileText',
    details: [
      'Reunión breve (15–30 min) por Zoom/Meet/WhatsApp',
      'Análisis de requisitos y viabilidad técnica',
      'Propuesta PDF: alcance, fases, tecnologías, precio, timeline',
      'Contrato simple y claro si decides avanzar',
    ],
    detailsEn: [
      'Brief call (15–30 min) via Zoom/Meet/WhatsApp',
      'Requirements analysis and technical feasibility',
      'PDF proposal: scope, phases, technologies, price, timeline',
      'Simple, clear contract if you decide to proceed',
    ],
  },
  {
    id: 'design-dev',
    number: 2,
    title: 'Diseño y Desarrollo con Avances Semanales',
    titleEn: 'Design & Development with Weekly Updates',
    description: 'Diseño en Figma (si aplica) → desarrollo en sprints semanales. Recibes enlaces de preview (Vercel/Netlify) cada semana para validar y dar feedback temprano.',
    descriptionEn: 'Design in Figma (if applicable) → development in weekly sprints. You receive preview links (Vercel/Netlify) weekly to validate and give early feedback.',
    icon: 'Code',
    details: [
      'Wireframes/Figma para aprobación visual (sitios > Landing)',
      'Desarrollo en feature branches con PRs revisados',
      'Preview deploy automático en cada PR',
      'Demo semanal grabada o en vivo (15–20 min)',
      'Integración continua: tests, lint, type-check en cada push',
    ],
    detailsEn: [
      'Wireframes/Figma for visual approval (sites > Landing)',
      'Development in feature branches with reviewed PRs',
      'Auto preview deploy on every PR',
      'Weekly recorded or live demo (15–20 min)',
      'Continuous integration: tests, lint, type-check on every push',
    ],
  },
  {
    id: 'revisions',
    number: 3,
    title: 'Revisiones y Ajustes Incluidos',
    titleEn: 'Revisions & Adjustments Included',
    description: 'Cada paquete incluye rondas de revisiones (1 a 3 según plan). Ajustes de diseño, copy, funcionalidades menores. Cambios de alcance mayor se cotizan aparte.',
    descriptionEn: 'Each package includes revision rounds (1 to 3 depending on plan). Design tweaks, copy changes, minor functionality. Major scope changes quoted separately.',
    icon: 'RotateCcw',
    details: [
      'Landing Page: 1 ronda | Corporativo: 2 rondas | E-commerce: 3 rondas',
      'Feedback centralizado en herramienta (Linear/Notion/GitHub Issues)',
      'Ajustes visuales, copy, flujos de usuario',
      'Validación en móvil, tablet, desktop',
      'Firma de conformidad antes de lanzamiento',
    ],
    detailsEn: [
      'Landing: 1 round | Corporate: 2 rounds | E-commerce: 3 rounds',
      'Centralized feedback in tool (Linear/Notion/GitHub Issues)',
      'Visual tweaks, copy, user flows',
      'Validation on mobile, tablet, desktop',
      'Sign-off before launch',
    ],
  },
  {
    id: 'delivery',
    number: 4,
    title: 'Entrega, Capacitación y Soporte Post-Lanzamiento',
    titleEn: 'Delivery, Training & Post-Launch Support',
    description: 'Despliego en tu dominio/hosting, configuro DNS, SSL, analytics. Te entrego accesos, documentación y video capacitación. 30 días de soporte gratis incluido.',
    descriptionEn: 'I deploy to your domain/hosting, configure DNS, SSL, analytics. Deliver accesses, documentation, and training video. 30 days free support included.',
    icon: 'Rocket',
    details: [
      'Despliegue en producción (Vercel, AWS, Netlify, VPS)',
      'Configuración DNS, SSL, Google Analytics/Tag Manager, Search Console',
      'Entrega: accesos admin, repo Git, documentación técnica',
      'Video capacitación 1–2h (gestión contenido, pedidos, analytics)',
      'Soporte post-lanzamiento 30 días gratis (bugs, dudas)',
      'Opcional: Plan mantenimiento mensual desde $40 USD',
    ],
    detailsEn: [
      'Production deployment (Vercel, AWS, Netlify, VPS)',
      'DNS, SSL, Google Analytics/Tag Manager, Search Console setup',
      'Delivery: admin accesses, Git repo, technical docs',
      '1–2h training video (content management, orders, analytics)',
      '30 days free post-launch support (bugs, questions)',
      'Optional: Monthly maintenance plan from $40 USD',
    ],
  },
];