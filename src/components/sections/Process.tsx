'use client';

import { motion, Variants } from 'framer-motion';
import { FileText, Code, RotateCcw, Rocket } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { processSteps } from '@/data/process';
import { Card } from '@/components/ui/Card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

const stepIcons: Record<string, React.ReactNode> = {
  FileText: <FileText className="w-6 h-6" aria-hidden="true" />,
  Code: <Code className="w-6 h-6" aria-hidden="true" />,
  RotateCcw: <RotateCcw className="w-6 h-6" aria-hidden="true" />,
  Rocket: <Rocket className="w-6 h-6" aria-hidden="true" />,
};

export function Process() {
  const { locale } = useLocale();
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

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
      id="process"
      className="py-20 lg:py-32 relative"
      aria-labelledby="process-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-4">
            {locale === 'es' ? 'Proceso de Trabajo' : 'Work Process'}
          </span>
          <h2 id="process-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Proceso de Trabajo' : 'Work Process'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500">
            {locale === 'es'
              ? 'Transparente, iterativo y sin sorpresas. Tú tienes el control en cada fase.'
              : 'Transparent, iterative, no surprises. You stay in control at every phase.'}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="relative"
        >
          <div className="hidden lg:block absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-[calc(100%-56px)] bg-gradient-to-b from-indigo-500/30 via-cyan-500/30 to-transparent" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-16" role="list" aria-label={locale === 'es' ? 'Pasos del proceso' : 'Process steps'}>
            {processSteps.map((step, index) => (
              <motion.article
                key={step.id}
                variants={itemVariants}
                className="relative lg:grid lg:grid-cols-12 gap-8 items-start"
                role="listitem"
              >
                <div className="relative lg:col-span-2 lg:pr-8">
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 w-0.5 h-full bg-slate-800/50 dark:bg-slate-200/50 lg:hidden" aria-hidden="true" />
                  <div className={cn(
                    'relative flex items-center justify-center w-12 h-12 rounded-2xl mx-auto lg:mx-0 lg:ml-auto mb-6 lg:mb-0',
                    'bg-gradient-to-br from-indigo-600 to-cyan-500',
                    'shadow-lg shadow-indigo-500/30',
                    'z-10'
                  )}>
                    {stepIcons[step.icon]}
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 top-12 w-3 h-3 rounded-full bg-indigo-500 border-4 border-slate-950 dark:border-slate-50 lg:hidden z-10" aria-hidden="true" />
                  <div className="text-center lg:text-right mt-4 lg:mt-0">
                    <span className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      0{step.number}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-10">
                  <Card variant="glass" padding="lg" hover className="h-full">
                    <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-3">
                      {locale === 'es' ? step.title : step.titleEn}
                    </h3>
                    <p className="text-slate-400 dark:text-slate-500 mb-6 leading-relaxed">
                      {locale === 'es' ? step.description : step.descriptionEn}
                    </p>
                    <ul className="space-y-2" role="list">
                      {(locale === 'es' ? step.details : step.detailsEn).map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-300 dark:text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}