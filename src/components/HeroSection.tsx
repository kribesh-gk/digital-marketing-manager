import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { HERO_CHANNELS, KPI_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
}

const CHANNEL_ACCENT_CLASSES = {
  cobalt: {
    metricText: 'text-sky-300',
    metricBox: 'border border-blue-500/30 bg-blue-950/50',
    bar: 'bg-blue-500',
    tabActive: 'bg-blue-600 text-white shadow-sm',
  },
  emerald: {
    metricText: 'text-emerald-300',
    metricBox: 'border border-emerald-500/30 bg-emerald-950/50',
    bar: 'bg-emerald-500',
    tabActive: 'bg-emerald-600 text-white shadow-sm',
  },
  rose: {
    metricText: 'text-rose-300',
    metricBox: 'border border-rose-500/30 bg-rose-950/50',
    bar: 'bg-rose-500',
    tabActive: 'bg-rose-600 text-white shadow-sm',
  },
};

const KPI_BLOCK_STYLES = [
  'bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] text-white',
  'bg-gradient-to-br from-[#059669] to-[#065F46] text-white',
  'bg-gradient-to-br from-[#E11D48] to-[#9F1239] text-white',
  'bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-zinc-950',
];

const IMPACT_BARS = [
  { label: 'Organic Traffic Growth', pct: 60, value: '+60%', color: 'bg-blue-400' },
  { label: 'Client ROI Lift', pct: 50, value: '+50%', color: 'bg-rose-400' },
  { label: 'Website Conversion Lift', pct: 40, value: '+40%', color: 'bg-emerald-400' },
  { label: 'MROD Google Ads CVR', pct: 39, value: '19.4% (7.14K)', color: 'bg-amber-300' },
];

export function HeroSection({ onContactClick }: HeroSectionProps) {
  const [activeChannelId, setActiveChannelId] = useState(HERO_CHANNELS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeChannel =
    HERO_CHANNELS.find((channel) => channel.id === activeChannelId) ?? HERO_CHANNELS[0];
  const accentStyle = CHANNEL_ACCENT_CLASSES[activeChannel.accent];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1021] pt-12 pb-16 text-white sm:pt-16 sm:pb-20"
    >
      {/* Multi-Chromatic Atmospheric Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[560px] rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[380px] w-[420px] rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/3 h-[320px] w-[440px] rounded-full bg-rose-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Primary Action */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-amber-300">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="mx-2 text-indigo-400">
                  ·
                </span>
                <span className="text-slate-200">{PROFILE.experienceYears}</span>
                <span aria-hidden="true" className="mx-2 text-indigo-400">
                  ·
                </span>
                <span className="text-emerald-300">{PROFILE.availability}</span>
              </p>

              <h1
                className="font-display mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.95rem] lg:leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Brand, Content, Campaigns, Ecommerce &{' '}
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
                  Performance Marketing
                </span>{' '}
                Leader.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1021] cursor-pointer"
                >
                  <span>Discuss a Role or Project</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-950/60 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-indigo-300 hover:bg-indigo-900/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1021]"
                >
                  <span>View Case Studies</span>
                </a>
              </div>

              {/* Direct Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-indigo-900/70 pt-5 text-sm text-slate-300">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      <span className="text-emerald-300">Email copied ({PROFILE.email})</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                </a>

                <span className="text-slate-400">{PROFILE.licence}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Colorful Full-Funnel Performance Matrix */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-indigo-700/50 bg-[#121A36]/95 p-6 shadow-2xl sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-indigo-800/70 pb-4">
                  <span className="font-display text-sm font-semibold text-white">
                    Full-Funnel Growth Architecture
                  </span>
                  <span className="font-mono text-xs text-amber-300 tabular-nums">2012 – 2026</span>
                </div>

                {/* Interactive Segmented Control */}
                <div
                  role="tablist"
                  aria-label="Growth marketing disciplines"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-[#0B1021] p-1"
                >
                  {HERO_CHANNELS.map((channel) => {
                    const isActive = channel.id === activeChannel.id;
                    const tabTheme = CHANNEL_ACCENT_CLASSES[channel.accent].tabActive;
                    return (
                      <button
                        key={channel.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveChannelId(channel.id)}
                        className={`rounded-md px-2.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isActive ? tabTheme : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {channel.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <h2 className="font-display text-lg font-semibold tracking-tight text-white">
                    {activeChannel.headline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeChannel.summary}
                  </p>
                </div>

                {/* Multi-Chromatic Uplift Visualizer */}
                <div className="mt-5 space-y-2.5 border-t border-indigo-800/60 pt-4">
                  {IMPACT_BARS.map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">{bar.label}</span>
                        <span className="font-mono font-semibold text-white tabular-nums">
                          {bar.value}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0B1021]">
                        <div
                          className={`h-full rounded-full ${bar.color}`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-4 border-t border-indigo-800/60 pt-4">
                <div className="grid grid-cols-2 gap-3">
                  {activeChannel.metrics.map((metric) => (
                    <div key={metric.label} className={`rounded-xl p-3.5 ${accentStyle.metricBox}`}>
                      <div
                        className={`font-mono text-2xl font-semibold tracking-tight tabular-nums ${accentStyle.metricText}`}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-slate-200">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
                  {activeChannel.tools.map((tool, index) => (
                    <span key={tool} className="inline-flex items-center">
                      <span>{tool}</span>
                      {index < activeChannel.tools.length - 1 && (
                        <span aria-hidden="true" className="ml-2 text-indigo-400">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Vibrant Color-Blocked KPI Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_HIGHLIGHTS.map((kpi, idx) => {
            const isLightCard = idx === 3;
            return (
              <div
                key={kpi.label}
                className={`rounded-2xl p-6 shadow-lg ${KPI_BLOCK_STYLES[idx % KPI_BLOCK_STYLES.length]}`}
              >
                <div className="font-mono text-3xl font-bold tracking-tight tabular-nums">
                  {kpi.value}
                </div>
                <div
                  className={`mt-2 font-display text-sm font-semibold ${
                    isLightCard ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {kpi.label}
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isLightCard ? 'text-zinc-800' : 'text-white/85'
                  }`}
                >
                  {kpi.context}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
