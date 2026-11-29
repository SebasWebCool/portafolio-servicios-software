# Portafolio Freelance - Sebastián Díaz

Sitio web profesional de portafolio para servicios de desarrollo full stack freelance. Construido con Next.js 14, TypeScript, Tailwind CSS y Framer Motion.

## 🚀 Características

- **Next.js 14 (App Router)** - Renderizado del lado del servidor y generación estática
- **TypeScript** - Tipado estático para mayor robustez
- **Tailwind CSS** - Estilos utilitarios con diseño system personalizado
- **Framer Motion** - Animaciones fluidas y performantes
- **i18n (ES/EN)** - Internacionalización completa con next-intl
- **Dark/Light Mode** - Tema persistente con toggle
- **SEO Completo** - Metadata, Open Graph, Twitter Cards, JSON-LD, Sitemap, Robots.txt
- **Formulario de Contacto** - Validación con React Hook Form + Zod, envío via Formspree/Resend
- **Botón WhatsApp Flotante** - Visible en todo el sitio con opciones rápidas
- **Accesibilidad** - Contraste AA, ARIA labels, navegación por teclado
- **Responsive** - Mobile-first, optimizado para todos los dispositivos

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── [locale]/           # Rutas internacionalizadas
│   │   ├── layout.tsx      # Layout con providers
│   │   ├── page.tsx        # Página principal (one-page)
│   │   └── api/contact/    # API route para formulario
│   ├── globals.css         # Estilos globales + Tailwind
│   ├── layout.tsx          # Root layout (redirect a /es)
│   ├── page.tsx            # Redirect a /es
│   ├── robots.ts           # Generador robots.txt
│   └── sitemap.ts          # Generador sitemap.xml
├── components/
│   ├── layout/             # Header, Footer, WhatsAppButton
│   ├── sections/           # Hero, Services, Packages, etc.
│   └── ui/                 # Button, Card, Input, Badge, Avatar
├── data/                   # Contenido editable centralizado
│   ├── packages.ts         # Paquetes y precios
│   ├── projects.ts         # Portafolio de proyectos
│   ├── services.ts         # Servicios ofrecidos
│   ├── process.ts          # Proceso de trabajo
│   ├── testimonials.ts     # Testimonios de clientes
│   ├── faq.ts              # Preguntas frecuentes
│   └── site.ts             # Configuración del sitio
├── hooks/                  # Custom hooks (theme, locale, scroll, counter)
├── lib/                    # Utilidades (i18n, utils)
└── messages/               # Traducciones (es.json, en.json)
```

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <tu-repo>
cd portafolio-freelancer-fs-v1

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local

# Editar .env.local con tus valores
# (ver sección Variables de Entorno)

# Desarrollo
npm run dev

# Build de producción
npm run build

# Preview de producción
npm run start
```

## ⚙️ Variables de Entorno

Crea un archivo `.env.local` basado en `.env.example`:

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `NEXT_PUBLIC_SITE_URL` | URL de producción (ej. `https://sebastiandiaz.dev`) | Sí |
| `FORMSPREE_ENDPOINT` | Endpoint de Formspree para el formulario | No* |
| `RESEND_API_KEY` | API Key de Resend (alternativa a Formspree) | No* |
| `CONTACT_EMAIL` | Email donde recibir los mensajes | No (default: sebasweb2000@gmail.com) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics Measurement ID | No |
| `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` | Vercel Analytics ID | No |

*Al menos uno de `FORMSPREE_ENDPOINT` o `RESEND_API_KEY` es necesario para que el formulario funcione en producción.

### Configurar Formspree (Recomendado)

1. Ve a [formspree.io](https://formspree.io) y crea una cuenta
2. Crea un nuevo formulario
3. Copia el endpoint (ej. `https://formspree.io/f/abc123`)
4. Agrega a `.env.local`: `FORMSPREE_ENDPOINT=https://formspree.io/f/abc123`

### Configurar Resend (Alternativa)

1. Ve a [resend.com](https://resend.com) y crea una cuenta
2. Verifica tu dominio o usa el dominio de prueba
3. Crea una API Key
4. Agrega a `.env.local`:
   ```
   RESEND_API_KEY=re_tu_api_key
   CONTACT_EMAIL=sebasweb2000@gmail.com
   ```

## 📝 Personalización del Contenido

Todo el contenido se edita desde archivos en `src/data/` sin tocar componentes:

### Paquetes y Precios (`src/data/packages.ts`)

```typescript
export const packages: Package[] = [
  {
    id: 'landing',
    name: 'Landing Page',
    nameEn: 'Landing Page',
    price: 'desde $200 USD',
    priceEn: 'from $200 USD',
    features: ['...'],
    featuresEn: ['...'],
    popular: false,
    // ...
  },
  // ...
];
```

### Proyectos del Portafolio (`src/data/projects.ts`)

```typescript
export const projects: Project[] = [
  {
    id: 'mi-proyecto',
    title: 'Nombre del Proyecto',
    titleEn: 'Project Name',
    description: 'Descripción completa...',
    descriptionEn: 'Full description...',
    shortDescription: 'Descripción corta',
    shortDescriptionEn: 'Short description',
    image: '/images/projects/mi-proyecto.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    category: 'webapp', // ecommerce | webapp | landing | api | automation
    liveUrl: 'https://demo.com',
    githubUrl: 'https://github.com/usuario/repo',
    featured: true,
    year: 2024,
    clientType: 'Tipo de cliente',
    clientTypeEn: 'Client type',
    challenge: 'El reto...',
    challengeEn: 'The challenge...',
    solution: 'La solución...',
    solutionEn: 'The solution...',
    results: ['Resultado 1', 'Resultado 2'],
    resultsEn: ['Result 1', 'Result 2'],
  },
];
```

### Servicios (`src/data/services.ts`)

### Proceso (`src/data/process.ts`)

### Testimonios (`src/data/testimonials.ts`)

### FAQ (`src/data/faq.ts`)

### Configuración del Sitio (`src/data/site.ts`)

## 🖼️ Imágenes

### Foto de Perfil
Reemplaza la foto de perfil en el componente `Hero`:
```tsx
// En src/components/sections/Hero.tsx
// Cambia el placeholder por tu foto real:
<img src="/images/sebastian-diaz.jpg" alt="Sebastián Díaz" />
```

### Capturas de Proyectos
Coloca las imágenes en `public/images/projects/` y referencia en `projects.ts`:
```
public/images/projects/
├── ecommerce-next-sanity.jpg
├── wobble-search.jpg
├── crud-users.jpg
└── ...
```

**Formatos recomendados:** WebP/AVIF, ancho máximo 1200px, optimizadas.

### Placeholders Temporales
Mientras preparas tus imágenes, usa placeholders:
```typescript
image: 'https://placehold.co/800x600/0A0F1C/6366F1?text=Mi+Proyecto'
```

## 🎨 Personalización de Diseño

### Colores (Tailwind Config)
Los colores principales están en `globals.css`:
- **Primario:** Indigo (`#6366F1`)
- **Acento:** Cian (`#22D3EE`)
- **Fondo Oscuro:** `#0A0F1C`
- **Fondo Claro:** `#F8FAFC`

### Tipografía
- **Títulos:** Space Grotesk (variable `--font-space-grotesk`)
- **Cuerpo:** Inter (variable `--font-inter`)

Para cambiar fuentes, edita `src/app/[locale]/layout.tsx`.

## 🚀 Despliegue en Vercel (Recomendado)

### Opción 1: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Opción 2: GitHub + Vercel Dashboard
1. Sube el código a GitHub
2. Ve a [vercel.com/new](https://vercel.com/new)
3. Importa tu repositorio
4. Configura las variables de entorno en **Settings > Environment Variables**
5. Deploy

### Variables de Entorno en Vercel
En **Settings > Environment Variables**, agrega:
- `NEXT_PUBLIC_SITE_URL` = `https://tu-dominio.vercel.app` (o dominio personalizado)
- `FORMSPREE_ENDPOINT` = tu endpoint de Formspree
- `RESEND_API_KEY` = tu API key de Resend (si usas Resend)
- `CONTACT_EMAIL` = `sebasweb2000@gmail.com`

### Dominio Personalizado
1. En Vercel: **Settings > Domains**
2. Agrega tu dominio (ej. `sebastiandiaz.dev`)
3. Configura los registros DNS según las instrucciones de Vercel
4. Actualiza `NEXT_PUBLIC_SITE_URL` con tu dominio

## 🔧 Despliegue en Netlify

```bash
# Build command
npm run build

# Output directory
out
```

Configura `output: 'export'` en `next.config.ts` para exportación estática (pierde SSR/API routes).

## 📊 Analytics y Monitoreo

### Vercel Analytics (Incluido)
Activa en **Settings > Analytics** en Vercel Dashboard.

### Google Analytics
1. Crea propiedad GA4 en [analytics.google.com](https://analytics.google.com)
2. Copia el Measurement ID (G-XXXXXXXXXX)
3. Agrega `NEXT_PUBLIC_GA_ID` en variables de entorno

### Vercel Speed Insights
Activa en **Settings > Speed Insights** para Core Web Vitals.

## ✅ Checklist Pre-Lanzamiento

- [ ] Actualizar `NEXT_PUBLIC_SITE_URL` con dominio final
- [ ] Configurar Formspree o Resend para formulario
- [ ] Reemplazar foto de perfil (`public/images/sebastian-diaz.jpg`)
- [ ] Agregar capturas reales de proyectos en `public/images/projects/`
- [ ] Revisar y personalizar todo el contenido en `src/data/`
- [ ] Verificar enlaces: LinkedIn, GitHub, WhatsApp
- [ ] Probar formulario de contacto en producción
- [ ] Verificar SEO: metadata, Open Graph, sitemap.xml, robots.txt
- [ ] Test Lighthouse: Performance, SEO, Accessibility > 90
- [ ] Probar en móvil, tablet y desktop
- [ ] Verificar modo oscuro/claro
- [ ] Probar cambio de idioma ES/EN
- [ ] Configurar dominio personalizado y SSL

## 📄 Licencia

MIT License - Úsalo libremente para tu portafolio personal.

## 🤝 Soporte

¿Dudas o sugerencias? Escríbeme por [WhatsApp](https://wa.me/584120169581) o [email](mailto:sebasweb2000@gmail.com).

---

**Hecho con ❤️ por Sebastián Díaz** — [sebastiandiaz.dev](https://sebastiandiaz.dev)