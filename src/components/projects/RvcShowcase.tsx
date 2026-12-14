import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Github,
  QrCode,
  ChefHat,
  ShieldCheck,
  Building2,
  Layers,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

type RvcStage = 'onboarding' | 'customer' | 'workspace' | 'superadmin' | 'architecture';
type OrderStatus = 'Placed' | 'Cooking' | 'Ready' | 'Served' | 'Settled';

const ORDER_STATES: OrderStatus[] = ['Placed', 'Cooking', 'Ready', 'Served', 'Settled'];

const RVC_TABS: { id: RvcStage; step: string; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'onboarding', step: '01', label: 'Onboarding', Icon: Building2 },
  { id: 'customer', step: '02', label: 'QR Ordering & KDS', Icon: QrCode },
  { id: 'workspace', step: '03', label: 'Restaurant Workspace', Icon: ChefHat },
  { id: 'superadmin', step: '04', label: 'Super-Admin Console', Icon: ShieldCheck },
  { id: 'architecture', step: '05', label: 'Architecture & Roadmap', Icon: Layers },
];

export const RvcShowcase: React.FC = () => {
  const [stage, setStage] = useState<RvcStage>('customer');
  const [onboardingStep, setOnboardingStep] = useState<1 | 2 | 3>(1);
  const [orderStatusIdx, setOrderStatusIdx] = useState(0);
  const [cartItems, setCartItems] = useState([
    { name: 'Paneer Tikka Platter', qty: 1, price: 240 },
    { name: 'Garlic Butter Naan', qty: 2, price: 110 },
  ]);
  const [waiterCalled, setWaiterCalled] = useState(false);

  const currentStatus = ORDER_STATES[orderStatusIdx];

  const advanceOrder = () => {
    setOrderStatusIdx((prev) => (prev < ORDER_STATES.length - 1 ? prev + 1 : 0));
  };

  const addDemoDish = () => {
    setCartItems((prev) => {
      if (prev.some((i) => i.name === 'Masala Chai')) return prev;
      return [...prev, { name: 'Masala Chai', qty: 2, price: 60 }];
    });
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section id="flagship-rvc" className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Flagship Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 font-mono text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--accent)]">Flagship Case Study 01</span>
              <span aria-hidden="true">·</span>
              <span>Solo-Built · 2026</span>
              <span aria-hidden="true">·</span>
              <span>Deployed Live Beta</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              One platform. Many businesses.{' '}
              <span className="text-[var(--accent)]">Built from the ground up.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                RVC — Multi-Tenant Business Software Platform.
              </strong>{' '}
              Independently designed, architected, tested with Vitest &amp; Playwright, and deployed on Netlify to give small businesses in Tier-2 and Tier-3 cities accessible, industry-specific software starting with Restaurant OS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE.contact.rvcLive}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[#050807] transition-opacity hover:opacity-95 whitespace-nowrap"
            >
              <span>Launch Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.contact.rvcSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Interactive Stage Switcher */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2" role="tablist">
          {RVC_TABS.map(({ id, step, label, Icon }) => {
            const active = stage === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setStage(id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)] font-semibold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  {step}. {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Product Storytelling Canvas */}
        <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 font-mono text-[11px]">
            <span className="text-[var(--text-secondary)]">
              Interactive Product Walkthrough — Illustrative local simulation (not connected to live restaurant data)
            </span>
            <span className="text-[var(--accent)]">Next.js · TypeScript · Supabase · PostgreSQL</span>
          </div>

          <AnimatePresence mode="wait">
            {stage === 'onboarding' && (
              <motion.div
                key="onboarding"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-5">
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    3-Step Multi-Tenant Onboarding
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Each business signs up once, selects its vertical, configures owner details, chooses a plan, and immediately receives an isolated operational workspace.
                  </p>
                  <div className="space-y-2 pt-2">
                    {[
                      { s: 1 as const, t: 'Step 1 · Choose Business Vertical', d: 'Restaurant OS live today; future verticals planned.' },
                      { s: 2 as const, t: 'Step 2 · Business & Owner Details', d: 'Provision tenant slug, GST info, and owner auth.' },
                      { s: 3 as const, t: 'Step 3 · Choose Subscription Plan', d: 'Activate workspace with UPI verification support.' },
                    ].map((item) => (
                      <button
                        key={item.s}
                        type="button"
                        onClick={() => setOnboardingStep(item.s)}
                        className={`w-full rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                          onboardingStep === item.s
                            ? 'border-[var(--accent)] bg-[var(--bg-primary)]'
                            : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="font-mono text-xs font-semibold text-[var(--accent)]">{item.t}</div>
                        <div className="mt-1 text-xs text-[var(--text-secondary)]">{item.d}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 lg:col-span-7">
                  <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                    <span>Simulated Onboarding Flow</span>
                    <span className="tabular-nums text-[var(--accent)]">Step {onboardingStep} of 3</span>
                  </div>

                  {onboardingStep === 1 && (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-[var(--accent)] bg-[var(--bg-surface)] p-4">
                        <div className="font-mono text-[10px] text-[var(--accent)]">Implemented Vertical</div>
                        <div className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                          Restaurant OS
                        </div>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          QR Ordering, Kitchen Display, GST Billing, Menu Builder, Tables &amp; Staff.
                        </p>
                      </div>
                      {['Gym Management', 'School Management', 'Property & Landlord'].map((future) => (
                        <div
                          key={future}
                          className="rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 p-4 opacity-75"
                        >
                          <div className="font-mono text-[10px] text-[var(--text-muted)]">Planned Roadmap</div>
                          <div className="mt-1 font-display text-base font-semibold text-[var(--text-secondary)]">
                            {future}
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">Future RVC ecosystem vertical</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {onboardingStep === 2 && (
                    <div className="mt-5 space-y-3 font-mono text-xs">
                      <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                        <div className="text-[10px] text-[var(--text-muted)]">Workspace Name (Demo)</div>
                        <div className="mt-1 text-[var(--text-primary)]">Spice Courtyard Bistro</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                          <div className="text-[10px] text-[var(--text-muted)]">Tenant Identifier</div>
                          <div className="mt-1 text-[var(--accent)]">/t/spice-courtyard</div>
                        </div>
                        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                          <div className="text-[10px] text-[var(--text-muted)]">Tables Provisioned</div>
                          <div className="mt-1 text-[var(--text-primary)]">12 QR Stand Cards</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {onboardingStep === 3 && (
                    <div className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-[var(--accent)] bg-[var(--bg-surface)] p-4">
                          <div className="font-display text-base font-bold text-[var(--text-primary)]">
                            Standard Workspace Plan
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">
                            Full Restaurant OS modules + real-time KDS + printable QR table stands + UPI verification queue.
                          </p>
                        </div>
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                          <div className="font-display text-base font-bold text-[var(--text-primary)]">
                            Multi-Branch / Custom
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">
                            Configurable tenant limits, analytics exports, and super-admin subscription management.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {stage === 'customer' && (
              <motion.div
                key="customer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                {/* Left: Customer QR Table App Simulation */}
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <div className="font-mono text-[10px] text-[var(--accent)]">
                        Customer QR View · Table 04
                      </div>
                      <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                        Live Order &amp; Table Controls
                      </div>
                    </div>
                    <QrCode className="h-5 w-5 text-[var(--accent)]" />
                  </div>

                  <div className="mt-4 space-y-2">
                    {cartItems.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between border-b border-[var(--border-subtle)]/60 py-2 text-xs"
                      >
                        <span className="text-[var(--text-primary)]">
                          {item.qty}× {item.name}
                        </span>
                        <span className="font-mono tabular-nums text-[var(--text-secondary)]">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      <span>Subtotal (+ GST calculated at billing)</span>
                      <span className="tabular-nums text-[var(--accent)]">₹{totalAmount}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={addDemoDish}
                      className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      + Add Demo Dish
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaiterCalled((v) => !v)}
                      className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      {waiterCalled ? 'Waiter Alerted ✓' : 'Call Waiter'}
                    </button>
                  </div>
                </div>

                {/* Right: Live Kitchen Display Sync Simulation */}
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <div className="font-mono text-[10px] text-[var(--accent)]">
                        Kitchen Display System (Supabase Realtime Flow)
                      </div>
                      <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                        Order Lifecycle Sync
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOrderStatusIdx(0)}
                      aria-label="Reset demo order state"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  </div>

                  {/* Lifecycle Stepper */}
                  <div className="mt-5 grid grid-cols-5 gap-1.5">
                    {ORDER_STATES.map((st, idx) => {
                      const reached = idx <= orderStatusIdx;
                      const current = idx === orderStatusIdx;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setOrderStatusIdx(idx)}
                          className={`rounded border px-2 py-2.5 text-center font-mono text-[10px] transition-colors cursor-pointer ${
                            current
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[#050807] font-bold'
                              : reached
                              ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
                    <div>
                      <span className="font-mono text-[var(--text-muted)]">Current Ticket State: </span>
                      <span className="font-semibold text-[var(--accent)]">{currentStatus}</span>
                    </div>
                    <button
                      type="button"
                      onClick={advanceOrder}
                      className="inline-flex items-center gap-1.5 rounded bg-[var(--accent)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#050807] cursor-pointer"
                    >
                      <span>
                        {orderStatusIdx < ORDER_STATES.length - 1
                          ? `Move to ${ORDER_STATES[orderStatusIdx + 1]}`
                          : 'Replay Flow'}
                      </span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {stage === 'workspace' && (
              <motion.div
                key="workspace"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  { title: 'Overview & Analytics', detail: 'Daily order summaries, operational overview, and finance snapshots.' },
                  { title: 'Live Kitchen Display', detail: 'Real-time order queue syncing Placed → Cooking → Ready states.' },
                  { title: 'Tables & Printable QR Cards', detail: 'Dynamic QR generation with ready-to-print table stand cards.' },
                  { title: 'Menu Builder + AI Scan', detail: 'Categories, dietary tags, multi-price variants, CSV bulk import & AI menu scan.' },
                  { title: 'GST Billing & Promos', detail: 'Structured GST invoicing, promo codes, and bill settlement flow.' },
                  { title: 'Inventory & Stock', detail: 'Ingredient/item stock tracking linked directly to menu availability.' },
                  { title: 'Customers & Reviews', detail: 'Customer profiles, dining history, and structured feedback logs.' },
                  { title: 'Staff & Role Workflows', detail: 'Dedicated staff access for kitchen, service, and workspace management.' },
                ].map((mod) => (
                  <div
                    key={mod.title}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
                  >
                    <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {mod.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {mod.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {stage === 'superadmin' && (
              <motion.div
                key="superadmin"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Platform Super-Admin Console
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Built to operate RVC as a multi-tenant SaaS ecosystem—giving platform operators full visibility and lifecycle controls across onboarded businesses.
                  </p>
                  <ul className="space-y-2 pt-2 text-xs text-[var(--text-secondary)]">
                    {[
                      'Tenant list with vertical, status, and plan filters',
                      'Tenant impersonation for support & troubleshooting',
                      'Freeze tenant & extend subscription controls',
                      'SaaS plan management & UPI payment verification queue',
                      'Auditable platform activity log with CSV export',
                    ].map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 lg:col-span-7">
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">
                    Illustrative Tenant Operations Table (Simulated Demo Data)
                  </div>
                  <table className="mt-3 w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                        <th className="pb-2 pr-3">Tenant</th>
                        <th className="pb-2 pr-3">Vertical</th>
                        <th className="pb-2 pr-3">Payment Queue</th>
                        <th className="pb-2">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]/60 text-[11px]">
                      <tr>
                        <td className="py-2.5 pr-3 text-[var(--text-primary)]">Demo Bistro</td>
                        <td className="py-2.5 pr-3 text-[var(--text-secondary)]">Restaurant OS</td>
                        <td className="py-2.5 pr-3 text-[var(--accent)]">UPI Verified</td>
                        <td className="py-2.5 text-[var(--text-muted)]">Impersonate · Extend</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[var(--text-primary)]">Urban Chai House</td>
                        <td className="py-2.5 pr-3 text-[var(--text-secondary)]">Restaurant OS</td>
                        <td className="py-2.5 pr-3 text-amber-400">Pending Review</td>
                        <td className="py-2.5 text-[var(--text-muted)]">Verify · Freeze</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 text-[var(--text-primary)]">Green Bowl Kitchen</td>
                        <td className="py-2.5 pr-3 text-[var(--text-secondary)]">Restaurant OS</td>
                        <td className="py-2.5 pr-3 text-[var(--accent)]">Active Plan</td>
                        <td className="py-2.5 text-[var(--text-muted)]">Audit CSV · Manage</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {stage === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-6">
                  <div className="font-mono text-xs text-[var(--accent)]">Engineering Scope &amp; Testing</div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Built with Next.js, React, TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Realtime), pnpm, and Netlify. Validated with automated Vitest unit tests, Playwright end-to-end customer-to-kitchen tests, and real-user testing prior to beta launch.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 font-mono text-xs">
                    <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                      <div className="text-[var(--accent)]">Vitest</div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">Unit &amp; logic validation</div>
                    </div>
                    <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                      <div className="text-[var(--accent)]">Playwright</div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">End-to-end flow tests</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-6">
                  <div className="font-mono text-xs text-[var(--accent)]">
                    Implemented vs. Future Roadmap Verticals
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between rounded border border-[var(--accent)]/50 bg-[var(--bg-primary)] px-3.5 py-2.5">
                      <span className="font-semibold text-[var(--text-primary)]">
                        Restaurant OS &amp; Multi-Tenant Core
                      </span>
                      <span className="font-mono text-[var(--accent)]">Implemented</span>
                    </div>
                    {[
                      'Property & Landlord Management',
                      'CRM for Agents & Supplier Ordering',
                      'Gym & School Management Modules',
                      'Custom Industry-Specific Business Software',
                    ].map((roadmapItem) => (
                      <div
                        key={roadmapItem}
                        className="flex items-center justify-between rounded border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3.5 py-2.5"
                      >
                        <span className="text-[var(--text-secondary)]">{roadmapItem}</span>
                        <span className="font-mono text-[10px] text-[var(--text-muted)]">
                          Roadmap Concept
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
