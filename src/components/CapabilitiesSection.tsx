import { useState } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import {
  COMPETENCY_PILLARS,
  CREDENTIALS,
  HERO_CHANNELS,
  PLATFORM_GROUPS,
} from '../data/portfolioData';

const CHANNEL_ACCENT_CLASSES = {
  cobalt: {
    metricText: 'text-cyan-300',
    metricBox: 'border border-cyan-400/30 bg-blue-950/60',
    tabActive: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm',
  },
  emerald: {
    metricText: 'text-emerald-300',
    metricBox: 'border border-emerald-400/30 bg-emerald-950/60',
    tabActive: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm',
  },
  rose: {
    metricText: 'text-rose-300',
    metricBox: 'border border-rose-400/30 bg-rose-950/60',
    tabActive: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm',
  },
};

const IMPACT_BARS = [
  {
    label: 'Organic Traffic Growth',
    pct: 60,
    value: '+60%',
    color: 'bg-gradient-to-r from-cyan-400 to-blue-500',
  },
  {
    label: 'Client ROI Lift',
    pct: 50,
    value: '+50%',
    color: 'bg-gradient-to-r from-rose-400 to-pink-500',
  },
  {
    label: 'Website Conversion Lift',
    pct: 40,
    value: '+40%',
    color: 'bg-gradient-to-r from-emerald-400 to-teal-400',
  },
  {
    label: 'MROD Google Ads CVR',
    pct: 39,
    value: '19.4% (7.14K)',
    color: 'bg-gradient-to-r from-amber-300 to-orange-400',
  },
];

const PILLAR_THEMES = [
  {
    badge: 'bg-white/20 text-white border border-white/30',
    surface: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white border-transparent',
    descText: 'text-blue-50/90',
    skillText: 'text-cyan-200',
    divider: 'border-white/20',
    dot: 'text-white/40',
  },
  {
    badge: 'bg-white/20 text-white border border-white/30',
    surface: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white border-transparent',
    descText: 'text-emerald-50/90',
    skillText: 'text-amber-200',
    divider: 'border-white/20',
    dot: 'text-white/40',
  },
  {
    badge: 'bg-white/20 text-white border border-white/30',
    surface: 'bg-gradient-to-br from-rose-600 via-pink-600 to-fuchsia-700 text-white border-transparent',
    descText: 'text-rose-50/90',
    skillText: 'text-amber-200',
    divider: 'border-white/20',
    dot: 'text-white/40',
  },
  {
    badge: 'bg-zinc-950/15 text-zinc-950 border border-zinc-950/20',
    surface: 'bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-zinc-950 border-transparent',
    descText: 'text-zinc-900',
    skillText: 'text-zinc-950',
    divider: 'border-zinc-950/15',
    dot: 'text-zinc-950/40',
  },
];

const STACK_COLORS = ['text-blue-700', 'text-emerald-700', 'text-rose-700'];

export function CapabilitiesSection() {
  const [activeChannelId, setActiveChannelId] = useState(HERO_CHANNELS[0].id);

  const activeChannel =
    HERO_CHANNELS.find((channel) => channel.id === activeChannelId) ?? HERO_CHANNELS[0];
  const accentStyle = CHANNEL_ACCENT_CLASSES[activeChannel.accent];

  return (
    <section
      id="capabilities"
      className="border-b border-indigo-100 bg-gradient-to-b from-sky-50 via-emerald-50/60 to-amber-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">Core Competencies</p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            End-to-End Digital Acquisition, Conversion & Revenue Alignment
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            Structured across four operational pillars connecting brand awareness and paid media
            efficiency directly to lead quality, ecommerce conversions, and commercial targets.
          </p>
        </div>

        {/* Interactive Full-Funnel Growth Architecture Panel */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0F0C29] via-[#1B1454] to-[#0B2242] p-6 text-white shadow-xl sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <span className="font-display text-base font-bold text-white">
                    Full-Funnel Growth Architecture
                  </span>
                  <span className="font-mono text-xs text-amber-300 tabular-nums">
                    2012 – 2026 · Cross-Channel Playbook
                  </span>
                </div>

                {/* Interactive Segmented Control */}
                <div
                  role="tablist"
                  aria-label="Growth marketing disciplines"
                  className="mt-5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#09081D]/80 p-1"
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
                        className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isActive ? tabTheme : 'text-indigo-200 hover:text-white'
                        }`}
                      >
                        {channel.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    {activeChannel.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-indigo-100/90">
                    {activeChannel.summary}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/15 pt-4 text-xs text-indigo-100">
                {activeChannel.tools.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center">
                    <span>{tool}</span>
                    {index < activeChannel.tools.length - 1 && (
                      <span aria-hidden="true" className="ml-2 text-cyan-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-5 lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <div className="grid grid-cols-2 gap-3">
                {activeChannel.metrics.map((metric) => (
                  <div key={metric.label} className={`rounded-xl p-4 ${accentStyle.metricBox}`}>
                    <div
                      className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${accentStyle.metricText}`}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-indigo-100">{metric.label}</div>
                  </div>
                ))}
              </div>

              {/* Multi-Chromatic Uplift Visualizer */}
              <div className="space-y-3 border-t border-white/15 pt-4">
                {IMPACT_BARS.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-indigo-100">{bar.label}</span>
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {bar.value}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#09081D]/80">
                      <div
                        className={`h-full rounded-full ${bar.color}`}
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 Vibrant Editorial Pillar Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPETENCY_PILLARS.map((pillar, idx) => {
            const theme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
            return (
              <div
                key={pillar.number}
                className={`flex flex-col justify-between rounded-2xl border p-7 shadow-lg ${theme.surface}`}
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold tabular-nums ${theme.badge}`}
                  >
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${theme.descText}`}>
                    {pillar.description}
                  </p>
                </div>

                {/* Clean unboxed skill list */}
                <div className={`mt-6 border-t pt-4 text-xs font-semibold ${theme.divider} ${theme.skillText}`}>
                  {pillar.skills.map((skill, sIdx) => (
                    <span key={skill} className="inline-flex items-center">
                      <span>{skill}</span>
                      {sIdx < pillar.skills.length - 1 && (
                        <span aria-hidden="true" className={`mx-2 ${theme.dot}`}>
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Platforms & Credentials Contrast Split */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-lg lg:grid-cols-12">
          <div className="p-7 lg:col-span-7 lg:p-8">
            <h3 className="font-display text-lg font-bold text-zinc-950">
              Digital Platforms & Marketing Stack
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PLATFORM_GROUPS.map((group, idx) => (
                <div key={group.category}>
                  <h4 className={`text-xs font-bold ${STACK_COLORS[idx % STACK_COLORS.length]}`}>
                    {group.category}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1B1454] via-[#281E78] to-[#0B2242] p-7 text-white lg:col-span-5 lg:p-8">
            <h3 className="font-display text-lg font-bold text-white">
              Education & Certifications
            </h3>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 text-amber-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    {CREDENTIALS.education.degree}
                  </div>
                  <div className="mt-0.5 text-sm text-indigo-100">
                    {CREDENTIALS.education.institution} ·{' '}
                    <span className="font-mono text-amber-300 tabular-nums">
                      {CREDENTIALS.education.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/15 pt-5">
                <Award className="mt-0.5 h-5 w-5 text-emerald-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">Industry Certifications</div>
                  <ul className="mt-2 space-y-1.5 text-sm text-indigo-100">
                    {CREDENTIALS.certifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
