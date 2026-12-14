import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Moon,
  Command,
  FileDown,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { RCMonogram } from '../ui/RCMonogram';
import { PROFILE } from '../../data/profile';
import type { Theme } from '../../hooks/usePortfolioHooks';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md"
          >
            <RCMonogram size={32} />
            <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              Ritesh Chaturvedi
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 text-[13px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Utility & primary Resume action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PROFILE.contact.resumePath}
              download="Ritesh_Chaturvedi_Resume.pdf"
              className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[var(--accent)]/60 bg-[var(--accent)]/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#050807] transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Crisp Horizontal Scroll-Progress Line along Navbar bottom (zero overlap with right-edge dock) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
        >
          <div
            className="h-full w-full bg-[var(--accent)] transition-transform duration-150"
            style={{
              transform: `scaleX(${scrollProgress})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/98 backdrop-blur-lg lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-md px-3 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)]/10 text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="font-mono text-xs">Active</span>}
                  </button>
                );
              })}
              <div className="mt-3 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={PROFILE.contact.resumePath}
                  download="Ritesh_Chaturvedi_Resume.pdf"
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#050807]"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  <Command className="h-3.5 w-3.5" />
                  <span>Search</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Minimal Vertical Social Sidebar (left edge) */}
      <aside
        aria-label="Social links"
        className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-4"
      >
        <div className="h-10 w-px bg-[var(--border-subtle)]" />
        <a
          href={PROFILE.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1.5"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1.5"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.contact.email}`}
          aria-label="Email Ritesh"
          className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1.5"
        >
          <Mail className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={() => scrollTo('contact')}
          aria-label="Jump to contact"
          className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1.5 cursor-pointer"
        >
          <Phone className="h-4 w-4" />
        </button>
        <div className="h-10 w-px bg-[var(--border-subtle)]" />
      </aside>
    </>
  );
};
