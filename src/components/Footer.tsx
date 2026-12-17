import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative border-t border-violet-800/50 bg-gradient-to-r from-[#0B0920] via-[#171248] to-[#081F30] py-10 text-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-base font-bold bg-gradient-to-r from-amber-300 via-rose-300 to-cyan-300 bg-clip-text text-transparent">
            {PROFILE.name}
          </div>
          <p className="mt-1 text-xs text-indigo-200/80">
            {PROFILE.title} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300"
        >
          <a href="#work" className="hover:text-amber-300">
            Projects
          </a>
          <a href="#capabilities" className="hover:text-amber-300">
            Capabilities
          </a>
          <a href="#experience" className="hover:text-amber-300">
            Experience
          </a>
          <a href="#contact" className="hover:text-amber-300">
            Contact
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-300"
          >
            LinkedIn
          </a>
        </nav>

        <div className="text-xs text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name}
        </div>
      </div>
    </footer>
  );
}
