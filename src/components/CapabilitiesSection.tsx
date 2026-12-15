import { Award, GraduationCap } from 'lucide-react';
import { COMPETENCY_PILLARS, CREDENTIALS, PLATFORM_GROUPS } from '../data/portfolioData';

const PILLAR_THEMES = [
  {
    badge: 'bg-blue-600 text-white',
    surface: 'border-blue-200/80 bg-gradient-to-br from-blue-50/80 via-white to-white',
    skillAccent: 'text-blue-700',
  },
  {
    badge: 'bg-emerald-600 text-white',
    surface: 'border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 via-white to-white',
    skillAccent: 'text-emerald-700',
  },
  {
    badge: 'bg-rose-600 text-white',
    surface: 'border-rose-200/80 bg-gradient-to-br from-rose-50/80 via-white to-white',
    skillAccent: 'text-rose-700',
  },
  {
    badge: 'bg-amber-500 text-zinc-950',
    surface: 'border-amber-200/80 bg-gradient-to-br from-amber-50/80 via-white to-white',
    skillAccent: 'text-amber-800',
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-slate-200 bg-slate-100/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">Core Competencies</p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            End-to-End Digital Acquisition, Conversion & Revenue Alignment
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Structured across four operational pillars connecting brand awareness and paid media
            efficiency directly to lead quality, e-commerce conversions, and commercial targets.
          </p>
        </div>

        {/* 2x2 Vibrant Editorial Pillar Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPETENCY_PILLARS.map((pillar, idx) => {
            const theme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
            return (
              <div
                key={pillar.number}
                className={`flex flex-col justify-between rounded-2xl border p-7 shadow-xs ${theme.surface}`}
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold tabular-nums ${theme.badge}`}
                  >
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-zinc-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>

                {/* Clean unboxed skill list */}
                <div className={`mt-6 border-t border-slate-200/70 pt-4 text-xs font-semibold ${theme.skillAccent}`}>
                  {pillar.skills.map((skill, sIdx) => (
                    <span key={skill} className="inline-flex items-center">
                      <span>{skill}</span>
                      {sIdx < pillar.skills.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-slate-300">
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
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="p-7 lg:col-span-7 lg:p-8">
            <h3 className="font-display text-lg font-bold text-zinc-950">
              Digital Platforms & Marketing Stack
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PLATFORM_GROUPS.map((group) => (
                <div key={group.category}>
                  <h4 className="text-xs font-bold text-blue-700">{group.category}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0B1021] via-[#131C3F] to-[#1E1B4B] p-7 text-white lg:col-span-5 lg:p-8">
            <h3 className="font-display text-lg font-bold text-white">
              Education & Certifications
            </h3>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    {CREDENTIALS.education.degree}
                  </div>
                  <div className="mt-0.5 text-sm text-slate-300">
                    {CREDENTIALS.education.institution} ·{' '}
                    <span className="font-mono text-amber-300 tabular-nums">
                      {CREDENTIALS.education.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-indigo-800/70 pt-5">
                <Award className="mt-0.5 h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">Industry Certifications</div>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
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
