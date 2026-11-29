'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/hooks/useLocale';
import { siteConfig } from '@/data/site';

export function WhatsAppButton() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { locale } = useLocale();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const messages = {
    es: {
      greeting: '¡Hola! ¿En qué puedo ayudarte?',
      options: [
        { text: 'Cotizar un proyecto', message: 'Hola Sebastián, quiero cotizar un proyecto.' },
        { text: 'Pregunta rápida', message: 'Hola Sebastián, tengo una pregunta rápida.' },
        { text: 'Soporte técnico', message: 'Hola Sebastián, necesito soporte técnico.' },
      ],
    },
    en: {
      greeting: 'Hi! How can I help you?',
      options: [
        { text: 'Get a quote', message: 'Hi Sebastián, I want to get a quote for a project.' },
        { text: 'Quick question', message: 'Hi Sebastián, I have a quick question.' },
        { text: 'Technical support', message: 'Hi Sebastián, I need technical support.' },
      ],
    },
  };

  const t = messages[locale];

  const handleOptionClick = (message: string) => {
    window.open(`${siteConfig.whatsappLink}?text=${encodeURIComponent(message)}`, '_blank');
    setIsExpanded(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50" role="region" aria-label="WhatsApp Contact">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="relative">
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-16 right-0 w-72 bg-slate-900 dark:bg-slate-100 rounded-2xl border border-slate-700/50 dark:border-slate-200/50 shadow-2xl p-4 overflow-hidden"
                    role="dialog"
                    aria-label={locale === 'es' ? 'Opciones de contacto WhatsApp' : 'WhatsApp contact options'}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-semibold text-slate-100 dark:text-slate-900">{t.greeting}</p>
                      <button
                        onClick={() => setIsExpanded(false)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-100 dark:text-slate-500 dark:hover:text-slate-900 transition-colors"
                        aria-label={locale === 'es' ? 'Cerrar' : 'Close'}
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {t.options.map((option, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleOptionClick(option.message)}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800/50 dark:text-slate-600 dark:hover:bg-slate-200/50 transition-colors text-left"
                        >
                          <MessageCircle className="w-5 h-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                          <span>{option.text}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                className={cn(
                  'relative flex items-center justify-center w-14 h-14 rounded-2xl',
                  'bg-green-500 text-white',
                  'shadow-xl shadow-green-500/30',
                  'hover:shadow-2xl hover:shadow-green-500/40 hover:scale-105',
                  'active:scale-95',
                  'transition-all duration-300',
                  'focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-950 dark:focus:ring-offset-slate-50',
                  isExpanded && 'rotate-45 bg-green-600'
                )}
                aria-label={locale === 'es' ? 'Abrir chat de WhatsApp' : 'Open WhatsApp chat'}
                aria-expanded={isExpanded}
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-2xl"
                  aria-hidden="true"
                >
                  <MessageCircle className="w-7 h-7" aria-hidden="true" />
                </motion.span>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -right-10 bottom-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-green-500/20 animate-ping"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}