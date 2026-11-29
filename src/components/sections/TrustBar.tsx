'use client';

import { motion } from 'framer-motion';
import { useLocale } from '@/hooks/useLocale';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

const techIcons: Record<string, React.ReactNode> = {
  'React': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-cyan-400" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-slate-300" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zm0 2.18l8.46 4.23-8.46 4.23-8.46-4.23 8.46-4.23zM4 9.82l8 4 8-4v4.36l-8 4-8-4v-4.36z" />
    </svg>
  ),
  'TypeScript': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-500" aria-hidden="true">
      <path fill="currentColor" d="M13.5 3h-6v18h6v-5.25h4.5v-7.5h-4.5V3zM9 7.5h3v3h-3v-3zm4.5 0h3v3h-3v-3z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Laravel': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
  ),
  'PHP': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-purple-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8c-.55 0-1 .45-1 1v3H5c-.9 0-1.64.58-1.9 1.39-.27.86-.43 1.82-.43 2.85 0 1.3.33 2.5.93 3.53.53.92 1.23 1.72 2.1 2.34v1.11c-.8.48-1.53 1.11-2.1 1.92-.6.88-.93 1.96-.93 3.05 0 1.61.6 3 1.8 4.08 1.2 1.08 2.7 1.62 4.5 1.62 1.8 0 3.3-.54 4.5-1.62 1.2-1.08 1.8-2.47 1.8-4.08 0-1.09-.33-2.17-.93-3.05-.57-.81-1.3-1.44-2.1-1.92v-1.11c.87-.62 1.57-1.42 2.1-2.34.6-1.03.93-2.23.93-3.53 0-1.03-.16-1.99-.43-2.85zm-4.9-10.39c0-1.1.9-2 2-2s2 .9 2 2v4h-4v-4z" />
    </svg>
  ),
  'Python': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-yellow-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Django': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'PostgreSQL': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'MySQL': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-orange-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Docker': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-400" aria-hidden="true">
      <path fill="currentColor" d="M20 6h-4V4h4v2zm0 4h-4v-2h4v2zm-6 0h-4v-2h4v2zm-6 0H4v-2h4v2zm6 10h-4v-2h4v2zm0 4h-4v-2h4v2zm-6 0h-4v-2h4v2zm-6 0H4v-2h4v2zM4 4v16h16V4H4z" />
    </svg>
  ),
  'AWS': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-orange-400" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Git': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-orange-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-11h-2v2h2v-2zm0 4h-2v4h2v-4z" />
    </svg>
  ),
  'Tailwind CSS': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-cyan-400" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Framer Motion': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-pink-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Prisma': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-indigo-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Redis': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'CI/CD': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-indigo-400" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8c-.55 0-1 .45-1 1v3H5c-.9 0-1.64.58-1.9 1.39-.27.86-.43 1.82-.43 2.85 0 1.3.33 2.5.93 3.53.53.92 1.23 1.72 2.1 2.34v1.11c-.8.48-1.53 1.11-2.1 1.92-.6.88-.93 1.96-.93 3.05 0 1.61.6 3 1.8 4.08 1.2 1.08 2.7 1.62 4.5 1.62 1.8 0 3.3-.54 4.5-1.62 1.2-1.08 1.8-2.47 1.8-4.08 0-1.09-.33-2.17-.93-3.05-.57-.81-1.3-1.44-2.1-1.92v-1.11c.87-.62 1.57-1.42 2.1-2.34.6-1.03.93-2.23.93-3.53 0-1.03-.16-1.99-.43-2.85zm-4.9-10.39c0-1.1.9-2 2-2s2 .9 2 2v4h-4v-4z" />
    </svg>
  ),
  'GraphQL': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-pink-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'REST APIs': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-emerald-500" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
  ),
  'Sanity CMS': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  'Payload CMS': (
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-indigo-600" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
  ),
};

export function TrustBar() {
  const { locale } = useLocale();

  return (
    <section
      className="py-12 lg:py-16 border-y border-slate-800/50 dark:border-slate-200/50"
      aria-label={locale === 'es' ? 'Tecnologías que domino' : 'Technologies I master'}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {siteConfig.skills.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
              className={cn(
                'flex items-center justify-center px-4 py-3',
                'bg-slate-900/30 dark:bg-slate-100/30',
                'rounded-xl border border-slate-800/50 dark:border-slate-200/50',
                'hover:border-indigo-500/30 hover:bg-indigo-500/5 dark:hover:bg-indigo-500/5',
                'transition-all duration-300',
                'cursor-default'
              )}
              style={{ minWidth: '80px' }}
            >
              {techIcons[tech] || (
                <span className="text-sm font-medium text-slate-300 dark:text-slate-700">{tech}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}