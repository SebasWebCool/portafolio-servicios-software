export interface FAQItem {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'cost',
    question: '¿Cuánto cuesta un proyecto?',
    questionEn: 'How much does a project cost?',
    answer: 'Mis paquetes inician en $200 USD para una Landing Page, $400 USD para un Sitio Corporativo (el más popular), y $700 USD para una Tienda Online. Los sistemas a medida se cotizan según alcance. Todos los precios son en USD. Pago 50% al inicio y 50% contra entrega.',
    answerEn: 'My packages start at $200 USD for a Landing Page, $400 USD for a Corporate Website (most popular), and $700 USD for an Online Store. Custom systems are quoted based on scope. All prices in USD. Payment: 50% upfront, 50% on delivery.',
  },
  {
    id: 'timeline',
    question: '¿Cuánto tarda en entregarse?',
    questionEn: 'How long does delivery take?',
    answer: 'Landing Page: 5–7 días hábiles. Sitio Corporativo: 2–3 semanas. Tienda Online: 4–6 semanas. Sistemas a medida: según complejidad (te doy timeline en la cotización). Los tiempos inician tras recibir el anticipo y los contenidos (textos, imágenes, logo).',
    answerEn: 'Landing Page: 5–7 business days. Corporate Website: 2–3 weeks. Online Store: 4–6 weeks. Custom systems: based on complexity (timeline provided in quote). Timelines start after receiving the deposit and content (texts, images, logo).',
  },
  {
    id: 'payment',
    question: '¿Cómo se paga?',
    questionEn: 'How do I pay?',
    answer: 'Acepto Zelle, USDT (TRC20/ERC20), PayPal y bolívares a tasa BCV del día. 50% para iniciar, 50% al entregar. Emito factura/comprobante. Para clientes en Venezuela, puedo recibir transferencias en bolívares. Para internacionales, Zelle o USDT son lo más rápido y sin comisiones altas.',
    answerEn: 'I accept Zelle, USDT (TRC20/ERC20), PayPal, and bolivars at the daily BCV rate. 50% to start, 50% on delivery. I issue invoice/receipt. For Venezuela clients, bolivar transfers work. For international, Zelle or USDT are fastest with low fees.',
  },
  {
    id: 'requirements',
    question: '¿Qué necesitas de mí para empezar?',
    questionEn: 'What do you need from me to start?',
    answer: 'Principalmente: 1) Brief del proyecto (qué necesitas, para quién, objetivos), 2) Contenidos: textos, imágenes, logo en buena calidad, 3) Accesos si hay que integrar algo (hosting, DNS, APIs), 4) Referencias visuales (sitios que te gustan). Si no tienes textos, puedo redactarlos con costo adicional.',
    answerEn: 'Mainly: 1) Project brief (what you need, target audience, goals), 2) Content: texts, images, logo in good quality, 3) Access if integrations needed (hosting, DNS, APIs), 4) Visual references (sites you like). If you lack copy, I can write it for an additional fee.',
  },
  {
    id: 'maintenance',
    question: '¿Incluye mantenimiento?',
    questionEn: 'Is maintenance included?',
    answer: 'Todos los proyectos incluyen 30 días de soporte post-lanzamiento gratis (corrección de bugs, dudas de uso). Después, ofrezco planes de mantenimiento desde $40 USD/mes: actualizaciones de seguridad, backups, monitoreo uptime, cambios menores de contenido, y soporte prioritario por WhatsApp/email.',
    answerEn: 'All projects include 30 days of free post-launch support (bug fixes, usage questions). After that, maintenance plans from $40 USD/month: security updates, backups, uptime monitoring, minor content changes, and priority WhatsApp/email support.',
  },
  {
    id: 'self-update',
    question: '¿Puedo actualizar el contenido yo mismo?',
    questionEn: 'Can I update content myself?',
    answer: 'Sí. En sitios corporativos y tiendas online configuro un CMS headless (Sanity, Payload o similar) o panel de admin sencillo para que edites textos, imágenes, productos y blog sin tocar código. Te doy capacitación de 1–2 horas grabada en video. En Landing Pages simples, los cambios son vía código (puedes contratar mantenimiento).',
    answerEn: 'Yes. For corporate sites and online stores I set up a headless CMS (Sanity, Payload, etc.) or simple admin panel so you can edit texts, images, products, and blog without code. I provide 1–2 hours of recorded video training. For simple Landing Pages, changes are via code (maintenance plan available).',
  },
  {
    id: 'international',
    question: '¿Trabajas con clientes fuera de Venezuela?',
    questionEn: 'Do you work with clients outside Venezuela?',
    answer: 'Sí, 100% remoto. He trabajado con clientes en España, EE. UU., Colombia, México, Argentina y Chile. La comunicación es por WhatsApp, email, Zoom/Meet. Horarios flexibles (GMT-4). Contrato digital y facturación internacional. El huso horario de Venezuela (GMT-4) coincide bien con Américas y tiene solape con Europa en mañanas.',
    answerEn: 'Yes, 100% remote. I\'ve worked with clients in Spain, USA, Colombia, Mexico, Argentina, and Chile. Communication via WhatsApp, email, Zoom/Meet. Flexible hours (GMT-4). Digital contract and international invoicing. Venezuela timezone (GMT-4) aligns well with Americas and overlaps with Europe mornings.',
  },
  {
    id: 'tech-stack',
    question: '¿Qué tecnologías usas?',
    questionEn: 'What technologies do you use?',
    answer: 'Frontend: React, Next.js, TypeScript, Tailwind CSS, Framer Motion. Backend: Node.js (Express, Fastify), PHP (Laravel), Python (Django/FastAPI). Bases de datos: PostgreSQL, MySQL, Redis. DevOps: Docker, GitHub Actions, AWS, Vercel. CMS: Sanity, Payload, WordPress (headless). Elijo el stack según lo que mejor resuelva tu caso, no por preferencia personal.',
    answerEn: 'Frontend: React, Next.js, TypeScript, Tailwind CSS, Framer Motion. Backend: Node.js (Express, Fastify), PHP (Laravel), Python (Django/FastAPI). Databases: PostgreSQL, MySQL, Redis. DevOps: Docker, GitHub Actions, AWS, Vercel. CMS: Sanity, Payload, WordPress (headless). I choose the stack that best solves your case, not by personal preference.',
  },
  {
    id: 'seo',
    question: '¿El SEO está incluido?',
    questionEn: 'Is SEO included?',
    answer: 'Sí, SEO técnico y on-page base en todos los paquetes: meta tags, Open Graph, Twitter Cards, JSON-LD (schema.org), sitemap.xml, robots.txt, URLs semánticas, heading hierarchy, alt text en imágenes, Core Web Vitals optimizados. SEO avanzado (link building, content strategy, keyword research) es servicio aparte.',
    answerEn: 'Yes, basic technical and on-page SEO in all packages: meta tags, Open Graph, Twitter Cards, JSON-LD (schema.org), sitemap.xml, robots.txt, semantic URLs, heading hierarchy, image alt text, optimized Core Web Vitals. Advanced SEO (link building, content strategy, keyword research) is a separate service.',
  },
  {
    id: 'warranty',
    question: '¿Hay garantía?',
    questionEn: 'Is there a warranty?',
    answer: 'Ofrezco garantía de 30 días post-entrega: corrijo cualquier bug o error de implementación sin costo. Si el proyecto no cumple lo acordado en la propuesta firmada, devolvemos el 50% del anticipo. Mi reputación y portfolio son mi mejor garantía: no entrego hasta que tú estés conforme.',
    answerEn: 'I offer 30-day post-delivery warranty: I fix any implementation bug or error at no cost. If the project doesn\'t meet the signed proposal, we refund 50% of the deposit. My reputation and portfolio are my best guarantee: I don\'t deliver until you\'re satisfied.',
  },
];