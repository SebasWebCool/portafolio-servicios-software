'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { testimonials } from '@/data/testimonials';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const { locale } = useLocale();
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  }, []);

  const goToIndex = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-20 lg:py-32"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-4">
            {locale === 'es' ? 'Testimonios' : 'Testimonials'}
          </span>
          <h2 id="testimonials-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Testimonios' : 'Testimonials'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500">
            {locale === 'es'
              ? 'Lo que dicen clientes con los que he trabajado.'
              : 'What clients I\'ve worked with have to say.'}
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="max-w-3xl mx-auto"
              >
                <Card variant="glass" padding="xl" className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-6" role="img" aria-label="5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-amber-400 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="text-lg sm:text-xl text-slate-300 dark:text-slate-700 leading-relaxed mb-8">
                    &ldquo;{locale === 'es' ? testimonials[currentIndex].content : testimonials[currentIndex].contentEn}&rdquo;
                  </blockquote>

                  <div className="flex items-center justify-center gap-4">
                    <Avatar
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      fallback={testimonials[currentIndex].name}
                      size="lg"
                    />
                    <div className="text-left">
                      <p className="font-semibold text-slate-100 dark:text-slate-900">
                        {testimonials[currentIndex].name}
                      </p>
                      <p className="text-sm text-slate-400 dark:text-slate-500">
                        {locale === 'es' ? testimonials[currentIndex].role : testimonials[currentIndex].roleEn}
                        {' '}· {testimonials[currentIndex].company}
                      </p>
                      <p className="text-xs text-indigo-400 dark:text-indigo-600 mt-1">
                        {locale === 'es' ? testimonials[currentIndex].projectType : testimonials[currentIndex].projectTypeEn}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="p-3 rounded-xl bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700/50 dark:bg-slate-200/50 dark:text-slate-700 dark:hover:text-slate-900 dark:hover:bg-slate-300/50 transition-colors border border-slate-700/50 dark:border-slate-300/50"
              aria-label={locale === 'es' ? 'Testimonial anterior' : 'Previous testimonial'}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label={locale === 'es' ? 'Navegación de testimonios' : 'Testimonial navigation'}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToIndex(index)}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all duration-200',
                    index === currentIndex
                      ? 'bg-indigo-500 w-8'
                      : 'bg-slate-600 hover:bg-slate-400 dark:bg-slate-400 dark:hover:bg-slate-600'
                  )}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`${locale === 'es' ? 'Testimonial' : 'Testimonial'} ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 rounded-xl bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700/50 dark:bg-slate-200/50 dark:text-slate-700 dark:hover:text-slate-900 dark:hover:bg-slate-300/50 transition-colors border border-slate-700/50 dark:border-slate-300/50"
              aria-label={locale === 'es' ? 'Siguiente testimonial' : 'Next testimonial'}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}