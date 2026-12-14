import React, { useState } from 'react';
import { motion } from 'motion/react';
import type { JourneyChapter } from '../../data/journey';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

interface TimelineVisualProps {
  chapter: JourneyChapter;
  onOpenCertificate?: (certId: string) => void;
  onJumpToSection?: (sectionId: string) => void;
}

export const TimelineVisual: React.FC<TimelineVisualProps> = ({
  chapter,
  onOpenCertificate,
  onJumpToSection,
}) => {
  const reduced = usePrefersReducedMotion();
  const [htmlView, setHtmlView] = useState<'rendered' | 'code'>('rendered');
  const [constellationTab, setConstellationTab] = useState<'code' | 'cs' | 'systems' | 'creative'>('code');

  switch (chapter.visualType) {
    case 'html-reconstruction':
      return (
        <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
          {/* Classic browser bar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">index.html — Visual reconstruction</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setHtmlView('code')}
                className={`rounded px-2 py-0.5 cursor-pointer ${
                  htmlView === 'code'
                    ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                HTML
              </button>
              <button
                type="button"
                onClick={() => setHtmlView('rendered')}
                className={`rounded px-2 py-0.5 cursor-pointer ${
                  htmlView === 'rendered'
                    ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Preview
              </button>
            </div>
          </div>

          <div className="p-4">
            {htmlView === 'code' ? (
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<!DOCTYPE html>
<html>
  <head><title>Seven Wonders of the World</title></head>
  <body>
    <h1>Seven Wonders of the World</h1>
    <ol>
      <li>Taj Mahal — India</li>
      <li>Great Wall of China</li>
      <li>Petra · Colosseum · Machu Picchu</li>
      <li>Chichen Itza · Christ the Redeemer</li>
    </ol>
  </body>
</html>`}
              </pre>
            ) : (
              <div className="space-y-2.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="font-display text-base font-bold text-[var(--text-primary)]">
                  Seven Wonders of the World
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Montfort School · Spectrum 2018 Exhibition · Pure HTML
                </p>
                <div className="grid grid-cols-2 gap-1.5 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>01. Taj Mahal</span>
                  <span>02. Great Wall</span>
                  <span>03. Petra</span>
                  <span>04. Colosseum</span>
                  <span>05. Machu Picchu</span>
                  <span>06. Chichen Itza</span>
                </div>
              </div>
            )}
            <p className="mt-2.5 font-mono text-[10px] text-[var(--text-muted)]">
              Illustrative visual reconstruction (original 2018 school files not archived).
            </p>
          </div>
        </div>
      );

    case 'constellation': {
      const clusters: Record<string, { label: string; items: string[] }> = {
        code: {
          label: 'Programming',
          items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'HTML5', 'CSS3', 'Batch Scripting'],
        },
        cs: {
          label: 'Core CS',
          items: ['Data Structures', 'OOP', 'OS', 'DBMS', 'Computer Architecture', 'Microprocessors', 'Networking', 'Cloud Basics'],
        },
        systems: {
          label: 'Systems & Hardware',
          items: ['Linux', 'BIOS', 'PC Troubleshooting', 'Digital Electronics', 'Cybersecurity Basics', 'Ethical Hacking Fundamentals'],
        },
        creative: {
          label: 'Creative & Media',
          items: ['Adobe Photoshop', 'Photo Editing', 'Video Editing', 'Animation', 'Multimedia Technology'],
        },
      };
      return (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <span className="font-mono text-[11px] text-[var(--accent)]">
              Self-Directed Knowledge Constellation
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              Exploratory &amp; Academic Scope
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {Object.entries(clusters).map(([key, c]) => (
              <button
                key={key}
                type="button"
                onClick={() => setConstellationTab(key as typeof constellationTab)}
                className={`rounded px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  constellationTab === key
                    ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-xs text-[var(--text-primary)]">
            {clusters[constellationTab].items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2"
              >
                <span className="text-[var(--accent)]">·</span>
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'iot-circuit':
      return (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
          <div className="font-mono text-[11px] text-[var(--accent)]">
            Microcontroller → Sensor → Software Pipeline
          </div>
          <svg viewBox="0 0 360 120" className="mt-3 w-full" fill="none" aria-label="IoT Circuit Flow">
            <rect x="10" y="34" width="84" height="52" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" strokeWidth="1.2" />
            <text x="52" y="57" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[10px]">Sensors</text>
            <text x="52" y="72" textAnchor="middle" className="fill-[var(--text-muted)] font-mono text-[8px]">Temp · IR · Gas</text>

            <rect x="138" y="34" width="84" height="52" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" strokeWidth="1.4" />
            <text x="180" y="57" textAnchor="middle" className="fill-[var(--accent)] font-mono text-[10px]">Arduino / MCU</text>
            <text x="180" y="72" textAnchor="middle" className="fill-[var(--text-muted)] font-mono text-[8px]">Logic &amp; ADC</text>

            <rect x="266" y="34" width="84" height="52" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" strokeWidth="1.2" />
            <text x="308" y="57" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[10px]">Software UI</text>
            <text x="308" y="72" textAnchor="middle" className="fill-[var(--text-muted)] font-mono text-[8px]">Tinkercad / Serial</text>

            <path d="M94 60H138M222 60H266" className="stroke-[var(--accent)]" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="116" cy="60" r="3" className="fill-[var(--accent)]" />
            <circle cx="244" cy="60" r="3" className="fill-[var(--accent)]" />
          </svg>
          {chapter.certificateId && onOpenCertificate && (
            <button
              type="button"
              onClick={() => onOpenCertificate(chapter.certificateId!)}
              className="mt-2 font-mono text-[11px] text-[var(--accent)] hover:underline cursor-pointer"
            >
              Inspect CSVTU IoT Certificate (Grade B+) →
            </button>
          )}
        </div>
      );

    case 'exploded-hardware':
      return (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-[var(--accent)]">Exploded Prototype Stack</span>
            <span className="text-[var(--text-muted)]">BIT AICTE IDEA Lab</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              { layer: '04', name: '3D-Printed / Laser-Cut Enclosure', spec: 'AutoCAD · G-Code / M-Code' },
              { layer: '03', name: 'Sensor Array Module', spec: 'Calibration · Analog & Digital Inputs' },
              { layer: '02', name: 'ESP32 / ESP8266 Microcontroller', spec: 'Wi-Fi Telemetry · Embedded C' },
              { layer: '01', name: 'Custom Fabricated PCB', spec: 'Schematic → Etching → Soldering' },
            ].map((item, i) => (
              <motion.div
                key={item.layer}
                initial={reduced ? false : { x: -8, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs"
              >
                <span className="text-[var(--text-primary)]">
                  <span className="mr-2 text-[var(--accent)]">{item.layer}</span>
                  {item.name}
                </span>
                <span className="hidden sm:inline text-[10px] text-[var(--text-muted)]">{item.spec}</span>
              </motion.div>
            ))}
          </div>
          {chapter.certificateId && onOpenCertificate && (
            <button
              type="button"
              onClick={() => onOpenCertificate(chapter.certificateId!)}
              className="mt-3 font-mono text-[11px] text-[var(--accent)] hover:underline cursor-pointer"
            >
              Inspect IDEA Lab Internship Certificate →
            </button>
          )}
        </div>
      );

    case 'hand-canvas':
      return (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-[var(--accent)]">MediaPipe 21-Landmark Air Canvas</span>
            <span className="text-[var(--text-muted)]">Illustrative Animation</span>
          </div>
          <svg viewBox="0 0 360 130" className="mt-3 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)]" fill="none">
            {/* Animated drawing path */}
            <motion.path
              d="M42 86 C86 24, 134 26, 168 68 C202 108, 250 100, 314 38"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0.2 }}
              animate={reduced ? undefined : { pathLength: [0.15, 1, 0.15] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Minimal hand skeleton landmarks */}
            <g className="stroke-[var(--text-secondary)]" strokeWidth="1.2">
              <path d="M294 96L302 68L314 38" />
              <path d="M294 96L318 76L332 58" />
              <path d="M294 96L282 76" />
            </g>
            {[
              [294, 96],
              [302, 68],
              [314, 38],
              [318, 76],
              [332, 58],
              [282, 76],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx === 2 ? 4 : 2.5}
                className={idx === 2 ? 'fill-[var(--accent)]' : 'fill-[var(--text-primary)]'}
              />
            ))}
            <text x="16" y="22" className="fill-[var(--text-muted)] font-mono text-[9px]">
              INDEX TIP TRACKING · VIRTUAL STROKE
            </text>
          </svg>
        </div>
      );

    case 'sih-flagship':
      return (
        <div className="overflow-hidden rounded-lg border border-[var(--accent)]/40 bg-[var(--bg-primary)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src="./images/events/sih-memorabilia.jpg"
              alt="Smart India Hackathon 2024 Hardware Edition Grand Finale plaque, certificate, and participant badge"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5">
              <div className="font-mono text-[11px] text-[#39F58A]">
                SIH 2024 Hardware Grand Finale · Team Soul
              </div>
              <div className="text-xs text-[#F2F5F3]">
                Sensors → ESP32 → MySQL → Web Dashboard → ML Alerts
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 font-mono text-[11px]">
            {onJumpToSection && (
              <button
                type="button"
                onClick={() => onJumpToSection('flagship-aeropulse')}
                className="font-semibold text-[var(--accent)] hover:underline cursor-pointer"
              >
                Open AeroPulse Telemetry Demo →
              </button>
            )}
            {chapter.certificateId && onOpenCertificate && (
              <button
                type="button"
                onClick={() => onOpenCertificate(chapter.certificateId!)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                View SIH Certificate
              </button>
            )}
          </div>
        </div>
      );

    case 'rvc-saas':
      return (
        <div className="rounded-lg border border-[var(--accent)]/40 bg-[var(--bg-primary)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-[var(--accent)]">RVC Multi-Tenant Platform</span>
            <span className="text-[var(--text-muted)]">Solo-Built · Live Beta</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--accent)]">Customer</div>
              <div className="mt-1 text-[var(--text-secondary)]">QR Table Order</div>
            </div>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--accent)]">Workspace</div>
              <div className="mt-1 text-[var(--text-secondary)]">Live KDS &amp; GST</div>
            </div>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--accent)]">Super-Admin</div>
              <div className="mt-1 text-[var(--text-secondary)]">Tenant Control</div>
            </div>
          </div>
          {onJumpToSection && (
            <button
              type="button"
              onClick={() => onJumpToSection('flagship-rvc')}
              className="mt-3 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
            >
              Launch Interactive RVC Product Walkthrough →
            </button>
          )}
        </div>
      );

    case 'future-circuit':
      return (
        <div className="rounded-lg border border-[var(--accent)]/50 bg-[var(--bg-primary)] p-5">
          <svg viewBox="0 0 360 64" className="w-full" fill="none" aria-hidden="true">
            <path
              d="M8 32H90L114 14H190L214 32H344"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="90" cy="32" r="4" fill="var(--accent)" />
            <circle cx="190" cy="14" r="4" fill="var(--accent-secondary)" />
            <circle cx="344" cy="32" r="5" fill="var(--accent)" />
          </svg>
          <p className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
            “The technologies will change. The curiosity won’t.”
          </p>
        </div>
      );

    default:
      return (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
          <div className="font-mono text-[11px] text-[var(--text-muted)]">
            Chapter {chapter.chapterNumber} · Key Stack &amp; Focus
          </div>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-[var(--text-primary)]">
            {chapter.technologies.map((tech, idx) => (
              <span key={tech}>
                {tech}
                {idx < chapter.technologies.length - 1 && (
                  <span className="ml-3 text-[var(--border-strong)]">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      );
  }
};
