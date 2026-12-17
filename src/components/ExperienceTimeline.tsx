import { useState } from 'react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

type RegionFilter = 'All' | 'UAE' | 'India';

export function ExperienceTimeline() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');

  const filteredExperience =
    regionFilter === 'All'
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((item) => item.region === regionFilter);

  return (
    <section
      id="experience"
      className="border-b border-indigo-100 bg-gradient-to-b from-white via-violet-50/50 to-sky-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-rose-600">Career Ledger</p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              13+ Years of Digital & Performance Leadership
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter career experience by region"
            className="flex items-center gap-1 rounded-xl border border-indigo-100 bg-white p-1 shadow-sm self-start sm:self-auto"
          >
            {(['All', 'UAE', 'India'] as RegionFilter[]).map((region) => {
              const isSelected = regionFilter === region;
              const label =
                region === 'All'
                  ? 'All Roles (10)'
                  : region === 'UAE'
                    ? 'UAE Leadership (5)'
                    : 'India Foundations (5)';
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-rose-50 hover:text-zinc-950'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Career Rows */}
        <div className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200">
          {filteredExperience.map((item) => {
            const isUae = item.region === 'UAE';
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-4 px-2 py-7 transition-colors duration-150 hover:bg-slate-50/80 md:grid-cols-12 md:gap-8 md:px-4"
              >
                {/* Left Column: Dates & Location */}
                <div className="md:col-span-4">
                  <div className="font-mono text-sm font-semibold text-zinc-900 tabular-nums">
                    {item.period}
                  </div>
                  <div
                    className={`mt-1 text-sm font-medium ${
                      isUae ? 'text-blue-700' : 'text-emerald-700'
                    }`}
                  >
                    {item.location}
                  </div>
                </div>

                {/* Right Column: Role, Company & Outcomes */}
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-zinc-950">
                      {item.company}
                    </h3>
                    <span className="text-sm font-semibold text-rose-600">{item.role}</span>
                  </div>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-blue-600 font-bold">
                          –
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
