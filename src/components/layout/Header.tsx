'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useLocale } from '@/hooks/useLocale';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { siteConfig } from '@/data/site';

const navItems = siteConfig.navigation;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, localeNames, localeFlags, availableLocales } = useLocale();
  const pathname = usePathname();
  const activeSection = useScrollSpy(navItems.map((item) => item.href.replace('#', '')));
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e?.preventDefault();
      if (isMobileMenuOpen) {
        
        setPendingHref(href);
        setIsMobileMenuOpen(false);
        return;
      }
      scrollToSection(href);
    }
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const NavLink = ({ href, children, isActive, onClick }: { href: string; children: React.ReactNode; isActive: boolean; onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }) => (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'text-sm font-medium transition-colors relative py-1',
        isActive
          ? 'text-indigo-400 dark:text-indigo-600'
          : 'text-slate-300 hover:text-white dark:text-slate-600 dark:hover:text-slate-900'
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
      {isActive && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"
          initial={false}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}
    </a>
  );

  const MobileNavLink = ({ href, children, isActive, onClick }: { href: string; children: React.ReactNode; isActive: boolean; onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }) => (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'px-3 py-2.5 rounded-xl text-base font-medium transition-colors',
        isActive
          ? 'bg-indigo-500/10 text-indigo-400 dark:text-indigo-600'
          : 'text-slate-300 hover:bg-slate-800/50 dark:text-slate-600 dark:hover:bg-slate-200/50'
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </a>
  );

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 dark:bg-slate-50/80 dark:border-slate-200/50 shadow-lg'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Navegación principal"
      >
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-slate-100 dark:text-slate-900 hover:opacity-80 transition-opacity"
            aria-label="Sebastián Díaz - Inicio"
          >
            <span className="relative">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                {siteConfig.logo}
              </span>
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                isActive={activeSection === item.href.replace('#', '')}
                onClick={(e) => handleNavClick(item.href, e)}
              >
                {locale === 'es' ? item.label : item.labelEn}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white dark:text-slate-600 dark:hover:text-slate-900 transition-colors bg-slate-800/50 border border-slate-700/50"
                aria-label={locale === 'es' ? 'Cambiar idioma' : 'Change language'}
                aria-expanded={isLanguageOpen}
                aria-haspopup="listbox"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>{localeFlags[locale]}</span>
                <ChevronDown className={cn('w-3 h-3 transition-transform', isLanguageOpen && 'rotate-180')} aria-hidden="true" />
              </button>

              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-36 rounded-xl bg-slate-900 border border-slate-700/50 dark:bg-slate-100 dark:border-slate-200/50 shadow-xl py-1.5 z-50"
                    role="listbox"
                  >
                    {availableLocales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setLocale(loc);
                          setIsLanguageOpen(false);
                        }}
                        role="option"
                        aria-selected={locale === loc}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors',
                          locale === loc
                            ? 'bg-indigo-500/10 text-indigo-400 dark:text-indigo-600'
                            : 'text-slate-300 hover:bg-slate-800/50 dark:text-slate-700 dark:hover:bg-slate-200/50'
                        )}
                      >
                        <span>{localeFlags[loc]}</span>
                        <span>{localeNames[loc]}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-300 hover:text-white dark:text-slate-600 dark:hover:text-slate-900 transition-colors bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800"
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavClick('#contact')}
            >
              {locale === 'es' ? siteConfig.ctaText : siteConfig.ctaTextEn}
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white dark:text-slate-600 dark:hover:text-slate-900 transition-colors bg-slate-800/50 border border-slate-700/50"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence onExitComplete={() => {
            if (pendingHref) {
              scrollToSection(pendingHref);
              setPendingHref(null);
            }
          }}>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-slate-800/50 dark:border-slate-200/50 py-4"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <MobileNavLink
                    key={item.href}
                    href={item.href}
                    isActive={activeSection === item.href.replace('#', '')}
                    onClick={(e) => handleNavClick(item.href, e)}
                  >
                    {locale === 'es' ? item.label : item.labelEn}
                  </MobileNavLink>
                ))}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800/50 dark:border-slate-200/50">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    <select
                      value={locale}
                      onChange={(e) => setLocale(e.target.value as typeof locale)}
                      className="bg-slate-800/50 border border-slate-700/50 rounded-xl px-3 py-2 text-sm text-slate-100 dark:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      aria-label={locale === 'es' ? 'Seleccionar idioma' : 'Select language'}
                    >
                      {availableLocales.map((loc) => (
                        <option key={loc} value={loc}>
                          {localeFlags[loc]} {localeNames[loc]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white dark:text-slate-600 dark:hover:text-slate-900 transition-colors bg-slate-800/50 border border-slate-700/50"
                    aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {theme === 'dark' ? (locale === 'es' ? 'Modo claro' : 'Light mode') : (locale === 'es' ? 'Modo oscuro' : 'Dark mode')}
                  </button>
                </div>
                <Button
                  variant="primary"
                  className="w-full mt-2"
                  onClick={() => handleNavClick('#contact')}
                >
                  {locale === 'es' ? siteConfig.ctaText : siteConfig.ctaTextEn}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}