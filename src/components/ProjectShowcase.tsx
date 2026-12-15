import { useState } from 'react';
import { ArrowUpRight, BarChart3 } from 'lucide-react';
import {
  CASE_STUDIES,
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
  'E-Commerce & Services',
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
  }
> = {
  emerald: {
    topStripe: 'bg-emerald-600',
    gradientPanel: 'bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-950 text-white',
    metricText: 'text-emerald-700',
    actionHover: 'hover:text-emerald-700',
    cardHover: 'hover:border-emerald-300',
    subtext: 'text-emerald-100',
  },
  cobalt: {
    topStripe: 'bg-blue-600',
    gradientPanel: 'bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 text-white',
    metricText: 'text-blue-700',
    actionHover: 'hover:text-blue-700',
    cardHover: 'hover:border-blue-300',
    subtext: 'text-blue-100',
  },
  rose: {
    topStripe: 'bg-rose-600',
    gradientPanel: 'bg-gradient-to-br from-rose-600 via-rose-800 to-rose-950 text-white',
    metricText: 'text-rose-700',
    actionHover: 'hover:text-rose-700',
    cardHover: 'hover:border-rose-300',
    subtext: 'text-rose-100',
  },
  indigo: {
    topStripe: 'bg-indigo-600',
    gradientPanel: 'bg-gradient-to-br from-indigo-700 via-indigo-900 to-[#0B1021] text-white',
    metricText: 'text-indigo-700',
    actionHover: 'hover:text-indigo-700',
    cardHover: 'hover:border-indigo-300',
    subtext: 'text-indigo-100',
  },
  teal: {
    topStripe: 'bg-teal-600',
    gradientPanel: 'bg-gradient-to-br from-teal-700 via-teal-800 to-slate-950 text-white',
    metricText: 'text-teal-700',
    actionHover: 'hover:text-teal-700',
    cardHover: 'hover:border-teal-300',
    subtext: 'text-teal-100',
  },
  amber: {
    topStripe: 'bg-orange-600',
    gradientPanel: 'bg-gradient-to-br from-orange-600 via-amber-700 to-stone-900 text-white',
    metricText: 'text-orange-700',
    actionHover: 'hover:text-orange-700',
    cardHover: 'hover:border-orange-300',
    subtext: 'text-amber-100',
  },
};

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

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedCategory);

  return (
    <section id="work" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Selected Case Studies</p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Measurable Growth Across Healthcare, Retail & B2B Markets
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter case studies by industry"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 self-start lg:self-auto"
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
                      ? 'bg-[#0B1021] text-white shadow-xs'
                      : 'text-slate-600 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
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
                      <span className="font-semibold text-zinc-900">{study.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{study.period}</span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-zinc-950">
                      {study.headline}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{study.summary}</p>
                  </div>
                </div>

                {/* Card Footer with Color Outcome & Action */}
                <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 bg-white px-6 py-4">
                  <div>
                    <span className={`font-mono text-lg font-bold tabular-nums ${theme.metricText}`}>
                      {study.primaryMetric}
                    </span>
                    <span className="ml-2 text-xs font-medium text-slate-600">
                      {study.primaryMetricLabel}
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
