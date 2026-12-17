import { useState } from 'react';
import { ArrowUpRight, BarChart3, CheckCircle2, MousePointerClick, TrendingUp } from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_BRAND_ROSTER,
  MROD_GOOGLE_ADS_REPORT,
  type CaseStudy,
  type ProjectCategory,
  type StudyTheme,
} from '../data/portfolioData';

interface ProjectShowcaseProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Healthcare',
  'Food & Beverage',
  'Real Estate',
  'Travel & Tourism',
  'Government & Banks',
  'Beauty & Fashion',
  'Hotels & Restaurants',
  'Education',
  'Ecommerce & Services',
  'B2B & Agency',
  'Technology',
];

const THEME_STYLES: Record<
  StudyTheme,
  {
    topStripe: string;
    gradientPanel: string;
    metricText: string;
    actionHover: string;
    cardHover: string;
    subtext: string;
    brandAccent: string;
  }
> = {
  emerald: {
    topStripe: 'bg-emerald-600',
    gradientPanel: 'bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-950 text-white',
    metricText: 'text-emerald-700',
    actionHover: 'hover:text-emerald-700',
    cardHover: 'hover:border-emerald-400',
    subtext: 'text-emerald-100',
    brandAccent: 'text-emerald-800',
  },
  cobalt: {
    topStripe: 'bg-blue-600',
    gradientPanel: 'bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 text-white',
    metricText: 'text-blue-700',
    actionHover: 'hover:text-blue-700',
    cardHover: 'hover:border-blue-400',
    subtext: 'text-blue-100',
    brandAccent: 'text-blue-800',
  },
  rose: {
    topStripe: 'bg-rose-600',
    gradientPanel: 'bg-gradient-to-br from-rose-600 via-rose-800 to-rose-950 text-white',
    metricText: 'text-rose-700',
    actionHover: 'hover:text-rose-700',
    cardHover: 'hover:border-rose-400',
    subtext: 'text-rose-100',
    brandAccent: 'text-rose-800',
  },
  indigo: {
    topStripe: 'bg-indigo-600',
    gradientPanel: 'bg-gradient-to-br from-indigo-700 via-indigo-900 to-[#0B1021] text-white',
    metricText: 'text-indigo-700',
    actionHover: 'hover:text-indigo-700',
    cardHover: 'hover:border-indigo-400',
    subtext: 'text-indigo-100',
    brandAccent: 'text-indigo-800',
  },
  teal: {
    topStripe: 'bg-teal-600',
    gradientPanel: 'bg-gradient-to-br from-teal-700 via-teal-800 to-slate-950 text-white',
    metricText: 'text-teal-700',
    actionHover: 'hover:text-teal-700',
    cardHover: 'hover:border-teal-400',
    subtext: 'text-teal-100',
    brandAccent: 'text-teal-800',
  },
  amber: {
    topStripe: 'bg-orange-600',
    gradientPanel: 'bg-gradient-to-br from-orange-600 via-amber-700 to-stone-900 text-white',
    metricText: 'text-orange-700',
    actionHover: 'hover:text-orange-700',
    cardHover: 'hover:border-orange-400',
    subtext: 'text-amber-100',
    brandAccent: 'text-orange-800',
  },
};

const ROSTER_COLORS = [
  'bg-gradient-to-br from-emerald-500 to-teal-700 text-white border-transparent shadow-md',
  'bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 border-transparent shadow-md',
  'bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-transparent shadow-md',
  'bg-gradient-to-br from-teal-500 to-cyan-700 text-white border-transparent shadow-md',
  'bg-gradient-to-br from-rose-500 to-pink-700 text-white border-transparent shadow-md',
  'bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-transparent shadow-md',
];

function CaseStudyImage({ study }: { study: CaseStudy }) {
  const [imgError, setImgError] = useState(false);
  const style = THEME_STYLES[study.theme];

  if (!study.image || imgError) {
    return (
      <div className={`flex h-full min-h-[200px] w-full flex-col justify-between p-6 ${style.gradientPanel}`}>
        <div className="flex items-center justify-between text-xs text-white/80">
          <span>{study.category}</span>
          <span className="font-mono tabular-nums">{study.period}</span>
        </div>
        <div>
          <div className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums">
            {study.primaryMetric}
          </div>
          <div className={`mt-1 text-xs ${style.subtext}`}>{study.primaryMetricLabel}</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={study.image}
      alt={study.imageAlt ?? `${study.company} case study visual`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProjectShowcase({ onSelectCaseStudy }: ProjectShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [reportImgError, setReportImgError] = useState(false);

  const mrodStudy = CASE_STUDIES.find((s) => s.id === 'mrod-healthcare');

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedCategory);

  return (
    <section
      id="work"
      className="border-b border-indigo-100 bg-gradient-to-b from-indigo-50/80 via-rose-50/40 to-amber-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-blue-700">Selected Case Studies & Brand Roster</p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cross-Industry Performance Across Healthcare, FMCG, Real Estate, Travel & Banking
          </h2>
        </div>

        {/* Vibrant Multi-Industry Client Roster Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_BRAND_ROSTER.map((group, idx) => (
            <div
              key={group.sector}
              className={`rounded-xl border px-4 py-3.5 ${ROSTER_COLORS[idx % ROSTER_COLORS.length]}`}
            >
              <div className="text-xs font-bold tracking-tight opacity-75">{group.sector}</div>
              <div className="mt-1.5 text-sm font-semibold leading-snug">
                {group.brands.join(' · ')}
              </div>
            </div>
          ))}
        </div>

        {/* Featured MROD Health Care Google Ads Performance Spotlight */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#0B1021] via-[#101C3B] to-[#064E3B] text-white shadow-xl">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left: Conversion Metrics & Strategy Breakdown */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-emerald-300">
                  <span>MROD Health Care · Verified Google Ads Report</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="font-mono text-amber-300 tabular-nums">
                    {MROD_GOOGLE_ADS_REPORT.dateRange}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  7.14K Patient Conversions Across 46 Campaigns at AED 45.56 CPA
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Full-account Google Ads execution managing AED 325K in spend across 46 campaigns—turning
                  36.8K high-intent healthcare clicks into 7.14K tracked patient inquiries at a 19.4%
                  conversion rate.
                </p>

                {/* Color-Coded Google Ads Metric Tiles */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl bg-[#1A73E8] p-3.5 text-white">
                    <div className="flex items-center justify-between text-[11px] font-medium text-blue-100">
                      <span>Clicks</span>
                      <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                      {MROD_GOOGLE_ADS_REPORT.clicks}
                    </div>
                    <div className="mt-0.5 text-[11px] text-blue-100">
                      Avg. CPC {MROD_GOOGLE_ADS_REPORT.avgCpc}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#D93025] p-3.5 text-white">
                    <div className="flex items-center justify-between text-[11px] font-medium text-rose-100">
                      <span>Conversions</span>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                      {MROD_GOOGLE_ADS_REPORT.conversions}
                    </div>
                    <div className="mt-0.5 text-[11px] text-rose-100">
                      {MROD_GOOGLE_ADS_REPORT.conversionRate} Conv. Rate
                    </div>
                  </div>

                  <div className="rounded-xl bg-emerald-600 p-3.5 text-white">
                    <div className="flex items-center justify-between text-[11px] font-medium text-emerald-100">
                      <span>Cost / Conv.</span>
                      <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                      {MROD_GOOGLE_ADS_REPORT.costPerConversion}
                    </div>
                    <div className="mt-0.5 text-[11px] text-emerald-100">46 Campaigns</div>
                  </div>

                  <div className="rounded-xl bg-amber-400 p-3.5 text-zinc-950">
                    <div className="text-[11px] font-semibold text-zinc-800">Total Cost</div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                      {MROD_GOOGLE_ADS_REPORT.totalSpend}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-zinc-800">Verified Spend</div>
                  </div>
                </div>

                {/* Detailed Conversion Drivers */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                  {MROD_GOOGLE_ADS_REPORT.conversionPillars.map((pillar) => (
                    <div key={pillar.title} className="rounded-xl bg-white/5 p-3.5">
                      <div className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                        {pillar.metric}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-white">{pillar.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {mrodStudy && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-300">
                    6+ healthcare verticals · 15+ premium Dubai locations · +30% lead growth
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(mrodStudy)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span>Inspect Full MROD Conversion Report</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Verified Google Ads Screenshot */}
            <div className="flex flex-col justify-between border-t border-white/10 bg-slate-950/50 p-6 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-semibold text-white">Google Ads Console Overview</span>
                  <span className="font-mono text-emerald-300 tabular-nums">All time · 46 campaigns</span>
                </div>

                <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-white shadow-lg">
                  {reportImgError ? (
                    <div className="p-6 text-center text-sm text-zinc-700">
                      Google Ads Report: 36.8K Clicks · 7.14K Conversions · AED 45.56 CPA · AED 325K Spend
                    </div>
                  ) : (
                    <img
                      src={MROD_GOOGLE_ADS_REPORT.reportImage}
                      alt={MROD_GOOGLE_ADS_REPORT.reportImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setReportImgError(true)}
                      className="h-auto w-full object-contain"
                    />
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-950/50 p-4 text-xs leading-relaxed text-emerald-100">
                <span className="font-semibold text-white">Conversion Breakdown:</span> Tracked
                high-intent Search clicks converting via direct clinic phone calls, WhatsApp
                consultation taps, and specialty appointment forms across Dubai.
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Industry Filter Tabs */}
        <div className="mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-display text-xl font-bold text-zinc-950">
            Filter Case Studies by Industry
          </h3>
          <div
            role="group"
            aria-label="Filter case studies by industry"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-indigo-100 bg-white/90 p-1.5 shadow-sm"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-indigo-50 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study) => {
            const hasVisual = Boolean(study.image);
            const theme = THEME_STYLES[study.theme];

            return (
              <article
                key={study.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${theme.cardHover}`}
              >
                <div>
                  {/* Color Accent Top Band */}
                  <div className={`h-1.5 w-full ${theme.topStripe}`} aria-hidden="true" />

                  {/* Media or Color-Blocked Typographic Frame */}
                  {hasVisual ? (
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <CaseStudyImage study={study} />
                    </div>
                  ) : (
                    <div
                      className={`flex aspect-[4/3] w-full flex-col justify-between p-6 ${theme.gradientPanel}`}
                    >
                      <div className="flex items-center justify-between text-xs text-white/80">
                        <span>{study.category}</span>
                        <BarChart3 className="h-4 w-4 text-white/80" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                          {study.primaryMetric}
                        </div>
                        <div className={`mt-1.5 text-sm font-medium ${theme.subtext}`}>
                          {study.primaryMetricLabel}
                        </div>
                        {study.secondaryMetric && (
                          <div className="mt-3 text-xs text-white/75">
                            {study.secondaryMetric} · {study.secondaryMetricLabel}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Card Body (Zero Pill Enclosures) */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-zinc-900">{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{study.period}</span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-zinc-950">
                      {study.headline}
                    </h3>

                    {study.clients && study.clients.length > 0 && (
                      <p className={`mt-2 text-xs font-semibold ${theme.brandAccent}`}>
                        Clients: {study.clients.join(' · ')}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{study.summary}</p>
                  </div>
                </div>

                {/* Card Footer with Color Outcome & Action */}
                <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 bg-white px-6 py-4">
                  <div className="min-w-0">
                    <span className={`font-mono text-lg font-bold tabular-nums ${theme.metricText}`}>
                      {study.primaryMetric}
                    </span>
                    <span className="ml-2 text-xs font-medium text-slate-600">
                      {study.secondaryMetric ?? study.company}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study)}
                    className={`inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm ${theme.actionHover}`}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
