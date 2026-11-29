'use client';

import { motion, Variants } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { packages, additionalServices } from '@/data/packages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

export function Packages() {
  const { locale } = useLocale();
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });
  const t = additionalServices[locale];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
      id="packages"
      className="py-20 lg:py-32"
      aria-labelledby="packages-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="primary" size="sm" className="mb-4">
            {locale === 'es' ? 'Paquetes y Precios' : 'Packages & Pricing'}
          </Badge>
          <h2 id="packages-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Paquetes y Precios' : 'Packages & Pricing'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500">
            {locale === 'es'
              ? 'Precios transparentes, sin sorpresas. Elige el que se ajuste a tu momento actual.'
              : 'Transparent pricing, no surprises. Choose what fits your current stage.'}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label={locale === 'es' ? 'Paquetes disponibles' : 'Available packages'}
        >
          {packages.map((pkg, index) => (
            <motion.article
              key={pkg.id}
              variants={itemVariants}
              className="relative"
              role="listitem"
            >
              <Card
                variant={pkg.popular ? 'elevated' : 'glass'}
                padding="xl"
                hover
                className={cn(
                  'h-full flex flex-col relative',
                  pkg.popular && 'border-indigo-500/30 shadow-xl shadow-indigo-500/10'
                )}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="primary" size="sm">
                      {locale === 'es' ? pkg.popular.toString() : 'Most Popular'}
                    </Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-2">
                    {locale === 'es' ? pkg.name : pkg.nameEn}
                  </h3>
                  <p className="text-slate-400 dark:text-slate-500 text-sm">
                    {locale === 'es' ? pkg.description : pkg.descriptionEn}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-slate-100 dark:text-slate-900 mb-1">
                    {locale === 'es' ? pkg.price : pkg.priceEn}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm">
                    {locale === 'es' ? pkg.deliveryTime : pkg.deliveryTimeEn}
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1" role="list">
                  {(locale === 'es' ? pkg.features : pkg.featuresEn).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 dark:text-slate-600">
                      <Check className="w-5 h-5 text-indigo-400 dark:text-indigo-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.popular ? 'primary' : 'outline'}
                  className="w-full"
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  iconPosition="right"
                  onClick={() => {
                    const message = locale === 'es'
                      ? `Hola Sebastián, quiero cotizar el paquete ${pkg.name}.`
                      : `Hi Sebastián, I want to get a quote for the ${pkg.nameEn} package.`;
                    window.open(`https://wa.me/584120169581?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                >
                  {locale === 'es' ? pkg.cta : pkg.ctaEn}
                </Button>
              </Card>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 text-center space-y-2 text-slate-400 dark:text-slate-500 text-sm"
        >
          <p>{t.maintenance}</p>
          <p>{t.integrations}</p>
          <p className="font-medium text-slate-300 dark:text-slate-600">{t.paymentTerms}</p>
          <p>{t.paymentMethods}</p>
        </motion.div>
      </div>
    </section>
  );
}