import { useEffect, useState } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import { type CaseStudy, type StudyTheme } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onInquire: (companyContext: string) => void;
}

const MODAL_THEME: Record<
  StudyTheme,
  { headerBand: string; metricBox: string; metricText: string; cta: string; roleText: string }
> = {
  emerald: {
    headerBand: 'bg-emerald-600',
    metricBox: 'border border-emerald-200 bg-emerald-50/70',
    metricText: 'text-emerald-700',
    cta: 'bg-emerald-700 hover:bg-emerald-800',
    roleText: 'text-emerald-700',
  },
  cobalt: {
    headerBand: 'bg-blue-600',
    metricBox: 'border border-blue-200 bg-blue-50/70',
    metricText: 'text-blue-700',
    cta: 'bg-blue-700 hover:bg-blue-800',
    roleText: 'text-blue-700',
  },
  rose: {
    headerBand: 'bg-rose-600',
    metricBox: 'border border-rose-200 bg-rose-50/70',
    metricText: 'text-rose-700',
    cta: 'bg-rose-700 hover:bg-rose-800',
    roleText: 'text-rose-700',
  },
  indigo: {
    headerBand: 'bg-indigo-600',
    metricBox: 'border border-indigo-200 bg-indigo-50/70',
    metricText: 'text-indigo-700',
    cta: 'bg-indigo-700 hover:bg-indigo-800',
    roleText: 'text-indigo-700',
  },
  teal: {
    headerBand: 'bg-teal-600',
    metricBox: 'border border-teal-200 bg-teal-50/70',
    metricText: 'text-teal-700',
    cta: 'bg-teal-700 hover:bg-teal-800',
    roleText: 'text-teal-700',
  },
  amber: {
    headerBand: 'bg-orange-600',
    metricBox: 'border border-orange-200 bg-orange-50/70',
    metricText: 'text-orange-700',
    cta: 'bg-orange-700 hover:bg-orange-800',
    roleText: 'text-orange-700',
  },
};

export function CaseStudyModal({ study, onClose, onInquire }: CaseStudyModalProps) {
  const [reportImgError, setReportImgError] = useState(false);

  useEffect(() => {
    setReportImgError(false);
    if (!study) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const theme = MODAL_THEME[study.theme];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1021]/80 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={`h-1.5 w-full ${theme.headerBand}`} aria-hidden="true" />

        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0 text-xs text-slate-500">
            <span className="font-semibold text-zinc-900">{study.company}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{study.location}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span className="font-mono tabular-nums">{study.period}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 hover:text-zinc-950 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Optional High-Res Header Image */}
        {study.image && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
            <img
              src={study.image}
              alt={study.imageAlt ?? study.company}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <p className={`text-xs font-semibold ${theme.roleText}`}>
              {study.category} · {study.role}
            </p>
            <h2
              id="case-study-modal-title"
              className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
            >
              {study.headline}
            </h2>

            {study.clients && study.clients.length > 0 && (
              <p className="mt-2.5 text-sm font-semibold text-zinc-900">
                Featured Brands / Clients: {study.clients.join(' · ')}
              </p>
            )}

            <p className="mt-3 text-base leading-relaxed text-slate-600">{study.summary}</p>
          </div>

          {/* Outcomes Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {study.outcomes.map((outcome) => (
              <div key={outcome.metric + outcome.detail} className={`rounded-xl p-4 ${theme.metricBox}`}>
                <div className={`font-mono text-2xl font-bold tabular-nums ${theme.metricText}`}>
                  {outcome.metric}
                </div>
                <p className="mt-1 text-sm text-zinc-800">{outcome.detail}</p>
              </div>
            ))}
          </div>

          {/* Detailed Google Ads Performance Report (MROD Health Care) */}
          {study.adReport && (
            <div className="rounded-2xl border border-emerald-200 bg-slate-950 p-5 text-white sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  {study.adReport.accountName}
                </h3>
                <span className="font-mono text-xs text-amber-300 tabular-nums">
                  {study.adReport.dateRange} · {study.adReport.campaignsCount}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-[#1A73E8] p-3">
                  <div className="text-[11px] text-blue-100">Clicks</div>
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {study.adReport.clicks}
                  </div>
                </div>
                <div className="rounded-lg bg-[#D93025] p-3">
                  <div className="text-[11px] text-rose-100">Conversions</div>
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {study.adReport.conversions}
                  </div>
                </div>
                <div className="rounded-lg bg-emerald-600 p-3">
                  <div className="text-[11px] text-emerald-100">Cost / Conversion</div>
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {study.adReport.costPerConversion}
                  </div>
                </div>
                <div className="rounded-lg bg-amber-400 p-3 text-zinc-950">
                  <div className="text-[11px] font-semibold text-zinc-800">Total Cost</div>
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {study.adReport.totalSpend}
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 p-3">
                  <div className="text-[11px] text-slate-300">Conversion Rate</div>
                  <div className="font-mono text-xl font-bold text-emerald-300 tabular-nums">
                    {study.adReport.conversionRate}
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 p-3">
                  <div className="text-[11px] text-slate-300">Avg. CPC</div>
                  <div className="font-mono text-xl font-bold text-sky-300 tabular-nums">
                    {study.adReport.avgCpc}
                  </div>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-white">
                {reportImgError ? (
                  <div className="p-4 text-center text-xs text-zinc-700">
                    Google Ads Verified Report: 36.8K Clicks · 7.14K Conversions · AED 45.56 CPA · AED 325K Spend
                  </div>
                ) : (
                  <img
                    src={study.adReport.reportImage}
                    alt={study.adReport.reportImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setReportImgError(true)}
                    className="h-auto w-full object-contain"
                  />
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {study.adReport.conversionPillars.map((pillar) => (
                  <div key={pillar.title} className="rounded-lg bg-white/5 p-3">
                    <div className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                      {pillar.metric}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">{pillar.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenge */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="font-display text-sm font-semibold text-zinc-950">Strategic Context</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{study.challenge}</p>
          </div>

          {/* Execution */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="font-display text-sm font-semibold text-zinc-950">
              Execution & Channel Strategy
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
              {study.execution.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className={`font-mono text-xs font-semibold tabular-nums pt-0.5 ${theme.metricText}`}>
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms Used (Unboxed) */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="font-display text-sm font-semibold text-zinc-950">
              Platforms & Stack Applied
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
              {study.platforms.map((platform, idx) => (
                <span key={platform} className="inline-flex items-center">
                  <span>{platform}</span>
                  {idx < study.platforms.length - 1 && (
                    <span aria-hidden="true" className="ml-2 text-slate-300">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Footer Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <span className="text-xs text-slate-500">
              Interested in similar performance marketing outcomes?
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(`Discussion regarding ${study.company} case study`);
              }}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${theme.cta}`}
            >
              <span>Discuss Similar Results</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
