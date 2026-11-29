'use client';

import { motion, Variants } from 'framer-motion';
import { ArrowRight, Layout, ShoppingCart, PlugZap, Database, Wrench, Settings } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { services } from '@/data/services';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

const serviceIcons: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6" aria-hidden="true" />,
  ShoppingCart: <ShoppingCart className="w-6 h-6" aria-hidden="true" />,
  PlugZap: <PlugZap className="w-6 h-6" aria-hidden="true" />,
  Database: <Database className="w-6 h-6" aria-hidden="true" />,
  Wrench: <Wrench className="w-6 h-6" aria-hidden="true" />,
  Settings: <Settings className="w-6 h-6" aria-hidden="true" />,
};

export function Services() {
  const { locale } = useLocale();
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 lg:py-32"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="primary" size="sm" className="mb-4">
            {locale === 'es' ? 'Servicios' : 'Services'}
          </Badge>
          <h2 id="services-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Servicios' : 'Services'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500">
            {locale === 'es'
              ? 'Soluciones completas para tu presencia digital. Eligo el stack que mejor resuelva tu caso, no por preferencia personal.'
              : 'Complete solutions for your digital presence. I choose the stack that best solves your case, not by personal preference.'}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label={locale === 'es' ? 'Lista de servicios' : 'Services list'}
        >
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              variants={itemVariants}
              className="group"
              role="listitem"
            >
              <Card
                variant="glass"
                padding="lg"
                hover
                className="h-full flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-400 dark:text-indigo-600 group-hover:from-indigo-500/30 group-hover:to-cyan-500/30 transition-all duration-300">
                    {serviceIcons[service.icon]}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-3">
                  {locale === 'es' ? service.title : service.titleEn}
                </h3>

                <p className="text-slate-400 dark:text-slate-500 mb-6 flex-1 leading-relaxed">
                  {locale === 'es' ? service.description : service.descriptionEn}
                </p>

                <ul className="space-y-2 mb-6 flex-1" role="list">
                  {(locale === 'es' ? service.features : service.featuresEn).slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300 dark:text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label={locale === 'es' ? 'Tecnologías' : 'Technologies'}>
                  {service.technologies.slice(0, 5).map((tech, i) => (
                    <Badge key={i} variant="outline" size="sm" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {service.technologies.length > 5 && (
                    <Badge variant="outline" size="sm" className="text-xs">
                      +{service.technologies.length - 5} más
                    </Badge>
                  )}
                </div>
              </Card>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" icon={<ArrowRight className="w-5 h-5" aria-hidden="true" />} iconPosition="right">
            {locale === 'es' ? 'Ver todos los servicios' : 'View all services'}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}