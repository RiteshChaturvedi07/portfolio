import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Sun, Moon } from 'lucide-react';
import { useActiveSection, useTheme } from './hooks/usePortfolioHooks';
import { CinematicLoader } from './components/animations/CinematicLoader';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { JourneyTimeline } from './components/timeline/JourneyTimeline';
import { EducationSection } from './sections/EducationSection';
import { SkillsExplorer } from './components/skills/SkillsExplorer';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { RvcShowcase } from './components/projects/RvcShowcase';
import { AeroPulseShowcase } from './components/projects/AeroPulseShowcase';
import { FeaturedProjectsCarousel } from './components/projects/FeaturedProjectsCarousel';
import { ProjectArchive } from './components/projects/ProjectArchive';
import { ProjectCaseStudyModal } from './components/projects/ProjectCaseStudyModal';
import { CertificateGallery } from './components/certificates/CertificateGallery';
import { CommunityAndNowSection } from './sections/CommunityAndNowSection';
import { ContactSection, type InquiryType } from './components/contact/ContactSection';
import { RCCompanion } from './components/assistant/RCCompanion';
import { CommandPalette } from './components/ui/CommandPalette';
import { RCMonogram } from './components/ui/RCMonogram';
import { PROFILE } from './data/profile';

const TRACKED_SECTIONS = [
  'home',
  'about',
  'journey',
  'education',
  'skills',
  'experience',
  'projects',
  'achievements',
  'contact',
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(TRACKED_SECTIONS);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeCertificateId, setActiveCertificateId] = useState<string | null>(null);
  const [presetInquiry, setPresetInquiry] = useState<InquiryType | undefined>(undefined);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleStartFreelanceInquiry = () => {
    setPresetInquiry('Freelance project');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Short 1.2s circuit intro (auto-skipped for returning visitors & reduced motion) */}
      <CinematicLoader />

      {/* Floating Navigation, Vertical Social Sidebar & Scroll Progress */}
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <JourneyTimeline
          onOpenProject={(id) => setActiveProjectId(id)}
          onOpenCertificate={(certId) => setActiveCertificateId(certId)}
        />
        <EducationSection />
        <SkillsExplorer onOpenProject={(id) => setActiveProjectId(id)} />
        <ExperienceSection />
        <RvcShowcase />
        <AeroPulseShowcase onOpenCertificate={(certId) => setActiveCertificateId(certId)} />
        <FeaturedProjectsCarousel onOpenProject={(id) => setActiveProjectId(id)} />
        <ProjectArchive onOpenProject={(id) => setActiveProjectId(id)} />
        <CertificateGallery
          externalCertId={activeCertificateId}
          onClearExternalCert={() => setActiveCertificateId(null)}
        />
        <CommunityAndNowSection onStartFreelanceInquiry={handleStartFreelanceInquiry} />
        <ContactSection presetInquiry={presetInquiry} />
      </main>

      {/* Minimal Premium Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <RCMonogram size={36} className="shrink-0" />
              <div>
                <div className="font-display text-base font-bold text-[var(--text-primary)]">
                  RC. — Designed around curiosity. Built with engineering.
                </div>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  From the first line of HTML to the next big idea.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                aria-label="Email"
                className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="rounded-md border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 font-mono text-[11px] text-[var(--text-muted)] sm:flex-row">
            <span>© {new Date().getFullYear()} Ritesh Chaturvedi. All rights reserved.</span>
            <span>Ambikapur, Chhattisgarh, India · B.Tech CSE 2026</span>
          </div>
        </div>
      </footer>

      {/* Case Study Overlay Modal */}
      <ProjectCaseStudyModal
        projectId={activeProjectId}
        onClose={() => setActiveProjectId(null)}
      />

      {/* Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProject={(id) => setActiveProjectId(id)}
        onOpenCertificate={(certId) => setActiveCertificateId(certId)}
      />

      {/* Floating Robotic Portfolio Assistant */}
      <RCCompanion />
    </div>
  );
}
