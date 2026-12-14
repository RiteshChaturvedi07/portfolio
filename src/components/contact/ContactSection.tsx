import React, { useEffect, useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  FileDown,
  Phone,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { HolographicGlobe } from './HolographicGlobe';

export type InquiryType =
  | 'Job opportunity'
  | 'Freelance project'
  | 'Startup collaboration'
  | 'General inquiry';

interface ContactSectionProps {
  presetInquiry?: InquiryType;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ presetInquiry }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>(presetInquiry || 'Job opportunity');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [draftPrepared, setDraftPrepared] = useState(false);

  useEffect(() => {
    if (presetInquiry) {
      setInquiryType(presetInquiry);
    }
  }, [presetInquiry]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildFormattedBody = () =>
    `Hi Ritesh,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message.trim()}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message before continuing.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`[Portfolio · ${inquiryType}] from ${name.trim()}`);
    const body = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
  };

  const copyInquiryMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBody());
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Finale Headline, Globe & Direct Contact Channels */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[var(--accent)]">13. Contact</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] tracking-tight text-[var(--text-primary)]">
              Let’s build something that{' '}
              <span className="text-[var(--accent)]">matters.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              I’m open to software engineering opportunities, startup collaborations, freelance projects, and conversations about building meaningful technology.
            </p>

            {/* Interactive Holographic Globe */}
            <div className="mt-8">
              <HolographicGlobe />
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 rounded p-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              {PROFILE.contact.showPhoneNumber && (
                <a
                  href={`tel:${PROFILE.contact.phone}`}
                  className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="font-mono tabular-nums">{PROFILE.contact.phone}</span>
                </a>
              )}

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>GitHub (@RiteshChaturvedi07)</span>
              </a>

              <a
                href={`https://wa.me/${PROFILE.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>WhatsApp Direct</span>
              </a>

              <a
                href={PROFILE.contact.resumePath}
                download="Ritesh_Chaturvedi_Resume.pdf"
                className="flex items-center gap-2.5 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-4 py-3 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#050807] transition-colors"
              >
                <FileDown className="h-4 w-4 shrink-0" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form with Honest Email-Client Fallback */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-6">
            <div className="font-mono text-xs text-[var(--accent)]">Send a Message</div>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
              Direct Email Composer
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              This portfolio is statically hosted without a backend form relay—submitting validates your message and opens a pre-addressed email in your mail client (or lets you copy the formatted inquiry directly).
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  required
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  required
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <span className="block font-mono text-xs text-[var(--text-secondary)]">
                  Inquiry Type
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      'Job opportunity',
                      'Freelance project',
                      'Startup collaboration',
                      'General inquiry',
                    ] as InquiryType[]
                  ).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`rounded-md border px-3 py-2 text-left font-mono text-xs transition-colors cursor-pointer ${
                        inquiryType === type
                          ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--accent)] font-semibold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the role, project scope, timeline, or idea you'd like to discuss..."
                  required
                  className="mt-1.5 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="font-mono text-xs text-amber-400">
                  {error}
                </p>
              )}

              {draftPrepared && (
                <div
                  role="status"
                  className="rounded-md border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-3 text-xs text-[var(--text-primary)]"
                >
                  Email draft launched for <strong>{PROFILE.contact.email}</strong>. If your browser didn’t open a mail app, use “Copy Formatted Inquiry” below and paste it into your email client.
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[#050807] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={copyInquiryMessage}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {copiedDraft ? <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedDraft ? 'Copied Inquiry' : 'Copy Formatted Inquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
