'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { faqItems } from '@/data/faq';
import { Card } from '@/components/ui/Card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function FAQ() {
  const { locale } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      id="faq"
      className="py-20 lg:py-32"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-4">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </span>
          <h2 id="faq-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500">
            {locale === 'es'
              ? 'Respuestas rápidas. Si no está aquí, escríbeme por WhatsApp.'
              : 'Quick answers. If it\'s not here, message me on WhatsApp.'}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="max-w-3xl mx-auto space-y-4"
          role="list"
          aria-label={locale === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}
        >
          {faqItems.map((faq, index) => (
            <motion.article
              key={faq.id}
              variants={itemVariants}
              role="listitem"
            >
              <Card variant="glass" padding="none" className="overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 dark:focus-visible:ring-offset-slate-50"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="text-base font-semibold text-slate-100 dark:text-slate-900 pr-8">
                    {locale === 'es' ? faq.question : faq.questionEn}
                  </h3>
                  <span className="flex-shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true">
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 border-t border-slate-800/50 dark:border-slate-200/50">
                        <p className="text-slate-400 dark:text-slate-500 leading-relaxed">
                          {locale === 'es' ? faq.answer : faq.answerEn}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
          <p className="text-slate-400 dark:text-slate-500 mb-4">
            {locale === 'es'
              ? '¿No encontraste tu pregunta?'
              : "Didn't find your question?"}
          </p>
          <a
            href="https://wa.me/584120169581"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 dark:text-indigo-600 dark:hover:text-indigo-500 font-medium transition-colors"
          >
            {locale === 'es' ? 'Escríbeme por WhatsApp →' : 'Message me on WhatsApp →'}
          </a>
        </motion.div>
      </div>
    </section>
  );
}