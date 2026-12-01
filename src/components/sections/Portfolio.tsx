'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ExternalLink, X, Maximize2 } from 'lucide-react';

interface GithubIconProps {
  className?: string;
  'aria-hidden'?: boolean;
}

const GithubIcon = ({ className, 'aria-hidden': ariaHidden }: GithubIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden={ariaHidden} className={className}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);
import { useLocale } from '@/hooks/useLocale';
import { projects, categories } from '@/data/projects';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

export function Portfolio() {
  const { locale } = useLocale();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const { ref, isVisible } = useScrollAnimation({ triggerOnce: true });

  const filteredProjects = activeCategory === 'all'
  ? projects
  : projects.filter((p) => p.category.includes(activeCategory as (typeof projects)[0]['category'][number]));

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

  const categoryLabels: Record<(typeof projects)[0]['category'][number], string> = {
    ecommerce: 'E-commerce',
    webapp: 'Aplicación Web',
    landing: 'Landing Page',
    api: 'API',
    automation: 'Automatización',
  };
  
  const categoryLabelsEn: Record<(typeof projects)[0]['category'][number], string> = {
    ecommerce: 'E-commerce',
    webapp: 'Web App',
    landing: 'Landing Page',
    api: 'API',
    automation: 'Automation',
  };

  const openModal = (project: typeof projects[0]) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  return (
    <section
      ref={ref}
      id="portfolio"
      className="py-20 lg:py-32"
      aria-labelledby="portfolio-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-600 text-sm font-medium mb-4">
                {locale === 'es' ? 'Portafolio' : 'Portfolio'}
              </span>
              <h2 id="portfolio-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 dark:text-slate-950 mb-4">
                {locale === 'es' ? 'Portafolio' : 'Portfolio'}
              </h2>
              <p className="text-lg text-slate-400 dark:text-slate-500 max-w-2xl">
                {locale === 'es'
                  ? 'Proyectos reales, resultados medibles. Filtra por tecnología o tipo de proyecto.'
                  : 'Real projects, measurable results. Filter by technology or project type.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={locale === 'es' ? 'Filtrar proyectos' : 'Filter projects'}>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white dark:bg-slate-200/50 dark:text-slate-700 dark:hover:bg-slate-300/50 dark:hover:text-slate-900 border border-slate-700/50 dark:border-slate-300/50'
                  )}
                  aria-pressed={activeCategory === category.id}
                >
                  {locale === 'es' ? category.label : category.labelEn}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label={locale === 'es' ? 'Proyectos' : 'Projects'}
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="group"
              role="listitem"
              onClick={() => openModal(project)}
            >
              <Card variant="glass" padding="none" hover className="overflow-hidden h-full flex flex-col cursor-pointer">
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10" aria-hidden="true" />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <div className="text-center p-8">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center">
                        <Maximize2 className="w-8 h-8 text-white" aria-hidden="true" />
                      </div>
                      <p className="text-slate-400 dark:text-slate-500 text-sm">
                        {locale === 'es' ? 'Click para ver detalles' : 'Click to view details'}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-xl bg-slate-900/80 backdrop-blur text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
                        aria-label={locale === 'es' ? 'Ver demo en vivo' : 'View live demo'}
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-xl bg-slate-900/80 backdrop-blur text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
                        aria-label="Ver código en GitHub"
                      >
                        <GithubIcon className="w-4 h-4" aria-hidden={true} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" size="sm" className="text-xs">
                      {project.category}
                    </Badge>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{project.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 dark:text-slate-900 mb-2 group-hover:text-indigo-400 dark:group-hover:text-indigo-600 transition-colors">
                    {locale === 'es' ? project.title : project.titleEn}
                  </h3>

                  <p className="text-slate-400 dark:text-slate-500 text-sm mb-4 flex-1 leading-relaxed">
                    {locale === 'es' ? project.shortDescription : project.shortDescriptionEn}
                  </p>

                  <div className="flex flex-wrap gap-1.5" role="list" aria-label={locale === 'es' ? 'Tecnologías' : 'Technologies'}>
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <Badge key={i} variant="outline" size="sm" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" size="sm" className="text-xs">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <p className="text-slate-400 dark:text-slate-500">
              {locale === 'es'
                ? 'No hay proyectos en esta categoría.'
                : 'No projects in this category.'}
            </p>
          </motion.div>
        )}

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={closeModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-950 rounded-2xl border border-slate-800/50 dark:bg-slate-100 dark:border-slate-200/50 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
                  aria-label={locale === 'es' ? 'Cerrar' : 'Close'}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10" aria-hidden="true" />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <img src={selectedProject.image} alt={selectedProject.title} className="text-center p-8" />
                    <Maximize2 className="w-10 h-10 text-white" aria-hidden="true" />
                  </div>
                </div>

                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline" size="sm">
                    {selectedProject.category
                      .map((cat) => (locale === 'es' ? categoryLabels[cat] : categoryLabelsEn[cat]))
                      .join(', ')}
                  </Badge>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{selectedProject.year}</span>
                    <Badge variant={selectedProject.featured ? 'primary' : 'outline'} size="sm">
                      {locale === 'es' ? 'Destacado' : 'Featured'}
                    </Badge>
                  </div>

                  <h3 id="modal-title" className="text-2xl lg:text-3xl font-bold text-slate-100 dark:text-slate-900 mb-4">
                    {locale === 'es' ? selectedProject.title : selectedProject.titleEn}
                  </h3>

                  <p className="text-slate-400 dark:text-slate-500 mb-6 leading-relaxed">
                    {locale === 'es' ? selectedProject.description : selectedProject.descriptionEn}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-2">
                        {locale === 'es' ? 'Cliente' : 'Client'}
                      </h4>
                      <p className="text-slate-400 dark:text-slate-500">
                        {locale === 'es' ? selectedProject.clientType : selectedProject.clientTypeEn}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-2">
                        {locale === 'es' ? 'Tecnologías' : 'Technologies'}
                      </h4>
                      <div className="flex flex-wrap gap-1.5" role="list">
                        {selectedProject.technologies.map((tech, i) => (
                          <Badge key={i} variant="outline" size="sm" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-2">
                        {locale === 'es' ? 'Enlaces' : 'Links'}
                      </h4>
                      <div className="flex gap-3">
                        {selectedProject.liveUrl && (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 dark:text-indigo-600 dark:hover:text-indigo-500 flex items-center gap-1"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            {locale === 'es' ? 'Demo' : 'Live Demo'}
                          </a>
                        )}
                        {selectedProject.githubUrl && (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-900 flex items-center gap-1"
                          >
                            <GithubIcon className="w-4 h-4" aria-hidden={true} />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-3">
                        {locale === 'es' ? 'El reto' : 'The Challenge'}
                      </h4>
                      <p className="text-slate-400 dark:text-slate-500 leading-relaxed">
                        {locale === 'es' ? selectedProject.challenge : selectedProject.challengeEn}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-3">
                        {locale === 'es' ? 'La solución' : 'The Solution'}
                      </h4>
                      <p className="text-slate-400 dark:text-slate-500 leading-relaxed">
                        {locale === 'es' ? selectedProject.solution : selectedProject.solutionEn}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-100 dark:text-slate-900 mb-3">
                        {locale === 'es' ? 'Resultados' : 'Results'}
                      </h4>
                      <ul className="space-y-2" role="list">
                        {(locale === 'es' ? selectedProject.results : selectedProject.resultsEn).map((result, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-300 dark:text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" aria-hidden="true" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}