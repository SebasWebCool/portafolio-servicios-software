'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MessageCircle, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { siteConfig } from '@/data/site';
import { Card } from '@/components/ui/Card';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { getWhatsAppLink, getEmailLink } from '@/lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres' }),
  email: z.string().email({ message: 'Email inválido' }),
  whatsapp: z.string().optional(),
  projectType: z.string().min(1, { message: 'Selecciona un tipo de proyecto' }),
  budget: z.string().min(1, { message: 'Selecciona un rango de presupuesto' }),
  message: z.string().min(20, { message: 'El mensaje debe tener al menos 20 caracteres' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

const projectTypes = {
  es: {
    landing: 'Landing Page',
    corporate: 'Sitio Corporativo',
    ecommerce: 'Tienda Online',
    custom: 'Sistema a Medida / API',
    maintenance: 'Mantenimiento / Soporte',
    other: 'Otro / No estoy seguro',
  },
  en: {
    landing: 'Landing Page',
    corporate: 'Corporate Website',
    ecommerce: 'Online Store',
    custom: 'Custom System / API',
    maintenance: 'Maintenance / Support',
    other: 'Other / Not sure',
  },
};

const budgetOptions = {
  es: {
    under200: '< $200 USD',
    '200-500': '$200 – $500 USD',
    '500-1000': '$500 – $1,000 USD',
    '1000-3000': '$1,000 – $3,000 USD',
    '3000plus': '> $3,000 USD',
    notsure: 'No lo sé aún',
  },
  en: {
    under200: '< $200 USD',
    '200-500': '$200 – $500 USD',
    '500-1000': '$500 – $1,000 USD',
    '1000-3000': '$1,000 – $3,000 USD',
    '3000plus': '> $3,000 USD',
    notsure: 'Not sure yet',
  },
};

export function Contact() {
  const { locale } = useLocale();
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const t = projectTypes[locale];
  const b = budgetOptions[locale];

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setSubmitMessage(locale === 'es'
          ? '¡Gracias por tu mensaje! Te responderé en menos de 24h.'
          : 'Thanks for your message! I\'ll reply within 24h.');
        reset();
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage(locale === 'es'
        ? 'Hubo un error. Intenta de nuevo o escríbeme directo por WhatsApp.'
        : 'Something went wrong. Try again or message me directly on WhatsApp.');
    }
  };

  const whatsappMessage = locale === 'es'
    ? 'Hola Sebastián, vi tu portafolio y quiero contactarte.'
    : 'Hi Sebastián, saw your portfolio and want to contact you.';

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 lg:py-32 relative"
      aria-labelledby="contact-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-4">
            {locale === 'es' ? 'Contacto' : 'Contact'}
          </span>
          <h2 id="contact-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Contacto' : 'Contact'}
          </h2>
          <p className="text-lg text-slate-400 dark:text-slate-500 max-w-2xl">
            {locale === 'es'
              ? 'Hablemos de tu proyecto. Respondo en < 24h.'
              : 'Let\'s talk about your project. I reply in < 24h.'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-1 space-y-8"
          >
            <Card variant="glass" padding="lg">
              <h3 className="font-semibold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-2">
                <Mail className="w-5 h-5 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Email' : 'Email'}
              </h3>
              <a
                href={getEmailLink(
                  locale === 'es' ? 'Consulta desde portafolio' : 'Inquiry from portfolio',
                  locale === 'es' ? 'Hola Sebastián,\n\nVi tu portafolio y me gustaría...' : 'Hi Sebastián,\n\nI saw your portfolio and would like to...'
                )}
                className="text-slate-300 hover:text-indigo-400 dark:text-slate-700 dark:hover:text-indigo-600 transition-colors break-all"
              >
                {siteConfig.email}
              </a>
            </Card>

            <Card variant="glass" padding="lg">
              <h3 className="font-semibold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-green-500" aria-hidden="true" />
                {locale === 'es' ? 'WhatsApp' : 'WhatsApp'}
              </h3>
              <a
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-300 hover:text-green-500 dark:text-slate-700 dark:hover:text-green-500 transition-colors"
              >
                <span>{siteConfig.whatsapp}</span>
                <Badge variant="success" size="sm">
                  {locale === 'es' ? 'Respuesta rápida' : 'Quick reply'}
                </Badge>
              </a>
            </Card>

            <Card variant="glass" padding="lg">
              <h3 className="font-semibold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Ubicación' : 'Location'}
              </h3>
              <p className="text-slate-400 dark:text-slate-500">{siteConfig.location}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">GMT-4</p>
            </Card>

            <Card variant="glass" padding="lg">
              <h3 className="font-semibold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Disponibilidad' : 'Availability'}
              </h3>
              <p className="text-slate-400 dark:text-slate-500 text-sm">
                {locale === 'es'
                  ? 'Lunes a Viernes, 9am–6pm (GMT-4). Fines de semana solo urgencias.'
                  : 'Mon–Fri, 9am–6pm (GMT-4). Weekends for emergencies only.'}
              </p>
            </Card>

            <Card variant="glass" padding="lg" className="pt-4">
              <h3 className="font-semibold text-slate-100 dark:text-slate-900 mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Redes profesionales' : 'Professional Networks'}
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white dark:bg-slate-200/50 dark:text-slate-700 dark:hover:bg-slate-300/50 dark:hover:text-slate-900 transition-colors border border-slate-700/50 dark:border-slate-300/50 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white dark:bg-slate-200/50 dark:text-slate-700 dark:hover:bg-slate-300/50 dark:hover:text-slate-900 transition-colors border border-slate-700/50 dark:border-slate-300/50 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </a>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card variant="glass" padding="xl">
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-500" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-2">
                      {locale === 'es' ? '¡Mensaje enviado!' : 'Message sent!'}
                    </h3>
                    <p className="text-slate-400 dark:text-slate-500 mb-6">{submitMessage}</p>
                    <Button
                      variant="outline"
                      onClick={() => setSubmitStatus('idle')}
                      icon={<Loader2 className="w-4 h-4" aria-hidden="true" />}
                    >
                      {locale === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                    </Button>
                  </motion.div>
                ) : submitStatus === 'error' ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                      <AlertCircle className="w-8 h-8 text-red-500" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-2">
                      {locale === 'es' ? 'Error al enviar' : 'Error sending'}
                    </h3>
                    <p className="text-slate-400 dark:text-slate-500 mb-6">{submitMessage}</p>
                    <Button
                      variant="outline"
                      onClick={() => setSubmitStatus('idle')}
                      icon={<Loader2 className="w-4 h-4" aria-hidden="true" />}
                    >
                      {locale === 'es' ? 'Intentar de nuevo' : 'Try again'}
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid sm:grid-cols-2 gap-6">
                      <Input
                        label={locale === 'es' ? 'Nombre completo' : 'Full Name'}
                        placeholder={locale === 'es' ? 'Tu nombre' : 'Your name'}
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Email"
                        placeholder={locale === 'es' ? 'tu@email.com' : 'you@email.com'}
                        type="email"
                        error={errors.email?.message}
                        {...register('email')}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <Input
                        label="WhatsApp"
                        placeholder={locale === 'es' ? '+58 412 0000000' : '+1 555 000 0000'}
                        {...register('whatsapp')}
                      />
                      <Select
                        label={locale === 'es' ? 'Tipo de proyecto' : 'Project Type'}
                        placeholder={locale === 'es' ? 'Selecciona una opción' : 'Select an option'}
                        options={Object.entries(t).map(([value, label]) => ({ value, label }))}
                        error={errors.projectType?.message}
                        {...register('projectType')}
                      />
                    </div>

                    <Select
                      label={locale === 'es' ? 'Presupuesto estimado (USD)' : 'Estimated Budget (USD)'}
                      placeholder={locale === 'es' ? 'Selecciona un rango' : 'Select a range'}
                      options={Object.entries(b).map(([value, label]) => ({ value, label }))}
                      error={errors.budget?.message}
                      {...register('budget')}
                    />

                    <Textarea
                      label={locale === 'es' ? 'Mensaje' : 'Message'}
                      placeholder={locale === 'es'
                        ? 'Cuéntame brevemente qué necesitas, para quién es, y cualquier detalle relevante...'
                        : 'Briefly tell me what you need, who it\'s for, and any relevant details...'}
                      error={errors.message?.message}
                      rows={5}
                      {...register('message')}
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto"
                      loading={submitStatus === 'submitting'}
                      icon={<Send className="w-5 h-5" aria-hidden="true" />}
                      iconPosition="right"
                    >
                      {submitStatus === 'submitting'
                        ? (locale === 'es' ? 'Enviando...' : 'Sending...')
                        : (locale === 'es' ? 'Enviar mensaje' : 'Send Message')}
                    </Button>

                    <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                      {locale === 'es'
                        ? 'Al enviar, aceptas que te contacte por email o WhatsApp. No comparto tus datos.'
                        : 'By submitting, you agree to be contacted via email or WhatsApp. I don\'t share your data.'}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}