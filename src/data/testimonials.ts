export interface Testimonial {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  company: string;
  avatar: string;
  content: string;
  contentEn: string;
  rating: number;
  projectType: string;
  projectTypeEn: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'María González',
    role: 'Fundadora',
    roleEn: 'Founder',
    company: 'ModaÚnica (Venezuela)',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MariaGonzalez',
    content: 'Sebastián entregó mi tienda online en 5 semanas con Stripe y MercadoPago funcionando perfecto. El panel de Sanity me permite gestionar productos sin saber código. Aumenté mis ventas online 40% el primer mes. Profesional, cumple plazos y se comunica claro.',
    contentEn: 'Sebastián delivered my online store in 5 weeks with Stripe and MercadoPago working perfectly. The Sanity panel lets me manage products without coding. I increased online sales 40% the first month. Professional, meets deadlines, and communicates clearly.',
    rating: 5,
    projectType: 'E-commerce',
    projectTypeEn: 'E-commerce',
  },
  {
    id: 'testimonial-2',
    name: 'Carlos Rodríguez',
    role: 'CEO',
    roleEn: 'CEO',
    company: 'Logística Express (Colombia)',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CarlosRodriguez',
    content: 'Contraté a Sebastián para la API de tracking multi-courier. Integró 4 couriers en tiempo récord, la latencia es bajísima y la documentación impecable. Mi equipo de desarrollo la consumió sin problemas. Seguimos trabajando juntos en la v2.',
    contentEn: 'I hired Sebastián for the multi-courier tracking API. He integrated 4 couriers in record time, latency is minimal, and documentation is impeccable. My dev team consumed it without issues. We keep working together on v2.',
    rating: 5,
    projectType: 'API / Backend',
    projectTypeEn: 'API / Backend',
  },
  {
    id: 'testimonial-3',
    name: 'Ana Martínez',
    role: 'Directora de Marketing',
    roleEn: 'Marketing Director',
    company: 'Consultora A&M (España)',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AnaMartinez',
    content: 'Necesitábamos una landing page de alta conversión para una campaña en España. Sebastián la entregó en 6 días, optimizada para Core Web Vitals y con formularios que integran directo a nuestro CRM. El ROI de la campaña superó expectativas. 100% recomendado.',
    contentEn: 'We needed a high-conversion landing page for a campaign in Spain. Sebastián delivered in 6 days, optimized for Core Web Vitals with forms integrating directly to our CRM. Campaign ROI exceeded expectations. 100% recommended.',
    rating: 5,
    projectType: 'Landing Page',
    projectTypeEn: 'Landing Page',
  },
];