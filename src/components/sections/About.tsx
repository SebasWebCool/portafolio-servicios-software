'use client';

import { motion, Variants } from 'framer-motion';
import { GraduationCap, Award, Code2, MapPin, Clock } from 'lucide-react';
import { useLocale } from '@/hooks/useLocale';
import { siteConfig } from '@/data/site';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

export function About() {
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
      id="about"
      className="py-20 lg:py-32 relative"
      aria-labelledby="about-title"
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
            {locale === 'es' ? 'Sobre Mí' : 'About Me'}
          </span>
          <h2 id="about-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
            {locale === 'es' ? 'Sobre Mí' : 'About Me'}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="flex items-start gap-6">
              <Avatar
                size="2xl"
                shape="square"
                fallback="Sebastián Díaz"
                alt="Sebastián Díaz - Full Stack Developer"
                className="flex-shrink-0"
              />
              <div>
                <h3 className="text-2xl font-bold text-slate-100 dark:text-slate-900 mb-2">
                  Sebastián Díaz
                </h3>
                <p className="text-indigo-400 dark:text-indigo-600 font-medium mb-4">
                  {locale === 'es' ? 'Desarrollador Full Stack Freelance' : 'Full Stack Freelance Developer'}
                </p>
                <p className="text-slate-400 dark:text-slate-500 leading-relaxed mb-6">
                  {locale === 'es'
                    ? 'Soy Sebastián Díaz, ingeniero en sistemas (ULA, 2024) y desarrollador full stack freelance desde Mérida, Venezuela. Me especializo en construir aplicaciones web completas: desde landing pages de alta conversión hasta sistemas complejos de inventario y logística para e-commerce.'
                    : "I'm Sebastián Díaz, systems engineer (ULA, 2024) and full stack freelance developer based in Mérida, Venezuela. I specialize in building complete web applications: from high-converting landing pages to complex inventory and logistics systems for e-commerce."}
                </p>
                <p className="text-slate-400 dark:text-slate-500 leading-relaxed">
                  {locale === 'es'
                    ? 'Mi foco: código limpio, arquitectura escalable, entregas a tiempo y comunicación clara. No uso plantillas compradas ni page builders: todo a medida para tu caso.'
                    : 'My focus: clean code, scalable architecture, on-time delivery, and clear communication. No bought templates or page builders: everything custom for your case.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4" role="list" aria-label={locale === 'es' ? 'Información rápida' : 'Quick info'}>
              <Card variant="glass" padding="md" className="text-center">
                <MapPin className="w-5 h-5 text-indigo-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-400 dark:text-slate-500">{siteConfig.location}</p>
              </Card>
              <Card variant="glass" padding="md" className="text-center">
                <Clock className="w-5 h-5 text-indigo-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-400 dark:text-slate-500">GMT-4</p>
              </Card>
              <Card variant="glass" padding="md" className="text-center">
                <Code2 className="w-5 h-5 text-indigo-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-400 dark:text-slate-500">{locale === 'es' ? '3+ años' : '3+ years'}</p>
              </Card>
              <Card variant="glass" padding="md" className="text-center">
                <Award className="w-5 h-5 text-indigo-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-slate-400 dark:text-slate-500">100+ features</p>
              </Card>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-4">
                {locale === 'es' ? 'Stack Principal' : 'Main Stack'}
              </h4>
              <div className="flex flex-wrap gap-2" role="list" aria-label={locale === 'es' ? 'Tecnologías' : 'Technologies'}>
                {siteConfig.skills.map((skill, index) => (
                  <Badge key={index} variant="outline" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Educación y Certificaciones' : 'Education & Certifications'}
              </h3>
              <div className="space-y-4" role="list">
                {siteConfig.education.map((edu, index) => (
                  <Card key={index} variant="glass" padding="md" className="group">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 dark:text-indigo-600 flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-slate-400 dark:text-slate-500 text-sm mb-1">
                          {edu.institution}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                          {edu.year} · {edu.location}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-100 dark:text-slate-900 mb-6 flex items-center gap-3">
                <Award className="w-6 h-6 text-indigo-400" aria-hidden="true" />
                {locale === 'es' ? 'Idiomas' : 'Languages'}
              </h3>
              <div className="space-y-3" role="list">
                {siteConfig.languages.map((lang, index) => (
                  <Card key={index} variant="glass" padding="md" className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" aria-hidden="true">
                        {lang.code === 'es' ? '🇻🇪' : '🇺🇸'}
                      </span>
                      <div>
                        <p className="font-medium text-slate-100 dark:text-slate-900">{lang.name}</p>
                        <p className="text-sm text-slate-400 dark:text-slate-500">
                          {lang.native ? (locale === 'es' ? 'Nativo' : 'Native') : lang.level}
                        </p>
                      </div>
                    </div>
                    <Badge variant={lang.native ? 'primary' : 'outline'} size="sm">
                      {lang.native ? (locale === 'es' ? 'Nativo' : 'Native') : lang.level}
                    </Badge>
                  </Card>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/50 dark:border-slate-200/50">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 dark:text-indigo-600 dark:hover:text-indigo-500 font-medium transition-colors"
              >
                {locale === 'es'
                  ? '¿Tienes un proyecto en mente? Hablemos →'
                  : 'Have a project in mind? Let\'s talk →'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}