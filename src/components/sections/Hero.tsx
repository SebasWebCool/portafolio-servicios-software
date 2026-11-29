'use client';

import { motion, Variants } from 'framer-motion';
import { ArrowRight, MessageCircle, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useCounter } from '@/hooks/useCounter';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useLocale } from '@/hooks/useLocale';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

const stats = [
  { end: 3, suffix: '+', label: 'Años de experiencia', labelEn: 'Years of experience' },
  { end: 100, suffix: '+', label: 'Funcionalidades entregadas', labelEn: 'Features delivered' },
  { end: 99.9, suffix: '%', label: 'Uptime en producción', labelEn: 'Production uptime' },
  { end: 24, suffix: 'h', label: 'Tiempo de respuesta', labelEn: 'Response time' },
];

const techBadges = ['React', 'Node.js', 'Laravel', 'TypeScript', 'PostgreSQL', 'AWS'];

export function Hero() {
  const { locale } = useLocale();
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });
  const counters = stats.map((stat) =>
    useCounter({
      end: stat.end,
      suffix: stat.suffix,
      duration: 2000,
    })
  );

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-white/5 dark:bg-grid-slate-900/5" style={{ backgroundSize: '60px 60px' }} aria-hidden="true" />

      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32"
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 25 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-6"
            >
              {/* <Sparkles className="w-4 h-4" aria-hidden="true" /> */}
              <span>{locale === 'es' ? 'Disponible para nuevos proyectos' : 'Available for new projects'}</span>
            </motion.div>

            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-100 dark:text-slate-950 mb-6 leading-[1.1]"
            >
              {locale === 'es' ? (
                <>
                  Desarrollo la web que tu negocio necesita
                  <br />
                  <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    para vender más
                  </span>
                </>
              ) : (
                <>
                  I build the web your business needs
                  <br />
                  <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    to sell more
                  </span>
                </>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 dark:text-slate-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {locale === 'es'
                ? 'Landing pages, sitios corporativos y tiendas online a medida. Código limpio, entregas puntuales, soporte real. Desde $200 USD.'
                : 'Custom landing pages, corporate sites, and online stores. Clean code, on-time delivery, real support. From $200 USD.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <Button
                variant="primary"
                size="xl"
                icon={<ArrowRight className="w-5 h-5" aria-hidden="true" />}
                iconPosition="right"
                onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {locale === 'es' ? 'Ver paquetes y precios' : 'View packages & pricing'}
              </Button>
              <Button
                variant="whatsapp"
                size="xl"
                icon={<MessageCircle className="w-5 h-5" aria-hidden="true" />}
                onClick={() => window.open(siteConfig.whatsappLink, '_blank')}
              >
                {locale === 'es' ? 'Escríbeme por WhatsApp' : 'Message me on WhatsApp'}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {techBadges.map((tech, index) => (
                <Badge
                  key={tech}
                  variant="outline"
                  size="sm"
                  className="hover:border-indigo-500/50 hover:text-indigo-400 dark:hover:text-indigo-600 transition-colors"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-3xl blur-2xl" aria-hidden="true" />
              <Card variant="glass" padding="none" className="relative overflow-hidden">
                <div className="aspect-[4/3] relative bg-slate-900/50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img src="https://res.cloudinary.com/ddict5xw3/image/upload/v1795925479/Gemini_Generated_Image_rh9vy5rh9vy5rh9v_n4w9me.jpg" alt="Sebastián Díaz" className="w-full h-full object-cover object-right"  />
                    {/* <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                        <span className="text-4xl font-bold text-white">SD</span>
                      </div>
                      <h3 className="text-xl font-semibold text-slate-100 dark:text-slate-900 mb-2">Sebastián Díaz</h3>
                      <p className="text-slate-400 dark:text-slate-500">Full Stack Developer</p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Mérida, Venezuela</p>
                    </div> */}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-slate-950 to-transparent dark:from-slate-50" aria-hidden="true" />
                </div>
              </Card>

              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 w-48 h-48 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 flex items-center justify-center"
                aria-hidden="true"
              >
                <CheckCircle className="w-16 h-16 text-indigo-500" aria-hidden="true" />
              </motion.div> */}

              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -top-4 -right-4 w-40 h-40 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center"
                aria-hidden="true"
              >
                <Sparkles className="w-12 h-12 text-cyan-500" aria-hidden="true" />
              </motion.div> */}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8" role="list" aria-label={locale === 'es' ? 'Estadísticas' : 'Statistics'}>
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  className="text-center p-4 bg-slate-900/30 dark:bg-slate-100/30 rounded-2xl border border-slate-800/50 dark:border-slate-200/50"
                  role="listitem"
                >
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                    {stat.end}{stat.suffix}
                  </div>
                  <div className="text-sm text-slate-400 dark:text-slate-500">
                    {locale === 'es' ? stat.label : stat.labelEn}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}