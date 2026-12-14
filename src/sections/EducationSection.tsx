import React, { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const EducationSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="education" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[var(--accent)]">03. Academic Record</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Foundations in Computer Science
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
            Formal computer science engineering backed by six years of self-directed experimentation, lab fabrication, and shipped software.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROFILE.education.map((edu) => {
            const isOpen = expandedId === edu.id;
            return (
              <article
                key={edu.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <span>{edu.period}</span>
                    <span className="font-semibold text-[var(--accent)] tabular-nums">{edu.result}</span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                        {edu.degree} — {edu.field}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {edu.institution}
                      </p>
                      {edu.university && (
                        <p className="text-xs text-[var(--text-muted)]">{edu.university}</p>
                      )}
                      <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                        {edu.location}
                        {edu.distinction ? ` · ${edu.distinction}` : ''}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {edu.summary}
                  </p>
                </div>

                {/* Expandable Curriculum Details */}
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : edu.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? 'Hide curriculum coursework'
                        : `Inspect curriculum foundations (${edu.coursework.length} subjects)`}
                    </span>
                    {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  {isOpen && (
                    <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                      {edu.coursework.map((subject) => (
                        <div key={subject} className="flex items-center gap-2">
                          <span aria-hidden="true" className="text-[var(--accent)]">
                            ·
                          </span>
                          <span>{subject}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
