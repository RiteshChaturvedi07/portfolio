import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, Award } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

type SimScenario = 'normal' | 'vibration' | 'temperature';

interface TelemetryReading {
  rpm: number;
  vibration: number;
  temp: number;
  humidity: number;
  gas: number;
  sound: number;
  irFire: 'Clear' | 'Elevated Thermal';
  mlPrediction: string;
  alert: string | null;
}

const SCENARIO_BASELINES: Record<SimScenario, TelemetryReading> = {
  normal: {
    rpm: 1420,
    vibration: 1.8,
    temp: 38.4,
    humidity: 54,
    gas: 185,
    sound: 68,
    irFire: 'Clear',
    mlPrediction: 'Healthy — Routine maintenance window',
    alert: null,
  },
  vibration: {
    rpm: 1185,
    vibration: 8.9,
    temp: 46.2,
    humidity: 55,
    gas: 198,
    sound: 86,
    irFire: 'Clear',
    mlPrediction: 'Bearing / Blade Imbalance Risk (Simulated)',
    alert: 'SIMULATED ALERT: Abnormal vibration threshold exceeded (> 6.5 mm/s). Inspect tunnel booster fan assembly.',
  },
  temperature: {
    rpm: 1340,
    vibration: 3.4,
    temp: 74.8,
    humidity: 42,
    gas: 342,
    sound: 75,
    irFire: 'Elevated Thermal',
    mlPrediction: 'Thermal Overload Risk (Simulated)',
    alert: 'SIMULATED ALERT: Elevated motor housing temperature (> 65°C) & gas spike detected. Trigger preventive check.',
  },
};

interface AeroPulseShowcaseProps {
  onOpenCertificate: (certId: string) => void;
}

export const AeroPulseShowcase: React.FC<AeroPulseShowcaseProps> = ({ onOpenCertificate }) => {
  const reduced = usePrefersReducedMotion();
  const [scenario, setScenario] = useState<SimScenario>('normal');
  const [reading, setReading] = useState<TelemetryReading>(SCENARIO_BASELINES.normal);
  const [tickCount, setTickCount] = useState(1);

  useEffect(() => {
    setReading(SCENARIO_BASELINES[scenario]);
    if (reduced) return;

    const interval = window.setInterval(() => {
      const base = SCENARIO_BASELINES[scenario];
      setTickCount((c) => c + 1);
      setReading({
        ...base,
        rpm: Math.round(base.rpm + (Math.random() - 0.5) * 28),
        vibration: Number((base.vibration + (Math.random() - 0.5) * 0.4).toFixed(1)),
        temp: Number((base.temp + (Math.random() - 0.5) * 1.1).toFixed(1)),
        humidity: Math.round(base.humidity + (Math.random() - 0.5) * 2),
        gas: Math.round(base.gas + (Math.random() - 0.5) * 14),
        sound: Math.round(base.sound + (Math.random() - 0.5) * 3),
      });
    }, 2400);

    return () => window.clearInterval(interval);
  }, [scenario, reduced]);

  const isAlert = scenario !== 'normal';
  const spinDuration = scenario === 'vibration' ? '2.2s' : '1.15s';

  return (
    <section id="flagship-aeropulse" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 font-mono text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--accent)]">Flagship Case Study 02</span>
              <span aria-hidden="true">·</span>
              <span>SIH 2024 Hardware Grand Finalist</span>
              <span aria-hidden="true">·</span>
              <span>Team Soul · PS ID SIH1583</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              AeroPulse — Intelligent Monitoring for{' '}
              <span className="text-[var(--accent)]">Metro Infrastructure.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Condition-based monitoring and maintenance prototype for Delhi Metro Rail Corporation (DMRC / Ministry of Housing &amp; Urban Affairs) tunnel booster fans—presented at the Smart India Hackathon 2024 National Grand Finale at MIT-ADT University, Pune (11–15 Dec 2024).
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCertificate('sih-2024')}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--accent)]/60 bg-[var(--accent)]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#050807] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Award className="h-4 w-4" />
            <span>View SIH 2024 Certificate</span>
          </button>
        </div>

        {/* Simulated Telemetry Console */}
        <div className="mt-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${isAlert ? 'bg-amber-400' : 'bg-[var(--accent)]'}`}
                />
                <span className="font-semibold text-[var(--text-primary)]">
                  Simulated Tunnel Fan Telemetry Console
                </span>
                <span className="text-[var(--text-muted)]">· Refresh ~2.4s (Packet #{tickCount})</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                Interactive demonstration using local simulated sensor data — not connected to live metro equipment.
              </p>
            </div>

            {/* Scenario Switcher */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'normal' as SimScenario, label: 'Normal Operation' },
                { id: 'vibration' as SimScenario, label: 'Abnormal Vibration' },
                { id: 'temperature' as SimScenario, label: 'Elevated Temperature' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setScenario(mode.id)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap cursor-pointer ${
                    scenario === mode.id
                      ? mode.id === 'normal'
                        ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                        : 'bg-amber-400 text-[#050807] font-semibold'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Alert Banner */}
          {reading.alert ? (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-lg border border-amber-400/50 bg-amber-400/10 p-3.5 text-xs text-amber-200 dark:text-amber-200 text-amber-900"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span className="font-medium text-[var(--text-primary)]">{reading.alert}</span>
            </div>
          ) : (
            <div
              role="status"
              className="mt-5 flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>All 7 simulated sensor channels operating within nominal parameters.</span>
            </div>
          )}

          {/* Fan Visual + 7 Sensor Telemetry Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Animated Industrial Booster Fan */}
            <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 lg:col-span-4">
              <div className="relative flex h-44 w-44 items-center justify-center">
                <svg
                  viewBox="0 0 180 180"
                  className="h-full w-full"
                  fill="none"
                  aria-label="Simulated Metro Tunnel Booster Fan"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="82"
                    className={isAlert ? 'stroke-amber-400/70' : 'stroke-[var(--accent)]/50'}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <circle cx="90" cy="90" r="68" className="stroke-[var(--border-strong)]" strokeWidth="3" />
                  <g
                    style={{
                      transformOrigin: '90px 90px',
                      animation: reduced ? 'none' : `fan-spin ${spinDuration} linear infinite`,
                    }}
                  >
                    {[0, 60, 120, 180, 240, 300].map((angle) => (
                      <path
                        key={angle}
                        d="M90 90 L82 32 C90 26 98 28 104 36 Z"
                        transform={`rotate(${angle} 90 90)`}
                        className={
                          isAlert
                            ? 'fill-amber-400/30 stroke-amber-400'
                            : 'fill-[var(--accent)]/25 stroke-[var(--accent)]'
                        }
                        strokeWidth="1.2"
                      />
                    ))}
                    <circle cx="90" cy="90" r="14" className="fill-[var(--bg-surface)] stroke-[var(--text-primary)]" strokeWidth="2" />
                  </g>
                </svg>
              </div>
              <div className="mt-4 text-center font-mono">
                <div className="text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  {reading.rpm} <span className="text-xs font-normal text-[var(--text-muted)]">RPM</span>
                </div>
                <div className="mt-1 text-[11px] text-[var(--accent)]">{reading.mlPrediction}</div>
              </div>
            </div>

            {/* Telemetry Metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
              {[
                { label: 'Vibration', value: `${reading.vibration} mm/s`, warn: scenario === 'vibration' },
                { label: 'Temperature', value: `${reading.temp} °C`, warn: scenario === 'temperature' },
                { label: 'Humidity', value: `${reading.humidity}% RH`, warn: false },
                { label: 'Gas Sensor', value: `${reading.gas} ppm`, warn: scenario === 'temperature' },
                { label: 'Acoustic Sound', value: `${reading.sound} dB`, warn: scenario === 'vibration' },
                { label: 'IR / Fire Status', value: reading.irFire, warn: scenario === 'temperature' },
              ].map((m) => (
                <div
                  key={m.label}
                  className={`flex flex-col justify-between rounded-lg border p-4 ${
                    m.warn
                      ? 'border-amber-400/60 bg-amber-400/10'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{m.label}</span>
                  <span
                    className={`mt-3 font-mono text-lg sm:text-xl font-bold tabular-nums ${
                      m.warn ? 'text-amber-400' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {m.value}
                  </span>
                  <span className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                    {m.warn ? 'Warning (Simulated)' : 'Nominal'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* System Data Flow Pipeline */}
          <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
            <div className="font-mono text-xs text-[var(--accent)]">
              End-to-End Hardware &amp; Software Architecture
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {[
                { step: '01', name: '7 Sensors', owner: 'Ritesh' },
                { step: '02', name: 'ESP32 Mesh', owner: 'Ritesh' },
                { step: '03', name: 'Gateway / PHP', owner: 'Ritesh' },
                { step: '04', name: 'MySQL DB', owner: 'Ritesh' },
                { step: '05', name: 'Live Dashboard', owner: 'Ritesh' },
                { step: '06', name: 'ML Model', owner: 'Teammates (Integrated by Ritesh)' },
                { step: '07', name: 'Hazard Alerts', owner: 'Ritesh' },
              ].map((node) => (
                <div
                  key={node.step}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 font-mono"
                >
                  <div className="text-[10px] text-[var(--accent)]">{node.step}</div>
                  <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">{node.name}</div>
                  <div className="mt-1 text-[10px] leading-snug text-[var(--text-muted)]">{node.owner}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Individual Contribution vs Team Attribution + Real Appreciation Photo */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
              <Cpu className="h-4 w-4" />
              <span>Clear Contribution Attribution — Team Soul</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>• Calibrated and integrated RPM, vibration, sound, gas, IR/fire, temperature, and humidity sensors.</li>
              <li>• Built inter-device ESP32 networking to transmit live sensor telemetry to a central server.</li>
              <li>• Implemented PHP server ingestion, MySQL telemetry tables, and the 2–3s auto-refreshing dashboard with hazard alerts.</li>
              <li>• Integrated the machine learning fault-prediction model (developed by teammates) directly into the web portal.</li>
            </ul>
            <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
              Outcome: National Grand Finalist prototype presented at MIT-ADT University, Pune. Not claimed as national winner or commercial DMRC deployment.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-5">
            <div className="relative h-full min-h-[220px]">
              <img
                src="./images/events/bit-appreciation.jpg"
                alt="Bhilai Institute of Technology Durg trophy and letter of appreciation for Smart India Hackathon 2024 participation"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
                <p className="font-mono text-[11px] text-[#39F58A]">BIT Durg Recognition · Dec 2024</p>
                <p className="text-xs text-[#F2F5F3]">
                  Institutional memento &amp; Letter of Appreciation for SIH 2024 Grand Finale
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
