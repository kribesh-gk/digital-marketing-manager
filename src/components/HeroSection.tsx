import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { KPI_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
}

const KPI_BLOCK_STYLES = [
  'bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white',
  'bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 text-white',
  'bg-gradient-to-br from-rose-500 via-pink-600 to-fuchsia-700 text-white',
  'bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-zinc-950',
];

export function HeroSection({ onContactClick }: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoError, setPhotoError] = useState(false);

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
      className="relative overflow-hidden bg-gradient-to-br from-[#0F0C29] via-[#1B1454] to-[#0B2242] pt-12 pb-16 text-white sm:pt-16 sm:pb-20"
    >
      {/* Multi-Chromatic Atmospheric Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[560px] rounded-full bg-cyan-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[380px] w-[420px] rounded-full bg-emerald-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/3 h-[320px] w-[440px] rounded-full bg-rose-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/3 h-[280px] w-[360px] rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Primary Action */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-amber-300">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="mx-2 text-cyan-300">
                  ·
                </span>
                <span className="text-slate-100">{PROFILE.experienceYears}</span>
                <span aria-hidden="true" className="mx-2 text-cyan-300">
                  ·
                </span>
                <span className="text-emerald-300">{PROFILE.availability}</span>
              </p>

              <h1
                className="font-display mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.95rem] lg:leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Brand, Content, Campaigns, Ecommerce &{' '}
                <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-cyan-300 bg-clip-text text-transparent">
                  Performance Marketing
                </span>{' '}
                Leader.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-indigo-100/90 sm:text-[17px]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0C29] cursor-pointer"
                >
                  <span>Discuss a Role or Project</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cyan-300/40 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:border-cyan-200 hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0C29]"
                >
                  <span>View Case Studies</span>
                </a>
              </div>

              {/* Direct Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm text-indigo-100">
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
                      <Copy className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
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
                  <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                </a>

                <span className="text-indigo-200/80">{PROFILE.licence}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Executive Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-amber-300/35 bg-[#121A36] shadow-2xl aspect-[4/5] lg:aspect-auto">
              {photoError ? (
                <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-indigo-900 via-violet-900 to-[#0B2242] p-7">
                  <div className="text-xs font-semibold text-amber-300">
                    {PROFILE.location} · {PROFILE.experienceYears}
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold text-white">
                      {PROFILE.name}
                    </div>
                    <p className="mt-2 text-sm text-indigo-100">{PROFILE.title}</p>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-[58%_16%]"
                  />
                  {/* Measured Bottom Scrim for High-Contrast Caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1021]/95 via-[#0B1021]/55 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-amber-200">
                      {PROFILE.location} · 13+ Years Experience · 5+ Years in UAE
                    </p>
                  </div>
                </>
              )}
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
                    isLightCard ? 'text-zinc-900' : 'text-white/90'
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
